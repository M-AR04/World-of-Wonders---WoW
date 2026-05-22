"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRight, Sparkles, MapPin, CalendarHeart, Flame, Sparkle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t, isRtl, language } = useLanguage();

  const heroWaText = language === "ar"
    ? "مرحباً وورلد أوف وندرز عمان! أود التخطيط لزيارة المركز والاستفسار عن دخولية اللعب للأطفال."
    : "Hello WoW Amman! I want to inquire about booking a family visit.";

  const promoWaText = language === "ar"
    ? "مرحباً وورلد أوف وندرز عمان! أريد الاستفسار عن عرض الإثنين المخفض 50% لمناطق الألعاب."
    : "Hello WoW Amman! I want to inquire about the 50% WOW Monday discount.";

  const aboutWaText = language === "ar"
    ? "مرحباً وورلد أوف وندرز عمان! لدي سؤال بخصوص مناطق ألعاب الأطفال ومستوى الأمان المتبع."
    : "Hello WoW Amman! I have a question about your playgrounds.";

  const offerLinks = ["/pricing", "/pricing", "/cafe"];

  return (
    <div className="flex flex-col min-h-screen bg-[#fcfdfe]">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F939B] via-[#0C7A80] to-cyan-900 text-white pt-28 pb-40">
        {/* Background Gradients & Mesh */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:30px_30px]" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[var(--color-wow-yellow)]/10 blur-3xl" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 text-sm font-semibold tracking-wide text-[var(--color-wow-yellow)]">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>{t.home.badge}</span>
          </div>
          
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight mb-8 leading-none">
            {t.home.heroTitlePart1} <br />
            <span className="text-[var(--color-wow-yellow)] drop-shadow-[0_2px_10px_rgba(255,193,7,0.3)] font-display">
              {t.home.heroTitlePart2}
            </span>
          </h1>
          
          <p className="text-lg sm:text-2xl max-w-3xl mx-auto mb-12 text-slate-100/90 font-semibold leading-relaxed">
            {t.home.heroDesc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a 
              href={`https://wa.me/962791911362?text=${encodeURIComponent(heroWaText)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto"
            >
              <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-3 text-lg font-black shadow-lg shadow-yellow-500/20 transform hover:-translate-y-0.5 transition-all">
                <span>{t.home.heroCtaVisit}</span> 
                <ArrowRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
              </Button>
            </a>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md gap-3 text-lg font-black transform hover:-translate-y-0.5 transition-all">
                {t.nav.pricing}
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Curvy Premium Bottom border */}
        <div className="absolute -bottom-6 left-0 right-0 h-16 bg-[#f8fafc] rounded-t-[60%] scale-105" />
      </section>

      {/* Promotions Banner */}
      <section className="bg-gradient-to-r from-[var(--color-wow-yellow)] to-amber-400 py-6 relative z-20 shadow-lg -mt-3 border-b-4 border-amber-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-[#0f172a] text-center md:text-start">
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="p-3 bg-white rounded-full text-[var(--color-wow-red)] shadow-lg animate-bounce">
                <CalendarHeart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl flex items-center justify-center md:justify-start gap-2">
                  <Flame className="w-5 h-5 text-[var(--color-wow-red)]" /> {t.home.promoTitle}
                </h3>
                <p className="font-bold text-sm text-slate-800">{t.home.promoDesc}</p>
              </div>
            </div>
            <a 
              href={`https://wa.me/962791911362?text=${encodeURIComponent(promoWaText)}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button className="bg-[#0f172a] text-white hover:bg-slate-800 border-none px-6 py-2.5 h-auto text-sm font-black rounded-full active:scale-95 transform transition-all">
                {t.home.promoCta}
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* About Us Premium Section */}
      <section className="py-28 bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-8 text-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F939B]/10 text-[var(--color-wow-teal)] font-black text-xs sm:text-sm uppercase tracking-wider">
                <Sparkle className="w-4 h-4" /> {t.home.aboutBadge}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {t.home.aboutTitlePart1} <br />
                <span className="text-[var(--color-wow-red)] underline decoration-wavy decoration-[var(--color-wow-yellow)]">
                  {t.home.aboutTitlePart2}
                </span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-semibold">
                {t.home.aboutDesc}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.home.aboutPoints.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 flex flex-wrap gap-4">
                <Link href="/activities">
                  <Button variant="outline" className="font-bold border-2 hover:bg-slate-50">{t.home.aboutCtaExplore}</Button>
                </Link>
                <a 
                  href={`https://wa.me/962791911362?text=${encodeURIComponent(aboutWaText)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button className="bg-[var(--color-wow-teal)] hover:bg-[#0c7a80] text-white font-bold">{t.home.aboutCtaAsk}</Button>
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-6 relative">
              <div className="absolute -top-8 -right-8 w-72 h-72 rounded-full bg-[#0F939B]/10 blur-2xl z-0" />
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white transform rotate-3 z-10 bg-slate-200">
                <Image 
                  src="/images/wow_happy_kids.png" 
                  alt="Happy Kids Playing World of Wonders Amman" 
                  fill
                  className="object-cover"
                />
              </div>
              <div className={`absolute -bottom-8 ${isRtl ? '-right-8' : '-left-8'} bg-white p-6 rounded-2xl shadow-xl transform -rotate-3 border border-slate-100 z-20 flex items-center gap-4`}>
                <div className="p-3 bg-[#E63946]/10 rounded-xl text-[var(--color-wow-red)]">
                  <MapPin className="w-8 h-8" />
                </div>
                <div className="text-start">
                  <h4 className="font-display font-black text-gray-900 text-lg">
                    {language === "ar" ? "موقع خلدا" : "Khalda Location"}
                  </h4>
                  <p className="text-slate-500 font-bold text-sm">
                    {language === "ar" ? "عمان، الأردن" : "Amman, Jordan"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Visual Categories */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900">{t.home.offerTitle}</h2>
            <p className="text-slate-500 font-bold mt-2">{t.home.offerSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.home.offerCards.map((item, idx) => (
              <Card key={idx} className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full rounded-3xl overflow-hidden">
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={
                      idx === 0 
                        ? "/images/wow_soft_play.png" 
                        : idx === 1 
                          ? "/images/wow_happy_kids.png" 
                          : "/images/wow_cafe.png"
                    } 
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-start">
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-xl text-slate-800">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-semibold">{item.desc}</p>
                  </div>
                  <Link href={offerLinks[idx]}>
                    <Button variant="outline" className="w-full font-bold group-hover:bg-[var(--color-wow-teal)] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                      {t.home.offerCta}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mock Instagram Feed */}
      <section className="py-24 bg-[#f8fafc] border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider mb-4">
            📸 {t.home.instaBadge}
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">{t.home.instaTitle}</h2>
          <p className="text-lg text-[var(--color-wow-teal)] font-bold mb-12">{t.home.instaHandle}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { id: 1, img: "/images/wow_soft_play.png" },
              { id: 2, img: "/images/wow_happy_kids.png" },
              { id: 3, img: "/images/wow_birthday.png" },
              { id: 4, img: "/images/wow_cafe.png" }
            ].map((item) => (
              <a 
                key={item.id} 
                href={`https://wa.me/962791911362?text=${encodeURIComponent(t.home.instaWaText)}`} 
                target="_blank"
                rel="noreferrer"
                className="aspect-square rounded-3xl bg-white overflow-hidden relative group border border-slate-200 shadow-sm block"
              >
                <Image 
                  src={item.img} 
                  alt={`WoW Instagram Post ${item.id}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#0F939B]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-display font-black text-sm uppercase tracking-widest px-4 py-2 border-2 border-white rounded-full">
                    {t.home.instaCta}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
