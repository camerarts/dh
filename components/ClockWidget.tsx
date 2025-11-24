
import React, { useEffect, useState } from 'react';

const ClockWidget: React.FC<{ theme?: 'light' | 'dark' | 'cyberpunk' }> = ({ theme = 'light' }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDeg = (seconds / 60) * 360;
  const minuteDeg = ((minutes + seconds / 60) / 60) * 360;
  const hourDeg = ((hours % 12 + minutes / 60) / 12) * 360;

  // Theme configurations
  const isCyber = theme === 'cyberpunk';
  const isDark = theme === 'dark';

  // Colors
  // Dark Mode now uses 'bg-[#1e293b]' (slate-800) to match other widgets perfectly.
  const containerBg = isCyber ? 'bg-black' : isDark ? 'bg-[#1e293b]' : 'bg-white';
  
  // Clock Face
  const faceColor = isCyber ? 'bg-black' : isDark ? 'bg-[#1e293b]' : 'bg-white';
  
  // Borders
  const borderColor = isCyber 
    ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]' 
    : isDark 
      ? 'border-slate-600 shadow-lg' 
      : 'border-slate-100';
      
  // Numbers
  const numberColor = isCyber ? 'text-cyan-400' : isDark ? 'text-slate-300' : 'text-slate-800';
  
  // Ticks
  const tickColor = isCyber ? '#22d3ee' : isDark ? '#94a3b8' : '#1e293b';

  return (
    <div className={`w-full h-full ${containerBg} rounded-xl md:rounded-2xl p-1 md:p-4 shadow-sm flex items-center justify-center relative overflow-hidden transition-colors duration-300`}>
      <div className={`relative w-16 h-16 md:w-28 md:h-28 rounded-full border-2 md:border-4 ${borderColor} ${faceColor} shadow-inner flex items-center justify-center transform scale-90 md:scale-100 transition-colors duration-300`}>
        
        {/* SVG Dial for precision ticks */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          {/* Minute Ticks */}
          {Array.from({ length: 60 }).map((_, i) => {
            const isHour = i % 5 === 0;
            const length = isHour ? 8 : 4;
            const width = isHour ? 1.5 : 0.5;
            const opacity = isHour ? 1 : 0.5;
            return (
              <line
                key={i}
                x1="50"
                y1={10} // Start slightly inside
                x2="50"
                y2={10 + length}
                stroke={tickColor}
                strokeWidth={width}
                strokeOpacity={opacity}
                transform={`rotate(${i * 6} 50 50)`}
              />
            );
          })}
        </svg>

        {/* Numbers (Hidden on very small mobile screens to avoid clutter) */}
        {[12, 3, 6, 9].map((num) => {
          const rotation = (num / 12) * 360;
          return (
            <span
              key={num}
              className={`absolute text-[10px] md:text-[11px] font-bold ${numberColor} font-serif tracking-widest`}
              style={{
                transform: `rotate(${rotation}deg) translate(0, -22px) rotate(-${rotation}deg) md:translate(0, -28px)`,
              }}
            >
              {num}
            </span>
          );
        })}

        {/* Center Dot */}
        <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full z-20 ${isCyber ? 'bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.8)]' : 'bg-red-500'}`}></div>

        {/* Hour Hand */}
        <div
          className={`absolute w-1 h-5 md:h-7 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2 z-10 shadow-sm ${isCyber ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]' : isDark ? 'bg-white shadow-[0_0_2px_rgba(0,0,0,0.5)]' : 'bg-slate-800'}`}
          style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
        ></div>

        {/* Minute Hand */}
        <div
          className={`absolute w-0.5 h-8 md:h-10 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2 z-10 shadow-sm ${isCyber ? 'bg-fuchsia-400' : isDark ? 'bg-slate-300' : 'bg-slate-400'}`}
          style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
        ></div>

        {/* Second Hand */}
        <div
          className={`absolute w-[1px] h-9 md:h-11 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2 z-10 ${isCyber ? 'bg-yellow-400' : 'bg-red-500'}`}
          style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
        ></div>
        
        {/* Center cover for hands */}
         <div className={`absolute w-1 h-1 rounded-full z-30 ${isCyber ? 'bg-black' : isDark ? 'bg-slate-200' : 'bg-white'}`}></div>
      </div>
    </div>
  );
};

export default ClockWidget;
