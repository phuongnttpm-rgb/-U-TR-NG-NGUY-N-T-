/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  History, Clock, Volume2, VolumeX, Lightbulb, 
  ChevronRight, CircleCheck, CircleAlert, Sparkles, Home 
} from 'lucide-react';
import { Question } from '../types';
import { soundEffects, formatChemicalText } from '../utils';

interface QuizScreenProps {
  questions: Question[];
  playerName: string;
  playerClass: string;
  topicId: string;
  onFinish: (score: number, answersHistory: any[]) => void;
  onExit: () => void;
}

export default function QuizScreen({ 
  questions, playerName, playerClass, topicId, onFinish, onExit 
}: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnsweringMode, setIsAnsweringMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(50);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  
  // Track complete list of responses for final review
  const answersHistoryRef = useRef<any[]>([]);
  const scoreRef = useRef(0);
  const intervalRef = useRef<any>(null);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    // Reset state for a new question
    setIsAnsweringMode(false);
    setTimeLeft(50);
    setSelectedAnswer(null);
    setIsTimedOut(false);
    setShowHint(false);
    
    // Clear any leftover timers
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    return () => clearInterval(intervalRef.current);
  }, [currentIndex]);

  const startCountdown = () => {
    setIsAnsweringMode(true);
    setTimeLeft(50);
    if (soundEnabled) {
      soundEffects.playTick();
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          handleTimeoutState();
          return 0;
        }
        
        // Play click sound under ticking pressure
        if (soundEnabled && prev <= 4) {
          soundEffects.playTick();
        }
        
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimeoutState = () => {
    setIsTimedOut(true);
    if (soundEnabled) {
      soundEffects.playWrong();
    }
    
    // Append timeout to history
    answersHistoryRef.current.push({
      questionIndex: currentIndex,
      selectedAnswer: -1,
      isCorrect: false,
      timeLeft: 0
    });
  };

  const selectOptionHandler = (idx: number) => {
    if (selectedAnswer !== null || isTimedOut) return;
    
    clearInterval(intervalRef.current);
    setSelectedAnswer(idx);
    
    const isCorrect = idx === currentQuestion.correctAnswer;
    if (isCorrect) {
      scoreRef.current += 2; // +2 units per prompt
      if (soundEnabled) {
        soundEffects.playCorrect();
      }
    } else {
      if (soundEnabled) {
        soundEffects.playWrong();
      }
    }

    answersHistoryRef.current.push({
      questionIndex: currentIndex,
      selectedAnswer: idx,
      isCorrect,
      timeLeft
    });
  };

  const clickNextHandler = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinish(scoreRef.current, answersHistoryRef.current);
    }
  };

  // UI styling depending on state
  const getProgressPercent = () => {
    return (timeLeft / 50) * 100;
  };

  const getOptionClass = (idx: number) => {
    // Before choice selected
    if (selectedAnswer === null && !isTimedOut) {
      return 'btn-3d-option';
    }

    const { correctAnswer } = currentQuestion;

    if (idx === correctAnswer) {
      return 'btn-3d-correct';
    }

    if (selectedAnswer === idx) {
      return 'btn-3d-wrong';
    }

    return 'opacity-40 cursor-not-allowed';
  };

  const getTopicLabel = () => {
    if (topicId === '1') return "Thành phần nguyên tử";
    if (topicId === '2') return "Đồng vị & Số khối";
    return "Cấu hình Lớp vỏ Electron";
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-[1440px] lg:max-w-[96%] mx-auto flex flex-col min-h-[92vh] justify-between py-3 px-4 md:px-8 relative z-10"
    >
      {/* Top Floating Dashboard */}
      <div className="glass-container rounded-2xl p-4 flex justify-between items-center flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-indigo-300 text-xs md:text-sm font-bold flex items-center gap-1.5 font-heading">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            {playerName} - Lớp {playerClass}
          </span>
          <span className="hidden sm:inline-block text-gray-500 text-xs font-semibold">|</span>
          <span className="bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl text-amber-300 text-xs md:text-sm font-bold font-heading">
            {getTopicLabel()}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Back to Home Button */}
          <button 
            onClick={() => {
              soundEffects.playTick();
              setShowExitConfirm(true);
            }} 
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-heading text-xs md:text-sm font-black flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer border border-red-400/20"
            title="Quay về trang chủ"
          >
            <Home className="w-4 h-4" />
            <span>Trang chủ</span>
          </button>

          {/* Sounds Toggle */}
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)} 
            className="p-2 rounded-xl bg-slate-800/80 border border-white/5 hover:bg-slate-700 hover:text-white transition-all text-gray-400 cursor-pointer"
            title={soundEnabled ? "Mở âm thanh" : "Tắt âm thanh"}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-indigo-400" /> : <VolumeX className="w-5 h-5" />}
          </button>
          
          <span className="bg-slate-800/80 border border-white/5 px-3 py-1.5 rounded-xl text-xs md:text-sm font-bold text-gray-300 font-heading">
            Câu Hỏi: <span className="text-orange-400 font-mono font-black">{currentIndex + 1}</span>/{questions.length}
          </span>
          
          <span className="bg-green-500/10 border border-green-500/20 px-4 py-1.5 rounded-xl text-sm md:text-base font-bold text-green-400 font-heading tracking-wide">
            Điểm: <span className="font-mono text-lg font-black">{scoreRef.current}</span>
          </span>
        </div>
      </div>

      {/* Main Question Display Box */}
      <div className="flex-grow flex flex-col justify-center my-3">
        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -10 }}
          className="glass-card rounded-3xl p-5 md:p-8 border border-white/5 relative min-h-[170px] flex flex-col justify-center"
        >
          {/* Scientific Atom Icon overlay watermark */}
          <div className="absolute right-6 top-6 opacity-5 hidden lg:block">
            <svg className="w-24 h-24 text-white" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path strokeWidth="1" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <ellipse strokeWidth="1" cx="12" cy="12" rx="4" ry="10" transform="rotate(45 12 12)"/>
              <ellipse strokeWidth="1" cx="12" cy="12" rx="4" ry="10" transform="rotate(-45 12 12)"/>
            </svg>
          </div>

          <h2 className="font-content text-2xl md:text-4xl lg:text-5xl font-bold text-center text-slate-150 leading-relaxed md:leading-loose px-2 md:px-6">
            {formatChemicalText(currentQuestion.question)}
          </h2>
          
          {/* Hint Overlay if clicked */}
          <AnimatePresence>
            {showHint && currentQuestion.hint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs md:text-sm p-3.5 rounded-xl mt-4 flex items-start gap-2 max-w-2xl mx-auto"
              >
                <Lightbulb className="w-5 h-5 shrink-0 text-amber-400" />
                <p className="font-medium">
                  <strong className="font-bold">Gợi ý ôn tập:</strong> {currentQuestion.hint}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Progress Timer bar */}
      <div className="w-full bg-slate-900 border border-white/5 rounded-full h-6 mb-4 relative overflow-hidden flex items-center justify-center">
        <motion.div 
          className={`absolute left-0 top-0 h-full rounded-full transition-all duration-100 ${
            timeLeft <= 3 ? 'bg-gradient-to-r from-red-600 to-pink-500' : 'bg-gradient-to-r from-orange-500 to-amber-400'
          }`}
          style={{ width: `${getProgressPercent()}%`, transition: isAnsweringMode ? 'width 1s linear' : 'none' }}
        />
        
        <span className="relative z-10 font-mono text-xs font-extrabold text-white flex items-center gap-1.5 drop-shadow-md">
          <Clock className={`w-3.5 h-3.5 ${timeLeft <= 3 ? 'animate-bounce text-red-300' : 'text-orange-200'}`} />
          {timeLeft > 0 ? `${timeLeft} giây còn lại` : "HẾT GIỜ TRẢ LỜI!"}
        </span>
      </div>

      {/* Interaction Stage Area */}
      <div className="min-h-[140px]">
        {!isAnsweringMode ? (
          /* "Bắt đầu trả lời" Big Trigger Gate */
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center py-4"
          >
            <button
              onClick={startCountdown}
              className="btn-3d-orange w-full md:max-w-2xl py-6 px-10 rounded-2xl font-heading text-4xl md:text-5xl lg:text-[2.8rem] font-extrabold flex items-center justify-center gap-3 cursor-pointer outline-none uppercase shadow-2xl"
            >
              <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
              SẴN SÀNG TRẢ LỜI
            </button>
            
            <button
              onClick={() => {
                soundEffects.playTick();
                setShowHint(!showHint);
              }}
              className="mt-3 text-xs md:text-sm text-gray-400 hover:text-white flex items-center gap-1.5 py-1 px-3 rounded-full hover:bg-slate-800 transition cursor-pointer"
            >
              <Lightbulb className="w-4 h-4 text-orange-400" />
              Bạn cần hỗ trợ? {showHint ? "Ẩn gợi ý" : "Hiện gợi ý của giáo viên"}
            </button>
          </motion.div>
        ) : (
          /* Response Choices panel */
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => selectOptionHandler(optIdx)}
                  className={`btn-3d-option btn-3d rounded-2xl py-6 px-8 font-content text-left text-xl sm:text-2xl md:text-3.2xl lg:text-4.2xl xl:text-[2.5rem] font-bold flex items-center min-h-[76px] cursor-pointer cursor-allowed leading-snug ${getOptionClass(optIdx)}`}
                  disabled={selectedAnswer !== null || isTimedOut}
                >
                  <span>{formatChemicalText(opt)}</span>
                </button>
              ))}
            </div>

            {/* Post-answering educational feedback pane with math explanations */}
            <AnimatePresence>
              {(selectedAnswer !== null || isTimedOut) && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <div className={`p-3 md:p-4 rounded-xl border ${
                    selectedAnswer === currentQuestion.correctAnswer 
                      ? 'bg-green-500/10 border-green-500/20 text-green-300' 
                      : 'bg-red-500/10 border-red-500/20 text-red-300'
                  }`}>
                    <div className="flex items-start gap-2.5">
                      {selectedAnswer === currentQuestion.correctAnswer ? (
                        <CircleCheck className="w-6 h-6 shrink-0 text-green-400 mt-0.5" />
                      ) : (
                        <CircleAlert className="w-6 h-6 shrink-0 text-red-400 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-heading font-black text-sm uppercase tracking-wider">
                          {selectedAnswer === currentQuestion.correctAnswer ? "ĐÁP ÁN CHÍNH XÁC!" : isTimedOut ? "ĐÃ HẾT GIỜ!" : "ĐÁP ÁN CHƯA ĐÚNG!"}
                        </h4>
                        <p className="text-gray-200 text-sm sm:text-base md:text-lg lg:text-xl mt-1 leading-relaxed font-content font-medium">
                          <strong className="text-white font-sans font-black">Giải thích khoa học:</strong> {formatChemicalText(currentQuestion.explanation || '')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={clickNextHandler}
                    className="btn-3d-secondary w-full py-4 px-6 rounded-2xl font-heading text-lg md:text-2xl font-black flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white transition-all cursor-pointer shadow-lg uppercase"
                  >
                    {currentIndex + 1 < questions.length ? "CÂU TIẾP THEO" : "XEM KẾT QUẢ CUỐI CÙNG"}
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Footer exits */}
      <div className="mt-8 text-center">
        <button 
          onClick={() => {
            soundEffects.playTick();
            setShowExitConfirm(true);
          }}
          className="text-xs text-gray-500 hover:text-gray-300 hover:underline transition cursor-pointer"
        >
          Nhấn để chấm dứt thi đấu quay lại Trang chủ
        </button>
      </div>

      {/* Custom Confirmation Modal */}
      <AnimatePresence>
        {showExitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExitConfirm(false)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
            />
            
            {/* Modal Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl z-10 text-center"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                <Home className="w-8 h-8 text-rose-500" />
              </div>
              
              <h3 className="text-xl md:text-2xl font-black text-white font-heading uppercase mb-3 text-rose-500">
                XÁC NHẬN THOÁT?
              </h3>
              
              <p className="text-gray-200 text-sm md:text-base mb-6 font-content leading-relaxed">
                Bạn có chắc chắn muốn rời trận và quay lại trang chủ không? Điểm số và tiến trình của lượt chơi này sẽ không được lưu lại.
              </p>
              
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    soundEffects.playCorrect();
                    setShowExitConfirm(false);
                    onExit();
                  }}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-heading font-black text-sm md:text-base uppercase tracking-wider cursor-pointer active:scale-95 transition-all shadow-lg"
                >
                  XÁC NHẬN THOÁT
                </button>
                <button
                  onClick={() => {
                    soundEffects.playTick();
                    setShowExitConfirm(false);
                  }}
                  className="w-full py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-gray-300 font-heading font-bold text-xs md:text-sm uppercase tracking-wider cursor-pointer transition-all border border-white/5"
                >
                  TIẾP TỤC THI ĐẤU
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
