/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen, GraduationCap, Trophy, User, School, Sparkles } from 'lucide-react';
import { soundEffects } from '../utils';

interface StartScreenProps {
  onStart: (name: string, className: string, topic: string) => void;
  onOpenTheory: () => void;
}

interface HighScore {
  name: string;
  className: string;
  topicName: string;
  score: number;
  maxScore: number;
  percentage: number;
  date: string;
}

export default function StartScreen({ onStart, onOpenTheory }: StartScreenProps) {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [topic, setTopic] = useState('1');
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  useEffect(() => {
    // Load high scores from localStorage
    const saved = localStorage.getItem('chemistry_highscores');
    if (saved) {
      try {
        setHighScores(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    
    // Play power up sound effect on startup
    soundEffects.playPowerUp();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !className.trim()) return;
    
    soundEffects.playCorrect();
    onStart(name.trim(), className.trim(), topic);
  };

  const getTopicLabel = (id: string) => {
    if (id === '1') return "Thành phần nguyên tử";
    if (id === '2') return "Đồng vị & Số khối";
    if (id === '3') return "Cấu hình Lớp vỏ Electron";
    if (id === '4') return "Ôn tập tổng kết Chương 1";
    return "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="glass-container w-full max-w-4xl rounded-3xl p-6 md:p-10 relative z-10 mx-auto"
    >
      {/* Decorative Top Accent */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-orange-500 via-indigo-500 to-pink-500 rounded-t-3xl" />

      {/* Main Branding Header */}
      <div className="text-center mb-8 relative">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-violet-500/10 text-violet-300 border border-violet-500/15 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-spin" style={{ animationDuration: '6s' }} />
          Học liệu Thông minh Lớp 10
        </span>
        
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight uppercase tracking-tight">
          Đấu Trường Hóa Học <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-200 select-none">Về Nguyên Tử</span>
        </h1>
        
        <p className="text-teal-300 font-heading font-extrabold text-sm md:text-lg mt-2 uppercase tracking-wide">
          Sản phẩm thuộc bản quyền của cô Ngọc Phượng
        </p>

        <p className="text-gray-400 text-xs md:text-sm mt-2 max-w-lg mx-auto">
          Trò chơi học tập tương tác nâng cao kiến thức cấu tạo chất hữu ích cho các kỳ thi
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Form Controls */}
        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-6">
          <div className="space-y-4">
            {/* Name Input */}
            <div>
              <label htmlFor="student-name" className="block font-heading text-base font-bold text-gray-200 mb-1.5 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-400" />
                Họ và Tên học sinh:
              </label>
              <div className="relative">
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-base md:text-lg bg-slate-900/85 border-2 border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-500 p-3.5 pl-4 rounded-xl focus:outline-none transition-all font-sans font-medium"
                  placeholder="Nhập tên đầy đủ của bạn..."
                  required
                />
              </div>
            </div>

            {/* Class Input */}
            <div>
              <label htmlFor="student-class" className="block font-heading text-base font-bold text-gray-200 mb-1.5 flex items-center gap-2">
                <School className="w-5 h-5 text-indigo-400" />
                Lớp học:
              </label>
              <input
                id="student-class"
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full text-base md:text-lg bg-slate-900/85 border-2 border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-500 p-3.5 pl-4 rounded-xl focus:outline-none transition-all font-sans font-medium"
                placeholder="Ví dụ: 10A1, 10 Lý..."
                required
              />
            </div>

            {/* Topic dropdown */}
            <div>
              <label htmlFor="topic-select" className="block font-heading text-base font-bold text-gray-200 mb-1.5 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
                Chọn Chuyên Đề:
              </label>
              <select
                id="topic-select"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full text-base md:text-lg bg-slate-900/85 border-2 border-slate-700 hover:border-indigo-500 focus:border-indigo-500 text-white p-3.5 px-4 rounded-xl focus:outline-none transition-all font-sans font-medium appearance-none cursor-pointer"
              >
                <option value="1">Chương 1 - Bài 1: Thành phần của nguyên tử (10 câu)</option>
                <option value="2">Chương 1 - Bài 2: Lí thuyết Đồng vị & Số khối (10 câu)</option>
                <option value="3">Chương 1 - Bài 3: Cấu trúc Lớp vỏ Electron (10 câu)</option>
                <option value="4">Chương 1 - Bài 4: Ôn tập tổng kết Chương 1 (15 câu)</option>
              </select>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            {/* Start Button */}
            <button
              type="submit"
              disabled={!name.trim() || !className.trim()}
              className={`btn-3d-orange flex-1 font-heading text-xl font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer ${
                (!name.trim() || !className.trim()) && 'opacity-50 cursor-not-allowed bg-orange-400/50'
              }`}
            >
              <Play className="w-5 h-5 fill-current" />
              BẮT ĐẦU ĐẤU TRƯỜNG
            </button>

            {/* Theory Handbook Button */}
            <button
              type="button"
              onClick={() => {
                soundEffects.playTick();
                onOpenTheory();
              }}
              className="btn-3d-secondary px-6 py-4 rounded-2xl font-heading text-base font-bold flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 border border-indigo-500 text-white transition-all cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              SỔ TAY LÝ THUYẾT
            </button>
          </div>
        </form>

        {/* Right Side: Scoreboard & Instructions */}
        <div className="md:col-span-5 space-y-6">
          {/* Instructions Box */}
          <div className="bg-slate-900/50 rounded-2xl p-4 md:p-5 border border-white/5 space-y-3">
            <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2 text-orange-400">
              <Trophy className="w-5 h-5" />
              Thể Lệ Thi Đấu
            </h3>
            <ul className="text-gray-300 text-xs md:text-sm space-y-2 list-disc pl-4 font-medium leading-relaxed">
              <li>Mỗi chuyên đề bao gồm các câu hỏi từ cơ bản đến nâng cao.</li>
              <li>Bạn phải nhấn nút <span className="text-orange-400 font-bold">Bắt đầu trả lời</span> trước khi chọn đáp án.</li>
              <li>Thời gian trả lời tối đa của mỗi câu hỏi là <span className="text-orange-400 font-bold font-mono">10 giây</span>.</li>
              <li>Mỗi câu trả lời đúng được cộng điểm, trả lời sai hoặc hết giờ không có điểm.</li>
            </ul>
          </div>

          {/* High Score Panel */}
          <div className="bg-slate-900/40 rounded-2xl p-4 md:p-5 border border-white/5">
            <h3 className="font-heading text-base font-bold text-white flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
              Bảng Vàng Danh Dự
            </h3>
            {highScores.length === 0 ? (
              <p className="text-gray-500 text-xs text-center py-4">Chưa có thành tích nào được ghi nhận.</p>
            ) : (
              <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                {highScores.slice(0, 3).map((scoreItem, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs bg-slate-800/60 p-2.5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-heading font-black text-yellow-500 text-sm">#{idx + 1}</span>
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate text-ellipsis">{scoreItem.name}</p>
                        <p className="text-[10px] text-gray-400">{scoreItem.className} - {getTopicLabel(scoreItem.topicName)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-green-400">{scoreItem.score} điểm</p>
                      <p className="text-[9px] text-gray-500 font-medium">{scoreItem.percentage}% chính xác</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
