"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Sparkles } from "lucide-react";

export function Preloader() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Increment progress counter dynamically to simulate a loading experience
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Playful incremental jumps
        const diff = Math.floor(Math.random() * 12) + 6;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setFadeOut(true);
        const hideTimer = setTimeout(() => {
          setVisible(false);
        }, 500); // Match transition duration
        return () => clearTimeout(hideTimer);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (!visible) return null;

  const loadingText = language === "ar" 
    ? "جاري تحضير عالم العجائب..." 
    : "Preparing World of Wonders...";

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#0F939B] via-[#0C7A80] to-[#085155] transition-opacity duration-500 ease-out ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Soft Glow Bubbles (Inspired by Homepage Theme) */}
      <div className="absolute top-1/4 -left-10 w-80 h-80 rounded-full bg-[#FFC107]/10 blur-3xl animate-pulse duration-[3000ms]" />
      <div className="absolute bottom-1/4 -right-10 w-96 h-96 rounded-full bg-[#E63946]/10 blur-3xl animate-pulse duration-[4000ms] delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-400/5 blur-3xl" />

      {/* Floating Sparkles in the air */}
      <div className="absolute top-10 right-20 text-[var(--color-wow-yellow)] opacity-40 animate-bounce duration-1000">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="absolute bottom-20 left-20 text-white opacity-30 animate-pulse delay-500">
        <Sparkles className="w-5 h-5" />
      </div>

      <div className="flex flex-col items-center space-y-8 max-w-sm w-full px-6 text-center relative z-10">
        
        {/* Glassmorphic Container for Logo with subtle rotation border */}
        <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] w-full max-w-[280px] flex items-center justify-center overflow-hidden">
          
          {/* Animated decorative rotating dashes */}
          <div className="absolute inset-0 rounded-3xl border border-dashed border-white/20 animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-1 rounded-3xl border border-dashed border-white/10 animate-[spin_20s_linear_infinite_reverse]" />
          
          <div className="relative w-36 h-36 transform hover:scale-105 transition-transform duration-300">
            <Image
              src="/logo.png"
              alt="WoW Amman Logo"
              fill
              className="object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.2)] animate-[pulse_2s_infinite_ease-in-out]"
              priority
            />
          </div>
        </div>

        {/* Dynamic Custom Progress Bar & Percentage */}
        <div className="w-full max-w-[280px] space-y-3">
          <div className="flex justify-between items-center text-xs font-bold text-white/90 px-1">
            <span className="font-display tracking-wider uppercase text-[10px] text-[var(--color-wow-yellow)] font-bold">
              {loadingText}
            </span>
            <span className="font-mono font-black text-sm bg-white/10 px-2 py-0.5 rounded-md border border-white/10">{progress}%</span>
          </div>

          {/* Glow Loading Track with brand gradient fill */}
          <div className="h-4 w-full bg-black/25 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner relative">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-[#FFC107] via-[#E63946] to-[#0F939B] transition-all duration-100 ease-out shadow-[0_0_12px_rgba(255,193,7,0.7)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Playful glowing loading circles below */}
        <div className="flex items-center space-x-3 justify-center pt-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0F939B] animate-ping duration-1000" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFC107] animate-ping duration-1000 delay-150" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E63946] animate-ping duration-1000 delay-300" />
        </div>
      </div>
    </div>
  );
}
