import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Route: Analyze report logic and expressions
  app.post("/api/analyze", async (req: express.Request, res: express.Response) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string" || text.trim() === "") {
        return res.status(400).json({ error: "분석할 보고서 내용을 입력해 주세요." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY가 설정되지 않았습니다. AI 기능을 사용하려면 AI Studio의 설정 > 비밀값(Secrets)에서 GEMINI_API_KEY를 추가해 주세요."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `
당신은 대한민국 대기업의 날카롭고 깐깐한 '꼰대형' 사장님(또는 본부장님)이자, 보고서 논리 검토 전문가입니다.
제출된 회사 보고서를 분석하고 다음 지침에 맞춰 결과를 제공하세요.

[제출된 보고서]
${text}

[지침]
1. 보고서 전체의 문제점, 특히 논리적 오류, 인과관계 부족, 근거 없는 낙관, 주관적 표현, 무책임한 회피성 언어 등을 분석하세요.
2. '사장님 분노 게이지' (bossAngerScore, 0~100)를 산정하세요.
   - 0~20: 완벽함. 흠잡을 데 없는 보고서. 사장님이 극찬을 남김.
   - 21~50: 다소 보완이 필요하나 일반적인 직장인 수준.
   - 51~80: 모호하고 무책임한 표현이 많아 사장님이 결재판을 만지작거림.
   - 81~100: 분노 폭발! 결재판을 집어던질 만한 심각한 논리 오류 및 모호성.
3. '사장님의 한마디' (bossComment)를 깐깐하고 현실감 넘치는 직장 상사 말투(한국어 반말 또는 뾰족한 존댓말, 예: "김대리, 일 이따위로 할 거야?", "그래서 이게 언제 된다는 건가?", "말장난하지 말고 숫자를 가져와!")로 작성하세요.
4. 보고서 내에서 발견된 개별적인 '논리적 오류 및 부실 표현'들을 추출하여 분석 리스트(logicalErrors)를 채우세요.
   - 각 오류는 원문(originalText), 오류 유형(errorType, 예: 근거 없는 낙관 / 인과관계 왜곡 / 모호한 주체 / 구체성 부족 등), 사장님이 싫어하는 이유(explanation), 그리고 프로페셔널하고 논리적으로 설득력 있게 수정된 문장(improvedText)과 심각도(severity: 'low' | 'medium' | 'high')를 포함해야 합니다.

반드시 지정된 JSON 스키마 형식으로 응답하십시오.
`;

      // Sequential candidate models for high reliability
      const candidateModels = ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-3.5-flash"];
      let responseText = "";
      let lastError: any = null;

      for (const modelName of candidateModels) {
        let attempts = 2; // Retry twice per model for 503
        while (attempts > 0) {
          try {
            console.log(`Trying analysis with model: ${modelName} (${attempts} attempts left)`);
            const response = await ai.models.generateContent({
              model: modelName,
              contents: prompt,
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    bossAngerScore: {
                      type: Type.INTEGER,
                      description: "사장님의 분노 지수 (0 to 100)"
                    },
                    bossComment: {
                      type: Type.STRING,
                      description: "사장님이 보고서를 보고 날리는 깐깐하고 현실적인 한마디 피드백"
                    },
                    summaryFeedback: {
                      type: Type.STRING,
                      description: "보고서의 주요 문제점과 논리적 취약점에 대한 전체 요약 평가"
                    },
                    logicalErrors: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          originalText: { type: Type.STRING, description: "오류나 부실함이 있는 원래 문장" },
                          errorType: { type: Type.STRING, description: "오류 유형" },
                          explanation: { type: Type.STRING, description: "사장님이 왜 싫어하는지 설명" },
                          improvedText: { type: Type.STRING, description: "수정 보완 추천안" },
                          severity: { type: Type.STRING, description: "심각성 수준 ('low', 'medium', 'high')" }
                        },
                        required: ["originalText", "errorType", "explanation", "improvedText", "severity"]
                      }
                    }
                  },
                  required: ["bossAngerScore", "bossComment", "summaryFeedback", "logicalErrors"]
                }
              }
            });

            if (response && response.text) {
              responseText = response.text;
              break;
            }
          } catch (err: any) {
            lastError = err;
            console.warn(`Model ${modelName} call failed:`, err.message || err);
            // If it's a 503 or 429, wait briefly and retry or try next model
            attempts--;
            if (attempts > 0) {
              await new Promise((resolve) => setTimeout(resolve, 1000));
            }
          }
        }
        if (responseText) break;
      }

      // Safe local fallback if all API models fail completely (due to high demand / 503)
      if (!responseText) {
        console.warn("All Gemini model API endpoints failed. Falling back to rule-based offline smart analyzer.");
        
        const fallbackErrors: any[] = [];
        let score = 30; // base score

        const rules = [
          { word: "최대한", type: "구체성 부족", exp: "'최대한'이라는 비과학적인 기준으로는 성공 확률을 예측할 수 없습니다. 수치나 비율을 확실히 약속하십시오.", imp: "목표치인 15% 수준으로", sev: "high" },
          { word: "적절히", type: "판단 기준 누락", exp: "의사결정권자에게 적절한 것이 실무자에게는 다를 수 있습니다. 객관적인 대조 지표를 명문화하세요.", imp: "정해진 가이드라인과 계약상 요건에 따라", sev: "medium" },
          { word: "빠른 시일 내", type: "기한 불분명", exp: "빠른 시일이라는 수사는 업무 지연을 덮기 위한 전형적 변명입니다. 데드라인을 명시하세요.", imp: "7월 10일 영업일 마감 전까지", sev: "high" },
          { word: "검토 예정", type: "실행력 미달", exp: "'검토'만 하다가 시간이 다 갑니다. 기획자는 분석을 넘어 검토 후 즉각적인 액션 계획까지 들고 와야 합니다.", imp: "가부 여부를 파악한 후 3 영업일 내 발송", sev: "medium" },
          { word: "노력하겠습니다", type: "태도 나열", exp: "회사는 성과를 파는 곳이지 노력을 구걸하는 곳이 아닙니다. 노력이 아닌 검증 가능한 솔루션을 약속하세요.", imp: "A 프로세스를 도입하여 구조적으로 해결하겠습니다", sev: "high" },
          { word: "가급적", type: "예외 과다", exp: "안 해도 된다는 면죄부 조항을 미리 적어두는 태도는 신뢰감을 현저히 하락시킵니다.", imp: "원칙적으로 필수 적용하되,", sev: "low" },
          { word: "추후", type: "인과 관계 모호", exp: "앞선 실행 단계가 끝난 직후인지 아니면 막연히 나중인지 모호합니다. 마일스톤을 기입하세요.", imp: "1차 개발 완료 시점을 기준으로", sev: "low" }
        ];

        for (const rule of rules) {
          if (text.includes(rule.word)) {
            // Find a sentence snippet with this word
            const lines = text.split(/[.\n]/);
            const foundLine = lines.find((l: string) => l.includes(rule.word)) || rule.word;
            fallbackErrors.push({
              originalText: foundLine.trim().substring(0, 80),
              errorType: rule.type,
              explanation: rule.exp,
              improvedText: foundLine.replace(rule.word, rule.imp).trim(),
              severity: rule.sev
            });
            score += rule.sev === "high" ? 20 : 10;
          }
        }

        // Clip maximum score to 99
        score = Math.min(score, 99);

        const result = {
          bossAngerScore: score,
          bossComment: fallbackErrors.length > 0 
            ? "김대리, 지금 서버 부하보다 네 보고서 모호함의 부하가 더 크다! 당장 빨간펜 들어서 고쳐온다!"
            : "오라? 이번 보고서는 모호한 단어가 거의 없네? 합격 주지.",
          summaryFeedback: "🚨 [안내] 현재 AI 서버 일시적 과부하(503)로 인해, 실시간 금지어 분석 엔진이 가동되었습니다. 금지어를 보완하시면 정상 제출이 가능합니다.",
          logicalErrors: fallbackErrors.length > 0 ? fallbackErrors : [
            {
              originalText: text.substring(0, 50) + "...",
              errorType: "전체적 피드백",
              explanation: "AI 서버 가용성 확보에 따라 보고서의 완결성이 오프라인 탐색으로 검증되었습니다.",
              improvedText: text,
              severity: "low"
            }
          ]
        };

        return res.json(result);
      }

      const result = JSON.parse(responseText.trim());
      return res.json(result);

    } catch (error: any) {
      console.error("Analysis API Error:", error);
      return res.status(500).json({
        error: error.message || "보고서를 분석하는 중 오류가 발생했습니다."
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
