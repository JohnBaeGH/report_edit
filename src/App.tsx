import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Sparkles, 
  Trash2, 
  Check, 
  Copy, 
  HelpCircle, 
  TrendingUp, 
  RefreshCw, 
  ChevronRight, 
  AlertTriangle,
  Flame,
  ThumbsUp,
  X
} from "lucide-react";
import { ForbiddenWordScanner } from "./components/ForbiddenWordScanner";
import { BossGauge } from "./components/BossGauge";
import { AnalysisResult, LogicalError } from "./types";

// Dynamic report presets to let user test immediately
const PRESETS = [
  {
    title: "신규 서비스 보고 (금지어 범벅)",
    level: "worst",
    levelLabel: "🔥 최악 (금지어 범벅)",
    text: "이번 신규 서비스 활성화 건에 대해 보고드립니다.\n\n현재 마케팅 효율이 다소 저하되어 있는 상태이나, 향후 가급적 빠른 시일 내 적절히 대응할 예정입니다. 담당 부서와 최대한 조속히 협의하여 최선책을 도출하도록 노력하겠습니다. 추후 상세 안건은 긍정적으로 검토 예정입니다.",
    result: {
      bossAngerScore: 95,
      bossComment: "김대리, 장난해?! 보고서에 온통 '최대한', '적절히', '추후 예정' 같은 말장난만 가득 채우면 내가 승인해 줄 것 같아?! 당장 전부 뜯어고쳐 와!",
      summaryFeedback: "회피성 언어인 '4대 금지어'가 모든 단락에 밀집되어 있어 실행 의지가 전혀 보이지 않는 최악의 기획서입니다. 객관적 수치와 확정 기한을 명시하여 전면 개편하십시오.",
      logicalErrors: [
        {
          originalText: "향후 가급적 빠른 시일 내 적절히 대응할 예정입니다",
          errorType: "구체성 극도로 부족",
          explanation: "'향후', '가급적', '빠른 시일 내', '적절히' 등 사장님이 극도로 싫어하는 4대 모호한 표현이 집약되어 있습니다.",
          improvedText: "7월 10일까지 타사 분석을 완료하고 7월 15일 이전에 세부 마케팅 수단별 타임라인을 공표하겠습니다",
          severity: "high"
        },
        {
          originalText: "최대한 조속히 협의하여 최선책을 도출하도록 노력하겠습니다",
          errorType: "감정적 의지 표현",
          explanation: "'노력'은 실무의 결과물이 아닙니다. 협의 미팅 일정을 잡고 최종 보고 기한을 박아넣어야 사장님이 결재판을 던지지 않습니다.",
          improvedText: "7월 5일 영업일 마감 전까지 마케팅전략팀과 공동 검증 미팅을 거쳐 대안별 ROI 산출표를 제공하겠습니다",
          severity: "high"
        },
        {
          originalText: "추후 상세 안건은 긍정적으로 검토 예정입니다",
          errorType: "책임 회피형 계획",
          explanation: "'검토 예정'은 아무 일도 하지 않겠다는 세련된 핑계입니다. 정확한 의사결정 수립 단계를 정해 기재하세요.",
          improvedText: "7월 20일 임원 회의 안건으로 상정하여 3분기 예산 집행 계획을 확정 짓겠습니다",
          severity: "medium"
        }
      ]
    }
  },
  {
    title: "하반기 경영 계획 (근거 부족)",
    level: "bad",
    levelLabel: "⚠️ 경고 (논리 부족)",
    text: "2026년 하반기 경영 계획 보고.\n\n최근 시장 트렌드가 급격히 변하고 있지만, 우리 브랜드 파워가 막강하므로 경쟁사 대비 뛰어난 실적을 낼 것입니다. 구체적인 예산 배분은 향후 상황을 보며 최선책을 수립할 예정이며, 전 사원이 합심하여 최선을 다하면 매출이 대폭 늘어날 것으로 확신합니다.",
    result: {
      bossAngerScore: 72,
      bossComment: "브랜드 파워만 믿고 구체적인 예산이나 수치 하나 없이 '잘될 거다', '열심히 하겠다'라니! 이게 일기장이지 보고서인가?! 근거를 가져와!",
      summaryFeedback: "현실적인 리소스 분석 및 시장 데이터 없이 낙관적인 '주관적 확신'에 가깝습니다. 실체적인 대안 분석과 수치 기반 예산 분배 시나리오를 보강하세요.",
      logicalErrors: [
        {
          originalText: "우리 브랜드 파워가 막강하므로 경쟁사 대비 뛰어난 실적을 낼 것입니다",
          errorType: "근거 없는 낙관",
          explanation: "시장의 위협 요인(경쟁업체 동향, 객관적 선호도 지표) 분석이 전혀 없고 막연한 애국심이나 브랜드 맹신에 근거하여 기재되었습니다.",
          improvedText: "자사 브랜드 인지도 조사 결과(A사 대비 +3.4% 우위)를 기반으로 고부가가치 타겟 제품군 마케팅에 집중해 매출을 증대하겠습니다",
          severity: "high"
        },
        {
          originalText: "구체적인 예산 배분은 향후 상황을 보며 최선책을 수립할 예정이며",
          errorType: "실행 구체성 결여",
          explanation: "'상황을 본다'는 미결정 표현은 예산 기획 단계에서 절대 금물입니다. 예상 범위라도 확실히 박아두세요.",
          improvedText: "초기 마케팅 예산 1억 원을 분기별 2,500만 원씩 균등 배분하고, 2분기 성과(ROAS) 검증 후 하반기 추가 리소스를 집중 편성하겠습니다",
          severity: "medium"
        }
      ]
    }
  },
  {
    title: "마케팅 집행 계획 (수치화)",
    level: "optimized",
    levelLabel: "✨ 최적 (완벽 정량화)",
    text: "2026년 3분기 디지털 마케팅 집행 계획.\n\n지난 분기 대비 획득 비용(CAC)이 12% 상승함에 따라, 7월 15일까지 총 예산의 25%를 퍼포먼스 광고에서 인플루언서 협업 채널로 재배분합니다. 이를 통해 전환율(CVR)을 기존 1.8%에서 2.3%까지 끌어올리는 것을 목표로 하며, 매주 목요일 주간 회의를 통해 지표를 교차 검증하겠습니다.",
    result: {
      bossAngerScore: 12,
      bossComment: "음! 역시 김대리야. 원인 분석 확실하고 언제까지 뭘 바꿀 건지 숫자가 아주 명확하잖아. 잔소리할 구석이 전혀 없네. 바로 진행해!",
      summaryFeedback: "지표 변화(CAC 12% 상승)에 대한 원인 대책(7월 15일까지 25% 재배치)이 명확하며, 타겟 목표치(CVR 2.3%)와 교차 검증 주기(매주 목요일)까지 완벽하게 정량화된 우수 보고서입니다.",
      logicalErrors: []
    }
  },
  {
    title: "핵심인재 유지 방안 (대안/예산)",
    level: "optimized",
    levelLabel: "✨ 최적 (명확한 대안)",
    text: "2026년 IT개발그룹 핵심인재 이탈 방지 방안\n\n1. 현황 및 문제점: \n최근 1년간 개발 3팀 퇴사율이 전사 평균(5%) 대비 3배 높은 15%로 증가함. 퇴사 인터뷰 결과 야간 근무 빈도 상승 및 동종 업계 대비 기본급 10% 열세가 주 원인으로 확인됨.\n\n2. 해결 대책 및 예산:\n- 7월 1일부터 시차출퇴근제를 도입하여 연장 근무 시간을 분기당 20시간 이내로 단축.\n- 핵심 개발 인력 5명에 대해 분기별 기술 수당(월 30만 원) 신설 추진. 소요 예산은 금년도 불용 마케팅 예산 1,800만 원 전용하여 마련함.\n- 연말 평가 연계 인센티브 테이블을 12월 10일까지 개정 공표 예정.",
    result: {
      bossAngerScore: 8,
      bossComment: "개발팀 퇴사 원인과 그에 상응하는 리소스 대안이 현실적이네. 예산 출처까지 마케팅 불용 예산으로 정확히 연계한 점이 최고야. 올바른 보고의 정석이다.",
      summaryFeedback: "현황 문제점(퇴사율 15%)을 규명하고, 야간 단축 목표, 예산 마련 방안(불용액 1,800만 원 전용), 그리고 구체적 마일스톤(12월 10일까지 개정 공표)까지 매끄럽게 구조화된 수작입니다.",
      logicalErrors: []
    }
  },
  {
    title: "물류 자동화 도입 (ROI 분석)",
    level: "optimized",
    levelLabel: "✨ 최적 (ROI 분석형)",
    text: "동부 물류센터 포장 공정 자동화 도입 계획안\n\n1. 추진 배경:\n온라인 주문 폭주로 인해 당일 출고 실패율이 작년 0.8%에서 올해 2.4%로 증가. 인력 추가 수급 대비 자동화 설비 도입 시의 운영 효율 우수함.\n\n2. 세부 도입 안건:\n- 하드웨어: 다축 협동 로봇 2대 및 자동 테이핑기 도입. 총 도입 비용 1억 2,000만 원.\n- 타임라인: 7월 20일 계약 체결, 8월 30일까지 설치 완료 및 시범 테스트 실시 후 9월 1일부터 상용 가동.\n- 기대 효과(ROI): 처리 용량이 시간당 400박스에서 900박스로 125% 증가하며, 초기 투자 비용은 도입 후 14개월 시점에 전액 회수 가능할 것으로 예상됨.",
    result: {
      bossAngerScore: 10,
      bossComment: "1억 2천 투자해서 14개월 만에 회수되고 효율은 125%나 뛴다라... 이런 명료한 기획서라면 결재판 투척은커녕 당장 특허 상여금이라도 얹어주고 싶군. 완벽하다!",
      summaryFeedback: "수치화된 추진 배경(실패율 2.4%), 기한 명시(9월 1일 상용화), 투자 대비 성과율 및 회수 기간(ROI 14개월) 분석이 극도로 명쾌하여 전결권자의 결심을 쉽게 돕는 수려한 비즈니스 계획입니다.",
      logicalErrors: []
    }
  }
];

