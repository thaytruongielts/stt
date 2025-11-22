export interface Question {
  id: number;
  text: string;
  options: {
    [key: string]: string; // A, B, C, D map to text
  };
  correctAnswer: string; // 'A', 'B', 'C', or 'D'
  explanation: string;
}

export type GameState = 'welcome' | 'playing' | 'results';

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  answers: { [questionId: number]: boolean }; // Track correct/incorrect per question
}