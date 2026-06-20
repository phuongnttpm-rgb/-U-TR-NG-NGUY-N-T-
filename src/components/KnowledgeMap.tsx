/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, HelpCircle, Sparkles, X, Activity, Circle, ShieldAlert } from 'lucide-react';
import { soundEffects } from '../utils';

interface CardInfo {
  title: string;
  symbol: string;
  charge: string;
  mass: string;
  desc: string;
  location: string;
  color: string;
  colorBorder: string;
  shadowColor: string;
}

export default function KnowledgeMap({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'SHELL' | 'NUCLEUS' | 'PROTON' | 'NEUTRON'>('SHELL');

  const cards: Record<'SHELL' | 'NUCLEUS' | 'PROTON' | 'NEUTRON', CardInfo> = {
    SHELL: {
      title: "Lớp vỏ Electron",
      symbol: "e⁻",
      charge: "Âm (-1.602 × 10⁻¹⁹ C, quy ước: -1)",
      mass: "9.109 × 10⁻³¹ kg (≈ 0.00055 amu, cực kì bé)",
      location: "Xung quanh hạt nhân",
      desc: "Gồm các hạt electron chuyển động cực nhanh trong không gian xung quanh hạt nhân giống như đám mây điện tích. Quy định tính chất hóa học và liên kết của nguyên tố.",
      color: "bg-blue-500/20 text-blue-300",
      colorBorder: "border-blue-500/50",
      shadowColor: "shadow-blue-500/30"
    },
    NUCLEUS: {
      title: "Hạt nhân Nguyên tử",
      symbol: "Nucleus",
      charge: "Dương (quy ước: +Z, bằng số hạt proton)",
      mass: "Bằng tổng khối lượng p + n (chiếm >99.9% nguyên tử)",
      location: "Trung tâm nguyên tử",
      desc: "Nằm ở tâm nguyên tử, có kích thước cực kì nhỏ bé so với vỏ nguyên tử (nhỏ hơn 10.000 - 100.000 lần) nhưng cực kì đặc khít và nặng, định hình bản sắc của nguyên tố.",
      color: "bg-purple-500/20 text-purple-300",
      colorBorder: "border-purple-500/50",
      shadowColor: "shadow-purple-500/30"
    },
    PROTON: {
      title: "Hạt Proton",
      symbol: "p⁺",
      charge: "Dương (+1.602 × 10⁻¹⁹ C, quy ước: +1)",
      mass: "1.673 × 10⁻²⁷ kg (≈ 1 amu)",
      location: "Bên trong hạt nhân",
      desc: "Loại hạt mang điện tích dương nằm trong hạt nhân. Số hạt proton (Z) xác định vị trí của nguyên tố trong bảng tuần hoàn và được gọi là số hiệu nguyên tử.",
      color: "bg-red-500/20 text-red-300",
      colorBorder: "border-red-500/50",
      shadowColor: "shadow-red-500/30"
    },
    NEUTRON: {
      title: "Hạt Neutron",
      symbol: "n⁰",
      charge: "Không mang điện (0)",
      mass: "1.675 × 10⁻²⁷ kg (≈ 1 amu)",
      location: "Bên trong hạt nhân",
      desc: "Loại hạt trung hòa về điện nằm đan xen giữa các proton để giữ liên kết cơ học hạt nhân bền vững khỏi lực đẩy tĩnh điện. Số lượng n có thể khác nhau tạo nên các đồng vị.",
      color: "bg-emerald-500/20 text-emerald-300",
      colorBorder: "border-emerald-500/50",
      shadowColor: "shadow-emerald-500/30"
    }
  };

  const handleSelectTab = (tab: 'SHELL' | 'NUCLEUS' | 'PROTON' | 'NEUTRON') => {
    setActiveTab(tab);
    soundEffects.playTick();
  };

  const activeCard = cards[activeTab];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-container w-full max-w-5xl rounded-3xl p-6 md:p-8 relative z-10 mx-auto"
    >
      {/* Close button */}
      <button 
        onClick={() => {
          soundEffects.playTick();
          onClose();
        }}
        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-slate-800/80 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
        title="Đóng sổ tay"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <BookOpen className="w-8 h-8 text-orange-500" />
        <div>
          <h2 className="font-heading text-2xl md:text-3xl text-white font-bold leading-none">
            SỔ TAY HOÁ HỌC: CẤU TẠO NGUYÊN TỬ
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Nhấp vào từng bộ phận để khám phá chi tiết cấu tạo lý thuyết chuẩn
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left column: Visual atom model chart */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-slate-900/60 rounded-2xl p-6 border border-white/5 relative min-h-[280px]">
          <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase absolute top-4">
            Mô hình trực quan
          </h3>

          <div className="relative w-56 h-56 flex items-center justify-center mt-4">
            {/* Nucleus Area (Red/Green glowing sphere) */}
            <motion.div 
              onClick={() => handleSelectTab('NUCLEUS')}
              className={`absolute cursor-pointer flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 z-30 ${activeTab === 'NUCLEUS' ? 'bg-purple-600/30 scale-110 ring-4 ring-purple-400' : 'bg-slate-800/80 hover:bg-slate-700'}`}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative flex flex-wrap gap-0.5 justify-center items-center w-8 h-8">
                {/* Simulated nuclear protons + neutrons */}
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              </div>
            </motion.div>

            {/* Orbit rings */}
            <div 
              onClick={() => handleSelectTab('SHELL')}
              className={`absolute w-44 h-20 rounded-full border border-dashed cursor-pointer transition-all ${activeTab === 'SHELL' ? 'border-blue-400 ring-2 ring-blue-500/20 scale-105' : 'border-white/20 hover:border-white/40'}`}
              style={{ transform: 'rotate(45deg)' }}
            />
            <div 
              onClick={() => handleSelectTab('SHELL')}
              className={`absolute w-44 h-20 rounded-full border border-dashed cursor-pointer transition-all ${activeTab === 'SHELL' ? 'border-blue-400 ring-2 ring-blue-500/20 scale-105' : 'border-white/20 hover:border-white/40'}`}
              style={{ transform: 'rotate(-45deg)' }}
            />

            {/* Orbit electrons orbiting */}
            <motion.div 
              onClick={() => handleSelectTab('SHELL')}
              className="absolute w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6] cursor-pointer"
              animate={{ 
                x: [-70, 70, -70],
                y: [-25, 25, -25],
                zIndex: [10, 40, 10]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div 
              onClick={() => handleSelectTab('SHELL')}
              className="absolute w-3 h-3 rounded-full bg-blue-300 shadow-[0_0_8px_#93c5fd] cursor-pointer"
              animate={{ 
                x: [70, -70, 70],
                y: [-25, 25, -25],
                zIndex: [40, 10, 40]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Indicator labels */}
            <span className="absolute bottom-6 font-mono text-[10px] text-gray-500">Nhấp vào sơ đồ để chọn nhanh</span>
          </div>

          <div className="flex gap-2 justify-center mt-3 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-red-300">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" /> Proton (p)
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Neutron (n)
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Electron (e)
            </span>
          </div>
        </div>

        {/* Right column: Interactive Tabs and Details panel */}
        <div className="md:col-span-7 flex flex-col h-full justify-between">
          {/* Quick tab controls */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
            {(['SHELL', 'NUCLEUS', 'PROTON', 'NEUTRON'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => handleSelectTab(tab)}
                className={`text-xs md:text-[13px] font-semibold py-2 px-1 rounded-xl transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-orange-500 text-white shadow-[0_4px_12px_rgba(249,115,22,0.3)]'
                    : 'bg-slate-800 text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                {tab === 'SHELL' ? 'Vỏ Electron' : tab === 'NUCLEUS' ? 'Hạt nhân' : tab === 'PROTON' ? 'Proton (p)' : 'Neutron (n)'}
              </button>
            ))}
          </div>

          {/* Details Content Card with Motion */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className={`p-5 md:p-6 rounded-2xl glass-card border ${activeCard.colorBorder} ${activeCard.shadowColor} shadow-lg`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading text-xl md:text-2xl text-white font-bold flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-lg text-sm font-mono font-black ${activeCard.color}`}>
                    {activeCard.symbol}
                  </span>
                  {activeCard.title}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1 font-mono">
                  <Activity className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                  Z-Theory
                </span>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-4">
                {activeCard.desc}
              </p>

              {/* Data specifications list */}
              <div className="space-y-2 border-t border-white/5 pt-3 text-[13px] md:text-sm">
                <div className="grid grid-cols-3">
                  <span className="text-gray-400">Vị trí:</span>
                  <span className="col-span-2 text-white font-semibold">{activeCard.location}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-gray-400">Điện tích:</span>
                  <span className="col-span-2 text-white font-semibold font-mono">{activeCard.charge}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="text-gray-400">Khối lượng:</span>
                  <span className="col-span-2 text-orange-400 font-semibold font-mono">{activeCard.mass}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between bg-indigo-500/10 rounded-xl p-3 border border-indigo-500/20 text-xs">
            <span className="inline-flex items-center gap-1 text-indigo-300">
              <Sparkles className="w-4 h-4 text-orange-500" />
              Bạn đã sẵn sàng thách thức?
            </span>
            <button 
              onClick={() => {
                soundEffects.playTick();
                onClose();
              }}
              className="text-orange-400 font-bold hover:underline cursor-pointer"
            >
              Quay lại Bắt đầu →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