export default function App() {
  const [reportText, setReportText] = useState<string>(() => {
    const saved = localStorage.getItem("report_text");
    return saved || PRESETS[0].text;
  });

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  
  // Initial boss state starts in a peaceful, neutral mood ("평소 기분")
  const [bossResult, setBossResult] = useState<AnalysisResult>(() => {
    return {
      bossAngerScore: 15,
      bossComment: "음, 김대리. 새로운 보고서 초안인가? 어디 한 번 읊어보게. (결재 상신 버튼을 누르면 나의 혈압 상승 지수가 계산되네.)",
      summaryFeedback: "보고서가 아직 결재 상신되지 않았습니다. 하단의 [결재 상신 (AI 분석)] 버튼을 클릭하여 분석을 시작하세요.",
      logicalErrors: []
    };
  });

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("report_text", reportText);
  }, [reportText]);

  // Handle automatic replacement of single forbidden words
  const handleReplaceWord = (word: string, replacement: string) => {
    const regex = new RegExp(word, "g");
    setReportText((prev) => prev.replace(regex, replacement));
  };

  // Trigger Gemini AI report analysis
  const handleAnalyze = async () => {
    if (!reportText.trim()) {
      alert("보고서 내용을 입력해 주세요.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: reportText }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "서버 응답 오류가 발생했습니다.");
      }

      const data: AnalysisResult = await response.json();
      setBossResult(data);
    } catch (err: any) {
      console.error(err);
      setAnalysisError(err.message || "보고서 분석 중 문제가 발생했습니다.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Replace a specific bad sentence with the AI improved version
  const replaceSentence = (original: string, improved: string) => {
    // Escape regex characters
    const escaped = original.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "g");
    setReportText((prev) => prev.replace(regex, improved));
  };

  // Apply all improved sentences at once
  const applyAllImprovements = () => {
    let updatedText = reportText;
    bossResult.logicalErrors.forEach((err) => {
      const escaped = err.originalText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "g");
      updatedText = updatedText.replace(regex, err.improvedText);
    });
    setReportText(updatedText);
    
    // Set feedback response scores to a happy state
    setBossResult(prev => ({
      ...prev,
      bossAngerScore: 12,
      bossComment: "어라? 김대리가 이번엔 제법 뼈대 있게 보고서를 고쳐왔네. 진작 이렇게 가져왔어야지! 결재 통과!",
      summaryFeedback: "AI 조정을 전면 반영하여 애매한 표현과 무책임한 예정 사항이 사라졌습니다. 완벽하게 정량화된 실천 위주의 비즈니스 문서로 환골탈태했습니다."
    }));
  };

  const copyToClipboard = (text: string, index?: number) => {
    navigator.clipboard.writeText(text);
    if (index !== undefined) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } else {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-20">
      {/* Upper Brand Utility Header */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-gradient-to-tr from-rose-500 to-amber-500 rounded-lg text-white font-bold flex items-center justify-center">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-rose-400 font-bold">PRO REPORT CRITIQUE</span>
              <h1 className="text-sm font-bold tracking-tight">보고서 금지어 감지 및 AI 논리 교정 시스템</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>결재 적합성 모듈: v1.2</span>
            <span className="h-3 w-px bg-slate-700"></span>
            <span>최종 빌드: 2026년 6월</span>
          </div>
        </div>
      </div>

      {/* Hero Visual Section */}
      <header className="bg-gradient-to-b from-slate-900 to-slate-800 text-white pt-10 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-xs font-bold text-rose-300">
            🚨 사장님이 싫어하는 모호함 완벽 차단!
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            “최대한? 적절히? 언제까지 하겠다는 거야!”
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            보고서에 슬그머니 끼워 넣은 무책임한 회피형 언어와 상투적인 금지어를 감지해 내고,
            깐깐한 사장님의 혈압지수를 실시간 측정하여 탄탄한 직장인 보고서로 자동 리모델링하세요.
          </p>
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Editor & Scanner Area (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Template Selectors */}
            <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">원클릭 테스트용 샘플 보고서 선택</span>
                  <p className="text-[11px] text-slate-400">최악부터 최적까지 사장님의 분노 유발 단계를 체험해 보세요.</p>
                </div>
                <div className="flex gap-2 text-[10px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100">🔥 최악</span>
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-100">⚠️ 경고</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">✨ 최적</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                {PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setReportText(preset.text);
                      setAnalysisError(null);
                      setBossResult({
                        bossAngerScore: 15,
                        bossComment: `음, 김대리. "${preset.title}" 건인가? 어떤 내용인지 한 번 읽어볼 테니 '결재 상신 (AI 분석)' 버튼을 눌러보게.`,
                        summaryFeedback: "새로운 보고서 샘플이 로드되었습니다. 하단의 [결재 상신 (AI 분석)] 버튼을 클릭하시면 깐깐한 사장님의 혈압지수 변화와 피드백이 애니메이션과 함께 표시됩니다.",
                        logicalErrors: []
                      });
                    }}
                    className={`p-3.5 text-left border rounded-xl hover:bg-slate-50 transition-all text-xs font-semibold flex flex-col justify-between h-28 cursor-pointer group ${
                      preset.level === "worst" 
                        ? "border-rose-100 hover:border-rose-300 bg-rose-50/10" 
                        : preset.level === "bad"
                        ? "border-amber-100 hover:border-amber-300 bg-amber-50/10"
                        : "border-emerald-100 hover:border-emerald-300 bg-emerald-50/10"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-extrabold tracking-tight ${
                        preset.level === "worst" 
                          ? "bg-rose-100 text-rose-800" 
                          : preset.level === "bad"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {preset.levelLabel}
                      </span>
                      <span className="text-slate-800 line-clamp-2 block group-hover:text-slate-900 transition-colors pt-0.5 leading-snug">
                        {preset.title}
                      </span>
                    </div>
                    <span className="text-[10px] text-indigo-600 font-bold block mt-1 group-hover:translate-x-1 transition-transform">
                      체험하기 &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Interactive Report Text Editor */}
            <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
              <div className="border-b px-5 py-4 flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-bold text-gray-700">회사 보고서 본문 내용 입력</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("작성 중인 보고서 내용을 전체 삭제하시겠습니까?")) {
                        setReportText("");
                        setBossResult({
                          bossAngerScore: 15,
                          bossComment: "음? 보고서 내용이 비어 있네. 무슨 내용을 쓸지 적어보게나.",
                          summaryFeedback: "본문 내용이 지워졌습니다. 새로운 내용을 작성하거나 상단 샘플 중 하나를 선택해 주세요.",
                          logicalErrors: []
                        });
                      }
                    }}
                    className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="전체 지우기"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Text Area Input */}
              <div className="relative">
                <textarea
                  id="report-textarea"
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="여기에 보고서 본문 내용을 붙여넣거나 직접 작성해 보세요..."
                  rows={9}
                  className="w-full p-5 text-sm font-normal text-slate-800 focus:outline-none focus:ring-0 resize-y leading-relaxed font-mono bg-white"
                />
                
                {/* Visual length indicators */}
                <div className="absolute bottom-2 right-4 text-[10px] text-gray-400 font-mono">
                  글자 수: {reportText.length}자
                </div>
              </div>

              {/* Action trigger button row */}
              <div className="p-4 bg-slate-50 border-t flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping"></span>
                  Gemini AI가 실시간 준비되어 있습니다.
                </div>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !reportText.trim()}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-slate-900 to-indigo-950 text-white font-bold rounded-xl hover:from-slate-800 hover:to-indigo-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      사장님 분노 심사 분석 중...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      AI 논리 분석 & 결재 올리기
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error alerts if any */}
            {analysisError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold">분석 요청 중 오류가 발생했습니다</p>
                  <p className="opacity-90">{analysisError}</p>
                </div>
              </div>
            )}

            {/* Realtime Jargon Word Scanner */}
            <ForbiddenWordScanner
              text={reportText}
              onReplaceWord={handleReplaceWord}
            />

          </div>

          {/* RIGHT: Boss Reaction & AI Logic Critique (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* The Interactive Boss Character and Blood Pressure Meter */}
            <BossGauge
              score={bossResult.bossAngerScore}
              comment={bossResult.bossComment}
              isAnalyzing={isAnalyzing}
            />

            {/* Logical Error Critique Panel */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">AI 논리적 오류 심사</h3>
                </div>
                
                {bossResult.logicalErrors.length > 0 && (
                  <button
                    type="button"
                    onClick={applyAllImprovements}
                    className="px-3 py-1 text-[10px] sm:text-xs font-bold rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200 transition-colors flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    전체 자동 교정 적용
                  </button>
                )}
              </div>

              {/* Analysis Summary */}
              <div className="bg-slate-50 p-4 rounded-xl border">
                <p className="text-xs uppercase font-mono font-extrabold text-slate-400 mb-1">종합 결재 의견 (Summary Feedback)</p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {bossResult.summaryFeedback || "보고서를 제출한 후 분석 버튼을 누르면 이 자리에 인공지능 정밀 보고서 처방이 제공됩니다."}
                </p>
              </div>

              {/* List of individual logical problems with copy options */}
              <div className="space-y-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">주요 논리 결함 진단 목록 ({bossResult.logicalErrors.length})</p>

                {bossResult.logicalErrors.length === 0 ? (
                  <div className="text-center py-10 bg-slate-50 border border-dashed rounded-xl">
                    <p className="text-xs font-semibold text-slate-500">논리적 오류가 감지되지 않았습니다.</p>
                    <p className="text-[11px] text-slate-400 mt-1">완벽하고 견고하게 잘 쓰인 명문입니다!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bossResult.logicalErrors.map((err, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-white shadow-xs flex flex-col gap-3 hover:border-slate-200 transition-all">
                        
                        {/* Error Header & Bad Line Display */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-slate-100 text-slate-600 border">
                              오류 유형: {err.errorType}
                            </span>
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                              err.severity === "high" 
                                ? "bg-red-50 text-red-700 border border-red-200" 
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}>
                              위험: {err.severity}
                            </span>
                          </div>

                          <div className="bg-rose-50/50 p-2.5 rounded-lg border border-rose-100 text-xs">
                            <span className="text-rose-500 font-bold block text-[10px] uppercase mb-0.5">기존 문장</span>
                            <span className="text-rose-900 font-mono italic font-semibold line-through">
                              &ldquo;{err.originalText}&rdquo;
                            </span>
                          </div>
                        </div>

                        {/* Cruel Truth Explanation */}
                        <div className="text-xs text-gray-600 bg-amber-50/40 p-3 rounded-lg border border-amber-100 leading-relaxed font-normal">
                          <span className="text-amber-700 font-extrabold block text-[10px] uppercase mb-0.5">사장님이 극혐하는 이유</span>
                          {err.explanation}
                        </div>

                        {/* Ideal Improvement Suggestion */}
                        <div className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-100 text-xs flex flex-col gap-2">
                          <div>
                            <span className="text-emerald-700 font-bold block text-[10px] uppercase mb-0.5">AI 논리 보완 추천안</span>
                            <span className="text-emerald-900 font-semibold font-mono">
                              &ldquo;{err.improvedText}&rdquo;
                            </span>
                          </div>

                          {/* Action controls for the sentence */}
                          <div className="flex justify-end gap-1.5 pt-1 border-t border-emerald-100/50">
                            <button
                              type="button"
                              onClick={() => copyToClipboard(err.improvedText, idx)}
                              className="px-2 py-1 text-[10px] bg-white hover:bg-slate-50 border rounded text-slate-600 font-bold flex items-center gap-1 transition-all"
                            >
                              {copiedIndex === idx ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  복사 완료
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  클립보드 복사
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => replaceSentence(err.originalText, err.improvedText)}
                              className="px-2 py-1 text-[10px] bg-slate-900 text-white hover:bg-slate-800 rounded font-bold flex items-center gap-1 transition-all"
                            >
                              본문에 바로 교체
                            </button>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action to update the whole page */}
              {bossResult.logicalErrors.length > 0 && (
                <div className="border-t pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const textLines = bossResult.logicalErrors.map(e => `[수정안] ${e.improvedText}`).join("\n\n");
                      copyToClipboard(textLines);
                    }}
                    className="w-full py-2.5 text-xs font-bold text-center border rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-slate-700"
                  >
                    {copiedAll ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        클립보드에 모든 추천 문장 복사 완료!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        교정 완료된 문장 전체 클립보드 복사
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </main>

      {/* Elegant minimalist footer */}
      <footer className="max-w-4xl mx-auto px-4 mt-16 text-center text-xs text-slate-400 space-y-1">
        <p>본 교정기는 대한민국 사장님들의 실제 잔소리 피드백과 모호성 탐색 기법을 바탕으로 개발되었습니다.</p>
        <p>&copy; 2026 Smart Report Co-Pilot. All rights reserved.</p>
      </footer>
    </div>
  );
}
