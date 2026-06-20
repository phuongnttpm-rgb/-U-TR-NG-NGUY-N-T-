/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  hint?: string;
}

export type GameStep = 'START' | 'QUIZ' | 'RESULT';

export interface GameState {
  playerName: string;
  playerClass: string;
  selectedTopic: string;
  step: GameStep;
  currentQuestionIndex: number;
  score: number;
  answersHistory: {
    questionIndex: number;
    selectedAnswer: number;
    isCorrect: boolean;
    timeLeft: number;
  }[];
}
