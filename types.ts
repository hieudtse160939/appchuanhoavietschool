export interface Question {
  id: number;
  text: string;
  options: {
    label: string; // A, B, C, D
    content: string;
    isCorrect: boolean;
  }[];
}

export interface ExamPart {
  title: string;
  description?: string;
  questions: Question[];
}