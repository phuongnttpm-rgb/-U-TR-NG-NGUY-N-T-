/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, Award, RefreshCw, LogOut, CheckCircle2, 
  XCircle, Clock, BookOpen, ChevronDown, ChevronUp, AlertCircle 
} from 'lucide-react';
import { Question } from '../types';
import { soundEffects, formatChemicalText } from '../utils';

interface ResultScreenProps {
  playerName: string;
  playerClass: string;
  topicId: string;
  score: number;
  answersHistory: {
    questionIndex: number;
    selectedAnswer: number;
    isCorrect: boolean;
    timeLeft: number;
  }[];
  questions: Question[];
  onRestart: () => void;
  onExit: () => void;
}

export default function ResultScreen({
  playerName, playerClass, topicId, score, answersHistory, questions, onRestart, onExit
}: ResultScreenProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const maxPoints = questions.length * 2;
  const percentage = Math.round((score / maxPoints) * 100);

  useEffect(() => {
    // Record current result in high scores list
    const saved = localStorage.getItem('chemistry_highscores');
    let list = [];
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }

    const currentResult = {
      name: playerName,
      className: playerClass,
      topicName: topicId,
      score: score,
      maxScore: maxPoints,
      percentage: percentage,
      date: new Date().toLocaleDateString('vi-VN')
    };

    // Filter and append
    list.push(currentResult);
    // Sort descending by percentage, then by score
    list.sort((a: any, b: any) => b.percentage - a.percentage);
    // Keep top 10 results
    localStorage.setItem('chemistry_highscores', JSON.stringify(list.slice(0, 10)));
  }, [playerName, playerClass, topicId, score, percentage, maxPoints]);

  const getTopicLabel = (id: string) => {
    if (id === '1') return "Thành phần nguyên tử";
    if (id === '2') return "Đồng vị & Số khối";
    if (id === '3') return "Cấu hình Lớp vỏ Electron";
    if (id === '4') return "Ôn tập tổng kết Chương 1";
    return "";
  };

  const getFeedbackDetails = () => {
    if (percentage === 100) {
      return {
        title: "🏆 THIÊN TÀI HOÁ HỌC!",
        desc: "Tuyệt hảo! Bạn đã xuất sắc trả lời đúng tất cả các câu hỏi mà không hề phạm một sai sót nhỏ nào. Bạn hoàn toàn bền vững như khí hiếm!",
        colorClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        badge: "Xuất Sắc"
      };
    } else if (percentage >= 80) {
      return {
        title: "🌟 XUẤT SẮC!",
        desc: "Thành tích tuyệt vời! Bạn đã nắm giữ kiến thức chương cấu tạo nguyên tử rất vững vàng. Sẵn sàng bứt phá cho các kỳ kiểm tra chính thức!",
        colorClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
        badge: "Khá Giỏi"
      };
    } else if (percentage >= 50) {
      return {
        title: "👍 KHÁ LẮM!",
        desc: "Khá ổn! Hãy đọc lại sổ tay lý thuyết một lần nữa và tiếp tục chơi lại để cải thiện điểm số và độ chính xác của bạn nhé.",
        colorClass: "text-orange-400 bg-orange-500/10 border-orange-500/20",
        badge: "Đạt"
      };
    } else {
      return {
        title: "💪 ĐỪNG NẢN CHÍ!",
        desc: "Cần cố gắng thêm! Hãy mở bảng Sổ Tay Lí Thuyết để xem kĩ lại các hạt cơ bản và đồng vị trước khi bước vào đợt ôn thi kế tiếp nhé.",
        colorClass: "text-red-400 bg-red-500/10 border-red-500/20",
        badge: "Cần Cải Thiện"
      };
    }
  };

  const feedback = getFeedbackDetails();

  const toggleExpand = (idx: number) => {
    soundEffects.playTick();
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-container w-full max-w-4xl rounded-3xl p-6 md:p-10 relative z-10 mx-auto"
    >
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-500 via-indigo-600 to-amber-500 rounded-t-3xl" />

      {/* Title */}
      <div className="text-center mb-8">
        <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce mb-3 filter drop-shadow-[0_0_10px_#facc15]" />
        <h1 className="font-heading text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none">
          KẾT QUẢ ĐẤU TRƯỜNG
        </h1>
        <p className="text-gray-400 text-sm mt-1">Hoàn thành bài ôn tập kiểm tra chất lượng khoa học</p>
      </div>

      {/* Feedback Badge banner */}
      <div className={`p-5 rounded-2xl border text-center mb-8 ${feedback.colorClass}`}>
        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider bg-white/10 uppercase mb-2">
          Hạng: {feedback.badge}
        </span>
        <h2 className="font-heading text-2xl md:text-3xl font-black leading-tight">
          {feedback.title}
        </h2>
        <p className="text-gray-300 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
          {feedback.desc}
        </p>
      </div>

      {/* Main Stats metrics board */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/60 rounded-2xl p-6 border border-white/5 mb-8">
        <div className="space-y-4">
          <h3 className="font-heading text-base font-bold text-gray-400 border-b border-white/5 pb-2 uppercase tracking-wide">
            Học Sinh Thi Đấu
          </h3>
          <div className="space-y-2 mt-1.5 text-sm md:text-base">
            <p className="text-gray-400 font-medium">Học sinh: <span className="text-white font-bold">{playerName}</span></p>
            <p className="text-gray-400 font-medium">Lớp học: <span className="text-white font-bold">{playerClass}</span></p>
            <p className="text-gray-400 font-medium">Nội dung ôn luyện: <span className="text-orange-400 font-bold">{getTopicLabel(topicId)}</span></p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-around gap-4 md:border-l border-white/5 md:pl-6 pt-4 md:pt-0">
          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Tổng Điểm Thi</p>
            <p className="text-5xl md:text-6xl font-heading font-black text-green-400 font-mono mt-1">
              {score}<span className="text-xl text-gray-400 font-sans font-medium">/{maxPoints}</span>
            </p>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Độ Chính Xác</p>
            <p className="text-5xl md:text-6xl font-heading font-black text-blue-400 font-mono mt-1">
              {percentage}%
            </p>
          </div>
        </div>
      </div>

      {/* Question review detail log */}
      <div className="space-y-3 mb-8">
        <h3 className="font-heading text-base font-bold text-gray-400 flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          Xem Lại Nhật Ký Câu Hỏi & Sửa Sai
        </h3>

        <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
          {answersHistory.map((item, idx) => {
            const questionData = questions[item.questionIndex];
            const isCorrect = item.isCorrect;
            const isExp = expandedIndex === idx;

            return (
              <div 
                key={idx}
                className={`rounded-xl border transition-all ${
                  isCorrect 
                    ? 'bg-green-500/5 hover:bg-green-500/10 border-green-500/10' 
                    : 'bg-red-500/5 hover:bg-red-500/10 border-red-500/10'
                }`}
              >
                {/* Accordion header brief summary */}
                <div 
                  onClick={() => toggleExpand(idx)}
                  className="p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    )}
                    <p className="text-xs md:text-sm font-semibold text-gray-200 truncate pr-4 leading-relaxed font-content">
                      Câu {idx + 1}: {formatChemicalText(questionData.question)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono text-gray-500 flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {item.timeLeft !== undefined ? `${item.timeLeft}s` : '0s'}
                    </span>
                    {isExp ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                  </div>
                </div>

                {/* Accordion body full detail explanation */}
                {isExp && (
                  <div className="p-4 border-t border-white/5 space-y-3 bg-slate-950/40 text-xs md:text-sm leading-relaxed rounded-b-xl">
                    <p className="font-semibold text-white font-content">
                      Câu hỏi đầy đủ: <span className="text-gray-300 font-medium">{formatChemicalText(questionData.question)}</span>
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-[13px] border-b border-white/5 pb-2.5">
                      {questionData.options.map((opt, optIdx) => {
                        const isChosen = item.selectedAnswer === optIdx;
                        const isCorrectOpt = optIdx === questionData.correctAnswer;
                        
                        return (
                          <div 
                            key={optIdx} 
                            className={`p-2 rounded-lg ${
                              isCorrectOpt 
                                ? 'bg-green-500/20 text-green-200 border border-green-500/30' 
                                : isChosen 
                                  ? 'bg-red-500/20 text-red-200 border border-red-500/30' 
                                  : 'bg-slate-800 text-gray-400'
                            }`}
                          >
                            {formatChemicalText(opt)} {isChosen && <strong className="text-[10px] uppercase font-bold">(Bạn chọn)</strong>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="text-xs md:text-sm leading-relaxed text-gray-300 bg-indigo-950/20 p-3 rounded-lg border border-indigo-500/10 flex items-start gap-2 font-content">
                      <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <p>
                        <strong className="text-indigo-300 font-sans font-bold block mb-0.5 uppercase text-[10px] tracking-wide">Giải Thích Của Giáo Viên:</strong>
                        {formatChemicalText(questionData.explanation || "Chưa có lời giải chi tiết cho câu hỏi này.")}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => {
            soundEffects.playCorrect();
            onRestart();
          }}
          className="btn-3d-orange flex-1 font-heading text-lg font-bold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer uppercase"
        >
          <RefreshCw className="w-4 h-4" />
          ÔN LUYỆN LẠI ĐỀ NÀY
        </button>

        <button
          onClick={() => {
            soundEffects.playTick();
            onExit();
          }}
          className="btn-3d-gray flex-1 font-heading text-lg font-bold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer uppercase"
        >
          <LogOut className="w-4 h-4" />
          CHỌN CHUYÊN ĐỀ KHÁC
        </button>
      </div>
    </motion.div>
  );
}
