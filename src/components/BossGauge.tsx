import React from "react";
import { motion, AnimatePresence } from "motion/react";

interface BossGaugeProps {
  score: number; // 0 to 100
  comment: string;
  isAnalyzing: boolean;
}

export const BossGauge: React.FC<BossGaugeProps> = ({
  score,
  comment,
  isAnalyzing,
}) => {
  // Determine anger level categories - 5 Distinct Emotional Steps (5단계)
  let label = "2단계: 흐뭇함 (무난한 결재) 😊";
  let colorClass = "from-emerald-500 to-teal-500";
  let bgClass = "bg-emerald-50";
  let borderClass = "border-emerald-200";
  let textClass = "text-emerald-700 font-semibold";
  let soundEffect = "음! 보고가 아주 깔끔하군. 바로 승인하지.";

  if (score <= 15) {
    // 1단계: 최고존엄 극찬 (눈부신 완벽함 / 감격의 폭풍 눈물)
    label = "1단계: 눈부신 완벽함 (감격의 폭풍 눈물) 😭✨";
    colorClass = "from-amber-400 via-emerald-400 to-indigo-500 animate-pulse bg-gradient-to-r";
    bgClass = "bg-gradient-to-r from-amber-50/80 via-emerald-50/80 to-teal-50/80";
    borderClass = "border-amber-300 shadow-md shadow-amber-100/40";
    textClass = "text-amber-800 font-extrabold";
    soundEffect = "김대리!! 자네가 우리 회사의 보배이자 보물이야!!! ♥";
  } else if (score <= 35) {
    // 2단계: 대만족 / 흐뭇 (온화함 / 무난한 통과)
    label = "2단계: 흐뭇함 (무난한 결재) 😊";
    colorClass = "from-emerald-500 to-teal-500";
    bgClass = "bg-emerald-50";
    borderClass = "border-emerald-200";
    textClass = "text-emerald-700 font-semibold";
    soundEffect = "음! 보고가 아주 깔끔하군. 바로 승인하지.";
  } else if (score <= 60) {
    // 3단계: 주시 / 약간 거슬림 (매의 눈 감시)
    label = "3단계: 약간 거슬림 (매의 눈 가동) 🤨";
    colorClass = "from-amber-400 to-orange-500";
    bgClass = "bg-amber-50";
    borderClass = "border-amber-200";
    textClass = "text-amber-800 font-semibold";
    soundEffect = "음... 김대리, 이 부분은 설명이 살짝 애매한데?";
  } else if (score <= 85) {
    // 4단계: 혈압 급상승 / 잔소리 (경고 상태)
    label = "4단계: 혈압 급상승 (미간 주름) 😡";
    colorClass = "from-orange-500 to-red-500";
    bgClass = "bg-orange-50";
    borderClass = "border-orange-200";
    textClass = "text-orange-800 font-bold";
    soundEffect = "하아... 김대리, 숫자로 딱 떨어지게 기재 못 해?";
  } else {
    // 5단계: 극대노 / 결재판 투척 직전 (뒷목 잡기)
    label = "5단계: 결재판 투척 직전 (뒷목 잡기) 🤬🔥";
    colorClass = "from-red-600 to-rose-700 animate-pulse";
    bgClass = "bg-rose-50";
    borderClass = "border-rose-300";
    textClass = "text-rose-900 font-extrabold";
    soundEffect = "야!!! 자네 지금 나랑 장난해?! 당장 지워!!!";
  }

  // Boss visual parts based on score
  const getBossExpressions = () => {
    if (isAnalyzing) {
      return {
        eyebrowsY: 1,
        eyebrowsRotate: 8,
        eyesPath: "M 24 26 L 36 28 M 64 28 L 76 26", // Sharp focused squinting eyes
        mouthPath: "M 38 64 Q 50 67 62 64", // Tightly shut lips
        sweatCount: 1,
        faceColor: "#FFE0B2",
        glassesColor: "#4B5563",
        tieAngle: -3,
        steamColor: "transparent",
      };
    }

    if (score <= 15) { // 1단계: 완벽 😭✨
      return {
        eyebrowsY: -4,
        eyebrowsRotate: -12, // extremely happy/relaxed eyebrows
        eyesPath: "M 22 26 Q 30 18 38 26 M 62 26 Q 70 18 78 26", // super happy crescent eyes
        mouthPath: "M 32 54 Q 50 82 68 54 Z", // wide-open joyful laughing mouth
        sweatCount: 0,
        faceColor: "#FFF3E0", // warmly flushed with pure gratitude
        glassesColor: "#F59E0B", // gleaming gold glasses!
        tieAngle: 0,
        steamColor: "transparent",
      };
    } else if (score <= 35) { // 2단계: 흐뭇 😊
      return {
        eyebrowsY: 0,
        eyebrowsRotate: 0,
        eyesPath: "M 22 25 Q 30 20 38 25 M 62 25 Q 70 20 78 25", // Happy closed eyes
        mouthPath: "M 35 60 Q 50 72 65 60", // Wide smile
        sweatCount: 0,
        faceColor: "#FFE0B2", // Warm skin tone
        glassesColor: "#374151",
        tieAngle: 0,
        steamColor: "transparent",
      };
    } else if (score <= 60) { // 3단계: 거슬림 🤨
      return {
        eyebrowsY: -2,
        eyebrowsRotate: -5,
        eyesPath: "M 24 25 L 36 25 M 64 25 L 76 25", // Straight questioning eyes
        mouthPath: "M 38 62 L 62 62", // Neutral flat mouth
        sweatCount: 1,
        faceColor: "#FFE0B2",
        glassesColor: "#1F2937",
        tieAngle: 5,
        steamColor: "transparent",
      };
    } else if (score <= 85) { // 4단계: 혈압상승 😡
      return {
        eyebrowsY: 3,
        eyebrowsRotate: 12, // Slanted angry eyebrows
        eyesPath: "M 24 27 L 34 22 M 66 22 L 76 27", // Squinting/frowning eyes
        mouthPath: "M 38 66 Q 50 56 62 66", // Downward sad/angry mouth
        sweatCount: 3,
        faceColor: "#FFCCBC", // Flushed skin tone
        glassesColor: "#B91C1C", // Red hot glasses
        tieAngle: 15, // Crooked tie
        steamColor: "rgba(239, 68, 68, 0.2)",
      };
    } else { // 5단계: 극대노 🤬
      return {
        eyebrowsY: 5,
        eyebrowsRotate: 20, // Extreme angry slant
        eyesPath: "M 22 24 L 34 28 M 66 28 L 78 24", // Outward slanting extreme eyes
        mouthPath: "M 42 55 Q 50 72 58 55 Z", // Wide open screaming mouth (filled)
        sweatCount: 5,
        faceColor: "#FF8A80", // Red face
        glassesColor: "#991B1B",
        tieAngle: -25, // Completely askew loosened tie
        steamColor: "rgba(220, 38, 38, 0.5)",
      };
    }
  };

  const expr = getBossExpressions();

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl border bg-white shadow-sm transition-all duration-300">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 tracking-tight">사장님 실시간 감정 레이더</h3>
          <p className="text-xs text-gray-500">보고서 논리와 표현에 따라 반응이 달라집니다.</p>
        </div>
        <div className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 flex items-center gap-1.5 border">
          <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse"></span>
          동기화 중
        </div>
      </div>

      {/* Main Visual: Boss Character with Sweat and Steam */}
      <div className="relative w-full h-52 flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 rounded-xl overflow-hidden border border-slate-200">
        
        {/* Steam Effect for Anger - Starts at Step 4 (score > 60) */}
        {score > 60 && (
          <div className="absolute inset-0 pointer-events-none flex justify-center gap-20">
            <motion.div
              animate={{ y: [-10, -50], opacity: [0, 0.6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
              className="w-1.5 h-12 bg-red-400/20 rounded-full blur-sm mt-10"
            />
            <motion.div
              animate={{ y: [0, -60], opacity: [0, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut", delay: 0.5 }}
              className="w-2 h-14 bg-red-400/20 rounded-full blur-sm mt-8"
            />
          </div>
        )}

        {/* Golden Sparkle & Joy Particles for extremely perfect report */}
        {score <= 15 && !isAnalyzing && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {/* Sparkle icons */}
            {[...Array(10)].map((_, i) => {
              const startX = 5 + (i * 17) % 90;
              const size = 12 + (i % 3) * 6;
              const duration = 2.5 + (i % 3) * 0.8;
              const delay = i * 0.3;
              return (
                <motion.span
                  key={`sparkle-${i}`}
                  initial={{ y: 220, x: `${startX}%`, opacity: 0, scale: 0.3, rotate: 0 }}
                  animate={{
                    y: -30,
                    opacity: [0, 1, 1, 0],
                    scale: [0.3, 1.2, 1, 0.4],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration,
                    delay,
                    ease: "easeOut"
                  }}
                  className="absolute text-amber-400 font-extrabold select-none pointer-events-none"
                  style={{ fontSize: `${size}px` }}
                >
                  {i % 2 === 0 ? "✨" : "★"}
                </motion.span>
              );
            })}
            {/* Flying hearts */}
            {[...Array(5)].map((_, i) => {
              const startX = 15 + (i * 23) % 70;
              const duration = 3 + (i % 2) * 1;
              const delay = i * 0.5 + 0.1;
              return (
                <motion.span
                  key={`heart-${i}`}
                  initial={{ y: 200, x: `${startX}%`, opacity: 0, scale: 0.4 }}
                  animate={{
                    y: -20,
                    opacity: [0, 0.9, 0.9, 0],
                    scale: [0.4, 1.1, 1, 0.5]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration,
                    delay,
                    ease: "easeOut"
                  }}
                  className="absolute text-rose-500 font-extrabold select-none pointer-events-none text-base"
                >
                  ♥
                </motion.span>
              );
            })}
          </div>
        )}

        {/* Boss Avatar SVG */}
        <motion.div
          animate={isAnalyzing ? {
            y: [0, -3, 0],
            rotate: [0, -0.8, 0.8, 0]
          } : {
            y: 0,
            rotate: 0
          }}
          transition={isAnalyzing ? {
            repeat: Infinity,
            duration: 1.6,
            ease: "easeInOut"
          } : {
            duration: 0.3
          }}
          className="relative w-40 h-40 flex items-center justify-center"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Background Desk Chair (Behind Boss) */}
            <path d="M 15 85 L 15 50 Q 15 35 30 35 L 70 35 Q 85 35 85 50 L 85 85 Z" fill="#334155" />
            <path d="M 25 35 L 25 15 Q 50 10 75 15 L 75 35" stroke="#1E293B" strokeWidth="4" fill="none" />

            {/* Neck */}
            <rect x="42" y="65" width="16" height="15" fill="#E0A990" rx="2" />

            {/* Suit Shoulders */}
            <path d="M 20 80 L 35 70 L 65 70 L 80 80 L 78 95 L 22 95 Z" fill="#1E293B" />
            
            {/* Shirt Collar */}
            <path d="M 40 70 L 50 82 L 60 70 Z" fill="#FFFFFF" />
            
            {/* Necktie (Moves/tilts based on anger) */}
            <motion.path
              animate={{ rotate: expr.tieAngle, originX: 0.5, originY: 0.7 }}
              transition={{ type: "spring", stiffness: 100 }}
              d="M 47 78 L 53 78 L 55 95 L 50 100 L 45 95 Z"
              fill={score > 80 ? "#DC2626" : "#2563EB"}
            />

            {/* Face/Head */}
            <motion.circle
              animate={{ fill: expr.faceColor }}
              transition={{ duration: 0.5 }}
              cx="50"
              cy="48"
              r="24"
            />

            {/* Hair - Side Balding / Classic Boss hair */}
            <path d="M 26 40 C 24 35 25 28 32 25 C 28 32 28 38 29 42 Z" fill="#64748B" />
            <path d="M 74 40 C 76 35 75 28 68 25 C 72 32 72 38 71 42 Z" fill="#64748B" />
            {/* Sparse top comb-over hair strands (highly relatable Korean boss detail) */}
            <path d="M 32 25 Q 50 20 68 25" stroke="#475569" strokeWidth="1" fill="none" />
            <path d="M 35 23 Q 50 17 65 23" stroke="#475569" strokeWidth="1" fill="none" />
            <path d="M 38 22 Q 50 15 62 22" stroke="#475569" strokeWidth="0.7" fill="none" />

            {/* Eyebrows */}
            <g>
              <motion.path
                animate={{
                  y: expr.eyebrowsY,
                  rotate: expr.eyebrowsRotate,
                  originX: 0.3,
                  originY: 0.3,
                }}
                transition={{ type: "spring", stiffness: 120 }}
                d="M 30 29 Q 36 26 42 29"
                stroke="#334155"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <motion.path
                animate={{
                  y: expr.eyebrowsY,
                  rotate: -expr.eyebrowsRotate,
                  originX: 0.7,
                  originY: 0.3,
                }}
                transition={{ type: "spring", stiffness: 120 }}
                d="M 58 29 Q 64 26 70 29"
                stroke="#334155"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Eyes */}
            <motion.path
              animate={{ d: expr.eyesPath }}
              transition={{ duration: 0.3 }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Glasses frame */}
            <g>
              <circle cx="36" cy="35" r="8" stroke={expr.glassesColor} strokeWidth="2" fill="rgba(191, 219, 254, 0.2)" />
              <circle cx="64" cy="35" r="8" stroke={expr.glassesColor} strokeWidth="2" fill="rgba(191, 219, 254, 0.2)" />
              <path d="M 44 35 L 56 35" stroke={expr.glassesColor} strokeWidth="2" />
              {/* Glasses side arms */}
              <path d="M 28 35 L 24 33" stroke={expr.glassesColor} strokeWidth="1.5" />
              <path d="M 72 35 L 76 33" stroke={expr.glassesColor} strokeWidth="1.5" />
            </g>

            {/* Nose (Slightly redder as anger builds) */}
            <path d="M 48 44 Q 50 48 52 44" stroke="#D1A080" strokeWidth="2" fill="none" />

            {/* Cheeks Blush for extreme joy/gratitude */}
            {score <= 15 && (
              <g>
                <circle cx="36" cy="50" r="4.5" fill="#F43F5E" opacity="0.45" />
                <circle cx="64" cy="50" r="4.5" fill="#F43F5E" opacity="0.45" />
              </g>
            )}

            {/* Tears of Joy (streaming down beautifully for ultra-perfection) */}
            {score <= 15 && !isAnalyzing && (
              <g>
                <motion.path
                  animate={{ y: [0, 3, 0], scale: [0.9, 1.1, 0.9] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  d="M 24 35 Q 21 38 23 41 Q 25 41 26 38 Z"
                  fill="#60A5FA"
                />
                <motion.path
                  animate={{ y: [0, 3, 0], scale: [0.9, 1.1, 0.9] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                  d="M 76 35 Q 79 38 77 41 Q 75 41 74 38 Z"
                  fill="#60A5FA"
                />
              </g>
            )}

            {/* Mouth */}
            <motion.path
              animate={{ d: expr.mouthPath }}
              transition={{ type: "spring", stiffness: 120 }}
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill={score > 80 ? "#EF4444" : (score <= 15 ? "#F43F5E" : "none")}
            />

            {/* Sweat Drops */}
            {expr.sweatCount >= 1 && (
              <motion.path
                animate={{ y: [0, 8, 0], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                d="M 28 44 C 27 46 25 47 26 49 C 27 50 29 48 29 46 Z"
                fill="#3B82F6"
              />
            )}
            {expr.sweatCount >= 3 && (
              <motion.path
                animate={{ y: [0, 12, 0], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}
                d="M 72 45 C 71 47 69 48 70 50 C 71 51 73 49 73 47 Z"
                fill="#3B82F6"
              />
            )}
          </svg>
        </motion.div>

        {/* Text Sound Effect overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
          <span className="text-[10px] font-mono tracking-wider text-slate-300 uppercase">Status Radar</span>
          <span className={`text-xs font-bold ${score <= 15 ? 'text-amber-300 animate-bounce' : (score > 60 ? 'text-red-400 animate-bounce' : 'text-emerald-400')}`}>
            {soundEffect}
          </span>
        </div>
      </div>

      {/* Pressure Gauge/Dial (Linear and arc indicators) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gray-700">사장님 혈압/분노 수치</span>
          <span className="font-mono font-bold text-gray-900 text-lg">{score}<span className="text-xs text-gray-500">/100 mmHg</span></span>
        </div>

        {/* Gauge Track */}
        <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-hidden border">
          {/* Dynamic Fill Area */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`h-full bg-gradient-to-r ${colorClass}`}
          />
          {/* Threshold markers corresponding to the 5 stages */}
          <div className="absolute top-0 bottom-0 left-[15%] w-px bg-slate-300"></div>
          <div className="absolute top-0 bottom-0 left-[35%] w-px bg-slate-300"></div>
          <div className="absolute top-0 bottom-0 left-[60%] w-px bg-slate-300"></div>
          <div className="absolute top-0 bottom-0 left-[85%] w-px bg-slate-400"></div>
        </div>

        {/* Custom state text indicators - 5 Stages */}
        <div className="flex justify-between text-[10.5px] text-gray-500 font-semibold px-0.5 tracking-tight">
          <span className="text-amber-600">1단계:완벽(≤15)</span>
          <span className="text-emerald-600">2단계:흐뭇(≤35)</span>
          <span className="text-amber-500">3단계:주시(≤60)</span>
          <span className="text-orange-500">4단계:경고(≤85)</span>
          <span className="text-rose-600">5단계:극대노(&gt;85)</span>
        </div>
      </div>

      {/* Diagnosis Label Box */}
      <div className={`p-3 rounded-xl border ${bgClass} ${borderClass} ${textClass} flex items-center gap-3 transition-colors duration-300`}>
        <div className="text-xl">
          {score <= 15 && "😭✨"}
          {score > 15 && score <= 35 && "🟢"}
          {score > 35 && score <= 60 && "🟡"}
          {score > 60 && score <= 85 && "🟠"}
          {score > 85 && "🔴"}
        </div>
        <div>
          <p className="text-xs uppercase font-mono font-semibold tracking-wider opacity-60">현재 감정 상태 (5단계)</p>
          <p className="text-sm font-bold">{label}</p>
        </div>
      </div>

      {/* Elegant Speech Bubble for Boss Feedback */}
      <div className="relative mt-2">
        <p className="text-xs font-semibold text-gray-400 mb-1 ml-1">사장님의 직접 피드백 (Boss's Reaction)</p>
        <div className="relative p-4 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800">
          {/* Speech bubble tail */}
          <div className="absolute top-[-8px] left-10 w-4 h-4 bg-slate-900 border-l border-t border-slate-800 rotate-45"></div>
          
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-4 space-y-2"
              >
                <div className="flex space-x-1.5">
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-bounce delay-150"></div>
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-bounce delay-300"></div>
                </div>
                <p className="text-xs text-slate-400 font-mono">붉은 펜을 꺼내 미간을 찌푸리는 중...</p>
              </motion.div>
            ) : (
              <motion.div
                key="comment-content"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm leading-relaxed font-semibold italic text-rose-200">
                  &ldquo;{comment || "보고서 어디 한 번 보자. 요새 애들은 글쓰기 기본이 안 되어 있어... 모호한 말만 잔뜩 써 놓으면 결재해 줄 줄 알았어?!"}&rdquo;
                </p>
                {comment && (
                  <div className="mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between items-center">
                    <span>전결권자: 사장 박두식</span>
                    <span className="px-1.5 py-0.5 rounded bg-rose-950/50 text-rose-300 border border-rose-800/50">잔소리 발송됨</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
