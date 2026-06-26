import { ForbiddenWord } from "../types";

export const FORBIDDEN_WORDS: ForbiddenWord[] = [
  {
    id: "fw1",
    word: "최대한",
    replacement: "구체적인 수치 또는 구체적 목표 기재",
    category: "vague",
    explanation: "'최대한'은 기준이 모호하여 책임을 피하는 인상을 줍니다. 명확한 수치나 목표치를 기재하세요."
  },
  {
    id: "fw2",
    word: "적절히",
    replacement: "명확한 판단 기준 또는 프로세스 명시",
    category: "vague",
    explanation: "무엇이 '적절한' 수준인지 알 수 없습니다. 구체적인 사내 가이드라인이나 매뉴얼 기준을 제시하세요."
  },
  {
    id: "fw3",
    word: "빠른 시일 내",
    replacement: "구체적인 목표 기한 (예: 7월 5일까지, 금주 금요일까지)",
    category: "vague",
    explanation: "받아들이는 사람에 따라 하루가 될 수도, 한 달이 될 수도 있습니다. 날짜와 시간을 명시해 주세요."
  },
  {
    id: "fw4",
    word: "검토 예정",
    replacement: "실행 계획 및 의사결정 일정 (예: '분석 후 7월 중 가부 결정')",
    category: "evasive",
    explanation: "'예정'만 하고 실행하지 않는 인상을 줍니다. 구체적인 완료 기한이나 다음 단계를 약속하세요."
  },
  {
    id: "fw5",
    word: "노력하겠습니다",
    replacement: "구체적 대응책 제시 (예: 'A 프로세스를 도입하여 원천 차단하겠습니다')",
    category: "evasive",
    explanation: "비즈니스는 감정이나 태도가 아닌 실적과 행동입니다. '노력' 대신 '어떻게 조치할 것인지' 실질적 방안을 적으세요."
  },
  {
    id: "fw6",
    word: "최선을 다해",
    replacement: "리소스 투입 계획이나 추진 모델 기재",
    category: "evasive",
    explanation: "보고서에 감정적인 수식어는 신뢰성을 낮춥니다. 객관적인 리소스 배분 계획을 명시하세요."
  },
  {
    id: "fw7",
    word: "긍정적으로",
    replacement: "가시적인 의사결정 조건 명시 (예: '타당성 평가 만족 시 도입 예정')",
    category: "vague",
    explanation: "'긍정적'이라는 모호한 선호 표현보다 추진을 위한 실체적인 조건 또는 장애요소를 명시하세요."
  },
  {
    id: "fw8",
    word: "향후",
    replacement: "구체적 시기 (예: '2026년 하반기', '다음 영업분기부터')",
    category: "vague",
    explanation: "막연히 먼 미래로 느껴집니다. 명확한 시기 구분을 기재하는 것이 좋습니다."
  },
  {
    id: "fw9",
    word: "추후",
    replacement: "구체적 단계 또는 일정 (예: '계약 완료 후 영업일 3일 내')",
    category: "vague",
    explanation: "일의 선후 관계나 연계 타이밍을 정확히 알 수 없습니다. 특정 이벤트나 완료 시점을 명시하세요."
  },
  {
    id: "fw10",
    word: "가급적",
    replacement: "필수 및 선택 요건 분리 (예: '원칙적으로 필수 조건으로 지정')",
    category: "vague",
    explanation: "안 해도 된다는 핑계의 여지를 남깁니다. 허용 예외 기준을 명확히 명시하세요."
  },
  {
    id: "fw11",
    word: "조속히",
    replacement: "특정 날짜나 완료 시점",
    category: "vague",
    explanation: "'빨리' 하겠다는 의미의 행정적 수사일 뿐입니다. 기한을 구체화하여 실행력을 보장하세요."
  },
  {
    id: "fw12",
    word: "상당 부분",
    replacement: "정량적 수치 및 백분율 (예: '75% 이상', '3개 본부 중 2개')",
    category: "unprofessional",
    explanation: "대부분인지 일부인지 판단을 흐리게 만듭니다. 수치나 정량적 통계를 제공하세요."
  },
  {
    id: "fw13",
    word: "적합한",
    replacement: "기준 조건 기술 (예: '요구 사양서의 3개 항목을 총족하는')",
    category: "unprofessional",
    explanation: "누구에게 어떤 조건으로 적합한지 객관적인 요건을 명시해 야 신뢰감을 얻습니다."
  },
  {
    id: "fw14",
    word: "최선책",
    replacement: "검토된 구체적 대안 (예: 'A안 대비 비용이 20% 절감되는 B안')",
    category: "cliché",
    explanation: "스스로 '최선'이라고 선언하기보다는 복수 대안을 비교 평가한 데이터를 기술하세요."
  }
];
