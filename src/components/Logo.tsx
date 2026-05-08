import React from 'react';
import { Star, BookOpen } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-3 group">
    <div className="relative w-14 h-14 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
      {/* Three Stars at the top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-1 -translate-y-1 z-10">
        <Star className="w-2.5 h-2.5 text-[#1a237e] fill-current" />
        <Star className="w-3 h-3 text-[#1a237e] fill-current -translate-y-1" />
        <Star className="w-2.5 h-2.5 text-[#1a237e] fill-current" />
      </div>

      {/* Laurel Wreath */}
      <svg className="absolute inset-0 w-full h-full text-[#2ecc71]" viewBox="0 0 100 100">
        <path d="M30,82 Q15,50 30,18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M70,82 Q85,50 70,18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        {/* Simple leaves */}
        {[20, 35, 50, 65, 80].map(y => (
          <React.Fragment key={y}>
            <ellipse cx={22} cy={y} rx="3" ry="1.5" transform={`rotate(${-30} 22 ${y})`} fill="currentColor" />
            <ellipse cx={78} cy={y} rx="3" ry="1.5" transform={`rotate(${30} 78 ${y})`} fill="currentColor" />
          </React.Fragment>
        ))}
      </svg>

      {/* Main Circle */}
      <div className="w-11 h-11 bg-[#1a237e] rounded-full border-2 border-white shadow-md flex flex-col items-center justify-center overflow-hidden relative">
        {/* Sun */}
        <div className="absolute top-1 w-6 h-6 flex items-center justify-center">
          <div className="w-3 h-3 bg-[#f1c40f] rounded-full shadow-[0_0_8px_#f1c40f] relative z-10" />
          {[...Array(10)].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-0.5 h-5 bg-[#f1c40f]" 
              style={{ transform: `rotate(${i * 36}deg)` }} 
            />
          ))}
        </div>
        {/* Book */}
        <div className="absolute bottom-1.5 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>

    <div className="flex flex-col -space-y-1">
      <span className="text-2xl font-black tracking-tight text-[#2ECC71] leading-none">Home Tuition</span>
      <span className="text-2xl font-black tracking-tighter text-[#1A237E] leading-none">Gurgaon</span>
    </div>
  </div>
);

export default Logo;
