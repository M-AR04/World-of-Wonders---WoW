"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Smile, ShieldCheck, HeartPulse, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ActivitiesPage() {
  const { t } = useLanguage();

  // Local metadata styling to combine with dynamic translations
  const zoneStyles = [
    {
      image: "/images/wow_soft_play.png",
      color: "border-[var(--color-wow-teal)]",
      textColor: "text-[var(--color-wow-teal)]",
      icon: Smile,
    },
    {
      image: "/images/wow_happy_kids.png",
      color: "border-[var(--color-wow-yellow)]",
      textColor: "text-amber-500",
      icon: HeartPulse,
    },
    {
      image: "/images/wow_birthday.png",
      color: "border-[var(--color-wow-red)]",
      textColor: "text-[var(--color-wow-red)]",
      icon: Sparkles,
    }
  ];

  return (
    <div className="bg-[#f8fafc] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[var(--color-wow-teal)] font-display font-black tracking-wider uppercase text-sm px-4 py-1.5 rounded-full bg-[#0F939B]/10">
            {t.activities.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-gray-900 mt-4 mb-6 leading-tight">
            {t.activities.titlePart1} <span className="text-[var(--color-wow-teal)]">{t.activities.titlePart2}</span>
          </h1>
          <p className="text-lg text-slate-600 font-semibold leading-relaxed">
            {t.activities.desc}
          </p>
        </div>

        {/* Zones List */}
        <div className="space-y-24">
          {t.activities.zones.map((zone, index) => {
            const style = zoneStyles[index];
            const Icon = style.icon;
            return (
              <div 
                key={zone.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Image */}
                <div className={`col-span-1 lg:col-span-6 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                  <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 ${style.color} bg-slate-200`}>
                    <Image 
                      src={style.image} 
                      alt={zone.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="col-span-1 lg:col-span-6 space-y-6 text-start">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl bg-slate-100 ${style.textColor}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="font-display font-black text-slate-500 text-sm">
                      {t.activities.bestFor}: {zone.age}
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">{zone.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed font-semibold">{zone.desc}</p>
                  
                  {/* Safety Card */}
                  <div className="p-5 bg-white rounded-2xl border border-slate-100 flex items-start gap-4 shadow-sm">
                    <ShieldCheck className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display font-black text-gray-900 text-sm">{t.activities.safetyPriority}</h4>
                      <p className="text-slate-500 text-sm mt-1 font-bold leading-relaxed">{zone.safety}</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a 
                      href={`https://wa.me/962791911362?text=${encodeURIComponent(zone.waText)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Button variant="primary" className="font-bold gap-2">
                        {t.activities.cta}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Gallery Preview */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black font-display text-gray-900">{t.activities.galleryTitle}</h2>
            <p className="text-slate-500 mt-2 font-bold">{t.activities.gallerySub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "/images/wow_soft_play.png",
              "/images/wow_happy_kids.png",
              "/images/wow_birthday.png",
              "/images/wow_cafe.png"
            ].map((img, idx) => (
              <a 
                key={idx} 
                href={`https://wa.me/962791911362?text=${encodeURIComponent(t.activities.galleryWaText)}`}
                target="_blank"
                rel="noreferrer"
                className="relative aspect-square rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-slate-100 block bg-slate-200"
              >
                <Image 
                  src={img} 
                  alt={`Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#0F939B]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-display font-black text-sm uppercase px-4 py-2 border-2 border-white rounded-full">
                    {t.activities.galleryCta}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
