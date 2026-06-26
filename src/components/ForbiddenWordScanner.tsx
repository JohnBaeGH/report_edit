import React from "react";
import { AlertCircle, ArrowRight, Check, CheckCircle, Flame, ShieldAlert } from "lucide-react";
import { ForbiddenWord } from "../types";
import { FORBIDDEN_WORDS } from "../data/forbiddenWords";

interface ForbiddenWordScannerProps {
  text: string;
  onReplaceWord: (word: string, replacement: string) => void;
}

export const ForbiddenWordScanner: React.FC<ForbiddenWordScannerProps> = ({
  text,
  onReplaceWord,
}) => {
  // Find which forbidden words exist in the text
  const detectedWords = FORBIDDEN_WORDS.filter((item) => text.includes(item.word));

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "vague":
        return "모호한 표현";
      case "unprofessional":
        return "비전문적 표현";
      case "cliché":
        return "상투적 문구";
      case "evasive":
        return "회피성 단어";
      default:
        return "금지어";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "vague":
        return "bg-sky-50 text-sky-700 border-sky-100";
      case "unprofessional":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "cliché":
        return "bg-purple-50 text-purple-700 border-purple-100";
      case "evasive":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col gap-5">
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <h3 className="text-lg font-bold text-gray-900 tracking-tight">실시간 금지어 & 모호한 표현 탐색</h3>
        </div>
        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${detectedWords.length > 0 ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
          감지: {detectedWords.length}건
        </span>
      </div>

      {detectedWords.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <CheckCircle className="w-12 h-12 text-emerald-500 mb-2" />
          <p className="text-sm font-semibold text-gray-800">모호한 금지어가 발견되지 않았습니다!</p>
          <p className="text-xs text-gray-500 mt-1 max-w-[280px]">수치나 계획을 명확히 쓰셨군요. 사장님의 결재 확률이 높습니다!</p>
          
          <div className="mt-4 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px] text-emerald-800 flex items-center gap-1.5 font-medium animate-pulse">
            <span>🔖 결재 하이패스 안전 지대</span>
          </div>
        </div>
      ) : (
        <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
          <p className="text-xs text-slate-400 font-medium">단어를 클릭하여 제안 형식으로 자동 변환해 보세요.</p>
          
          {detectedWords.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100 font-mono">
                    &ldquo;{item.word}&rdquo;
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${getCategoryColor(item.category)}`}>
                    {getCategoryLabel(item.category)}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed font-normal">{item.explanation}</p>
                
                {/* Visual Correction Bridge */}
                <div className="flex items-center gap-2 pt-1 text-xs">
                  <span className="text-slate-400">수정안 제안:</span>
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                    <span className="font-mono text-[11px]">&ldquo;[{item.replacement}]&rdquo;</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end sm:items-center">
                <button
                  type="button"
                  onClick={() => onReplaceWord(item.word, `[${item.replacement}]`)}
                  className="w-full sm:w-auto px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  보고서에 반영
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Corporate Report Pro-Tip */}
      <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 text-xs text-indigo-800 flex gap-2">
        <span className="text-sm">💡</span>
        <p className="leading-relaxed">
          <strong className="font-semibold">작성 팁:</strong> 사장님은 정량적 데이터를 사랑합니다. <span className="underline decoration-indigo-400 font-semibold">'노력하겠습니다'</span> 대신 <span className="underline decoration-emerald-400 font-semibold">'A/B 테스트를 거쳐 15% 개선하겠습니다'</span>와 같이 명확한 행동 목표와 수치를 담으세요.
        </p>
      </div>
    </div>
  );
};
