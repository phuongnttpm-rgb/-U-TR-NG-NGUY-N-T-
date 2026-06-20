/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GraduationCap, Sparkles } from 'lucide-react';
import BackgroundAtom from './components/BackgroundAtom';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import KnowledgeMap from './components/KnowledgeMap';
import { questionsDB } from './questions';
import { GameStep, Question } from './types';
import { soundEffects } from './utils';

export default function App() {
  const [step, setStep] = useState<GameStep>('START');
  const [playerName, setPlayerName] = useState('');
  const [playerClass, setPlayerClass] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('1');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  const [answersHistory, setAnswersHistory] = useState<any[]>([]);
  const [isTheoryOpen, setIsTheoryOpen] = useState(false);

  // Shuffler to maximize review quality for repetitive drilling
  const shuffleArray = <T,>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const handleStartGame = (name: string, className: string, topicId: string) => {
    setPlayerName(name);
    setPlayerClass(className);
    setSelectedTopic(topicId);

    // Retrieve topic-specific questions and shuffle them
    const topicQuestions = questionsDB[topicId] || [];
    const randomizedQuestions = shuffleArray(topicQuestions);
    setQuestions(randomizedQuestions);

    setScore(0);
    setAnswersHistory([]);
    setStep('QUIZ');
  };

  const handleFinishGame = (finalScore: number, history: any[]) => {
    setScore(finalScore);
    setAnswersHistory(history);
    setStep('RESULT');
  };

  const handleRestartGame = () => {
    const topicQuestions = questionsDB[selectedTopic] || [];
    const randomizedQuestions = shuffleArray(topicQuestions);
    setQuestions(randomizedQuestions);
    setScore(0);
    setAnswersHistory([]);
    setStep('QUIZ');
  };

  const handleExitToMenu = () => {
    setStep('START');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 md:p-8 select-none font-sans overflow-y-auto w-full">
      {/* Dynamic Background */}
      <BackgroundAtom />

      {/* Main Content Container with Motion Transitions */}
      <div className="w-full relative z-10 flex items-center justify-center min-h-[500px]">
        <AnimatePresence mode="wait">
          {isTheoryOpen ? (
            <motion.div
              key="theory"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full"
            >
              <KnowledgeMap onClose={() => setIsTheoryOpen(false)} />
            </motion.div>
          ) : step === 'START' ? (
            <motion.div
              key="start"
              className="w-full"
            >
              <StartScreen 
                onStart={handleStartGame} 
                onOpenTheory={() => setIsTheoryOpen(true)} 
              />
            </motion.div>
          ) : step === 'QUIZ' ? (
            <motion.div
              key="quiz"
              className="w-full"
            >
              <QuizScreen
                questions={questions}
                playerName={playerName}
                playerClass={playerClass}
                topicId={selectedTopic}
                onFinish={handleFinishGame}
                onExit={handleExitToMenu}
              />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              className="w-full"
            >
              <ResultScreen
                playerName={playerName}
                playerClass={playerClass}
                topicId={selectedTopic}
                score={score}
                answersHistory={answersHistory}
                questions={questions}
                onRestart={handleRestartGame}
                onExit={handleExitToMenu}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tiny subtle academic note watermark footer */}
      <div className="fixed bottom-3 right-4 opacity-30 text-[10px] text-gray-500 font-mono pointer-events-none hidden md:block">
        © 2026 Đấu Trường Hoá Học 10. Giáo dục khoa học tương tác.
      </div>
    </div>
  );
}
