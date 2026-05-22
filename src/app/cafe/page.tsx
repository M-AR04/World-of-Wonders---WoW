"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Coffee, ShieldCheck, Heart, Sparkles, Smile } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CafePage() {
  const { t } = useLanguage();

  // Local icon metadata
  const pointIcons = [ShieldCheck, Heart, Sparkles, Smile];

  return (
    <div className="bg-[#f8fafc] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6 text-start">
            <span className="text-[var(--color-wow-teal)] font-display font-black tracking-wider uppercase text-sm flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F939B]/10 w-fit">
              <Coffee className="w-5 h-5 animate-pulse" /> {t.cafe.badge}
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-gray-900 leading-tight">
              {t.cafe.titlePart1} <span className="text-[var(--color-wow-teal)]">{t.cafe.titlePart2}</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed font-semibold">
              {t.cafe.desc}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.cafe.points.map((point, idx) => {
                const Icon = pointIcons[idx];
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm text-slate-700">{point}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="pt-2">
              <a 
                href={`https://wa.me/962791911362?text=${encodeURIComponent(t.cafe.waText)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Button size="lg" className="bg-[var(--color-wow-teal)] text-white hover:bg-[#0c7a80] font-bold">
                  {t.cafe.cta}
                </Button>
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-[var(--color-wow-yellow)] bg-slate-200">
              <Image 
                src="/images/wow_cafe.png" 
                alt="Parents Cafe WoW" 
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section className="bg-white rounded-3xl p-8 sm:p-16 border border-slate-100 shadow-xl mb-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 font-display">{t.cafe.menuTitle}</h2>
            <p className="text-slate-500 mt-2 font-bold">{t.cafe.menuSub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
            {t.cafe.categories.map((category) => (
              <div key={category.name} className="space-y-6">
                <h3 className="font-display font-black text-xl text-slate-800 border-b pb-3 text-[var(--color-wow-teal)] text-start">
                  {category.name}
                </h3>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex justify-between items-center gap-4">
                      <div className="text-start">
                        <h4 className="font-bold text-slate-800 text-base">{item.name}</h4>
                      </div>
                      <div className="h-px bg-dotted flex-1 border-b border-dashed border-slate-200" />
                      <span className="font-display font-extrabold text-[var(--color-wow-teal)] text-base whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Health & Hygiene Note */}
          <div className="mt-16 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-center max-w-xl mx-auto text-xs text-amber-800 font-bold leading-relaxed">
            {t.cafe.note}
          </div>
        </section>

      </div>
    </div>
  );
}
