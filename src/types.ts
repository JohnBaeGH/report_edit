export interface ForbiddenWord {
  id: string;
  word: string;
  replacement: string;
  category: "vague" | "unprofessional" | "cliché" | "evasive";
  explanation: string;
}

export interface DetectedWord {
  word: string;
  index: number;
  length: number;
  info: ForbiddenWord;
}

export interface LogicalError {
  originalText: string;
  errorType: string;
  explanation: string;
  improvedText: string;
  severity: "low" | "medium" | "high";
}

export interface AnalysisResult {
  bossAngerScore: number;
  bossComment: string;
  summaryFeedback: string;
  logicalErrors: LogicalError[];
}
