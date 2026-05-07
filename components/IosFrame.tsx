"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface IosFrameProps {
  children: React.ReactNode;
  className?: string;
  time?: string;
  battery?: number;
  scale?: number;
}

const IosFrame = ({
  children,
  className,
  time = "9:41",
  battery = 100,
  scale = 1,
}: IosFrameProps) => {
  return (
    <div 
      style={{ transform: `scale(${scale})` }}
      className={cn(
        "inline-block p-[12px] bg-foreground rounded-[60px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative transition-all duration-500",
        className
      )}
    >
      <div className={cn(
        "relative rounded-[48px] overflow-hidden w-[320px] h-[690px] bg-background transition-colors duration-500"
      )}>
        {/* Status Bar */}
        <div className={cn(
          "absolute top-0 left-0 right-0 h-[54px] flex items-center justify-between px-8 text-xs font-semibold z-20 pointer-events-none text-foreground"
        )}>
          <span>{time}</span>
          <div className="flex gap-1.5 items-center">
             <svg width="16" height="12" viewBox="0 0 16 12" fill="none" className="opacity-80">
                <path d="M8 11.5a1 1 0 100-2 1 1 0 000 2z" fill="currentColor" />
                <path d="M3 7.5a7 7 0 0110 0" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            </svg>
            <div className="w-6 h-3 border border-current opacity-30 rounded-[3px] relative flex items-center p-[1px]">
                <div className="bg-current h-full rounded-[1px]" style={{ width: `${battery}%` }} />
                <div className="absolute -right-1.5 w-1 h-1.5 bg-current rounded-r-[1px]" />
            </div>
          </div>
        </div>

        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[124px] h-[36px] bg-black dark:bg-[#1a1a1a] rounded-full z-30" />

        {/* Content */}
        <div className="absolute top-[54px] left-0 right-0 bottom-[34px] overflow-hidden">
          {children}
        </div>

        {/* Home Indicator */}
        <div className={cn(
          "absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[140px] h-1 rounded-full z-10 bg-foreground/10"
        )} />
      </div>
    </div>
  );
};

export default IosFrame;
