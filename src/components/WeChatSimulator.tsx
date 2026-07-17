import React, { useState, useEffect } from 'react';

interface WeChatSimulatorProps {
  children: React.ReactNode;
  title: string;
  onBack?: () => void;
  showBackButton?: boolean;
}

export default function WeChatSimulator({ children, title, onBack, showBackButton = false }: WeChatSimulatorProps) {
  const [time, setTime] = useState('19:18');

  // Realistic ticking mobile clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center py-4 bg-gradient-to-br from-[#020617] via-[#0B192C] to-[#020813] min-h-screen font-sans">
      {/* Device container styled like an iPhone with sleek shadow */}
      <div className="relative w-full max-w-[412px] h-[846px] bg-white rounded-[40px] shadow-[0_0_50px_rgba(59,130,246,0.25)] border-[8px] border-[#1e293b] overflow-hidden flex flex-col">
        
        {/* iOS / Android Top Status Bar */}
        <div className="bg-[#0B192C] text-white px-6 pt-3 pb-2 flex justify-between items-center text-xs select-none z-30">
          <div className="font-semibold tracking-wider">{time}</div>
          {/* Speaker ear slot / Camera Notch */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 w-24 h-4 bg-[#020617] rounded-full z-40 hidden sm:block"></div>
          
          <div className="flex items-center gap-1.5 font-medium">
            <span>5G</span>
            {/* Battery Icon */}
            <div className="w-5 h-2.5 border border-white/60 rounded-[3px] p-[1px] flex items-center">
              <div className="h-full w-4/5 bg-cyan-400 rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* WeChat Custom Navigation Header */}
        <div className="bg-[#0B192C] text-white px-4 py-3 flex justify-between items-center relative z-20 shadow-md">
          <div className="flex items-center gap-2">
            {showBackButton ? (
              <button 
                onClick={onBack}
                id="btn-wechat-back"
                className="p-1 hover:bg-slate-800 rounded-full transition-colors"
                aria-label="返回"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ) : (
              <span className="text-xs bg-[#1e293b] text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                杭州 ▾
              </span>
            )}
            <h1 className="text-base font-semibold truncate max-w-[160px] tracking-wide text-cyan-100">
              {title}
            </h1>
          </div>

          {/* Iconic WeChat capsule menu buttons: ( ... ) & ( O ) */}
          <div className="flex items-center bg-[#070b13] border border-white/10 rounded-full py-1 px-3 gap-3">
            {/* WeChat Menu Button (triple dots) */}
            <button className="flex items-center gap-1 hover:opacity-80" aria-label="微信菜单">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            </button>
            <div className="w-[1px] h-3 bg-white/15"></div>
            {/* WeChat Close Button (circle in circle) */}
            <button className="flex justify-center items-center hover:opacity-80" aria-label="退出小程序">
              <div className="w-3.5 h-3.5 rounded-full border-2 border-white flex justify-center items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mini Program Screen Content */}
        <div className="flex-1 overflow-y-auto bg-[#f7f8fa] flex flex-col relative">
          {children}
        </div>

        {/* Bottom home indicator line for bezel-less screens */}
        <div className="bg-white py-1.5 flex justify-center items-center border-t border-slate-100 z-10">
          <div className="w-32 h-1.5 bg-slate-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
