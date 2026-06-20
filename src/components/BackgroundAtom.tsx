/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export default function BackgroundAtom() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft gradient spotlights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pink-600/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Orbiting structure centered overlay */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 hidden md:block">
        {/* Nucleus */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-orange-500 blur-[2px] shadow-[0_0_15px_#f97316] z-10" />
        
        {/* Orbit 1 */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-28 border border-white/10 rounded-full"
          style={{ rotate: '30deg' }}
          animate={{ rotate: ['30deg', '390deg'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
        </motion.div>

        {/* Orbit 2 */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-28 border border-white/10 rounded-full"
          style={{ rotate: '-30deg' }}
          animate={{ rotate: ['-30deg', '-390deg'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
        </motion.div>

        {/* Orbit 3 */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-96 border border-white/10 rounded-full"
          style={{ rotate: '75deg' }}
          animate={{ rotate: ['75deg', '435deg'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </motion.div>
      </div>

      {/* Scattered particles */}
      <div className="absolute top-20 left-[15%] w-1.5 h-1.5 bg-indigo-400 rounded-full opacity-60 animate-bounce" style={{ animationDuration: '4s' }} />
      <div className="absolute top-40 right-[20%] w-1 h-1 bg-pink-400 rounded-full opacity-40 animate-bounce" style={{ animationDuration: '6s', animationDelay: '1s' }} />
      <div className="absolute bottom-32 left-[25%] w-2 h-2 bg-emerald-400 rounded-full opacity-30 animate-pulse" />
      <div className="absolute bottom-20 right-[15%] w-1.5 h-1.5 bg-orange-400 rounded-full opacity-50 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }} />
    </div>
  );
}
