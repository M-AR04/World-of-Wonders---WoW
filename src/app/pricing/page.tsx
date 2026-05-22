"use client";

import { useState } from "react";
import { Check, ShieldCheck, Ticket, CalendarDays, Dumbbell, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/context/LanguageContext";

export default function PricingPage() {
  const { t, isRtl } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Pricing FAQs
  const pricingFaqs = [
    {
      q: isRtl ? "هل يجب عليّ حجز دخولية الألعاب اليومية مسبقاً؟" : "Do I need to book daily play admissions in advance?",
      a: isRtl 
        ? "لا، لا يتطلب اللعب اليومي المعتاد حجزاً مسبقاً على الإطلاق. يمكنكم تشريفنا في خلدا مباشرة وشراء تذاكر الدخول للطفل من مكتب الاستقبال واللعب بالوقت الذي ترغبونه طوال اليوم."
        : "No, daily play does not require any advance booking. You can walk in to our Khalda venue, purchase your tickets at the reception desk, and enjoy unlimited play time for the day!"
    },
    {
      q: isRtl ? "كيف يعمل كرت الزيارات المتعددة (5 أو 10 زيارات)؟" : "How does the Multi-Visit Wonder Pass card work?",
      a: isRtl
        ? "كرت الزيارات هو عبارة عن كرت يتم شراؤه من الاستقبال ويحتوي على رصيد زيارات (5 أو 10 زيارات). يتم ختم الكرت عند كل دخول. الكرت صالح لمدة طويلة (6 أشهر للـ 5 زيارات وسنة كاملة للـ 10 زيارات) وقابل للمشاركة بالكامل بين الإخوة والأصدقاء، مما يتيح لك توفيراً هائلاً مقارنة بالتذكرة الفردية!"
        : "The Multi-Visit Wonder Pass is a physical prepaid card loaded with 5 or 10 play entries. Each visit is punched at reception. It is fully shareable among siblings and friends and is valid for a long period (6 months for 5-pass, 12 months for 10-pass). It saves you up to 37%!"
    },
    {
      q: isRtl ? "هل هناك التزام طويل الأجل لاشتراك الجيم والنادي الرياضي؟" : "Is there a long-term commitment for the Gym class subscriptions?",
      a: isRtl
        ? "لا يوجد التزام طويل الأجل! اشتراك نادي الجيم (WOW Gym Fit) هو اشتراك شهري يجدد حسب رغبتكم. يمكنك تجديده شهراً بشهر. يتم تنسيق حصص الجمباز والملاكمة مع الكابتن مباشرة لضمان أقصى فائدة ومتعة لطفلك."
        : "No long-term commitment at all! The WOW Gym Fit class subscription is a flexible month-to-month program. You can renew at the beginning of each cycle. Classes are coordinated directly with our coaching staff for absolute flexibility."
    },
    {
      q: isRtl ? "هل أستطيع نقل أو مشاركة اشتراك حصص الجيم؟" : "Can I share or transfer the Gym class subscription?",
      a: isRtl
        ? "الاشتراكات الرياضية لحصص الجمباز والملاكمة هي اشتراكات فردية مخصصة لطفل معين وتعتمد على عمره ومستوى لياقته، لذلك لا يمكن مشاركتها مع أطفال آخرين لضمان انتظام الحصص. بينما بطاقة زيارات الألعاب (Wonder Passes) قابلة للمشاركة بالكامل."
        : "Gym class subscriptions (gymnastics and boxing) are customized personal packages mapped to a specific child's age group and development level, so they cannot be shared. Playground Multi-Visit Passes, however, are fully shareable."
    }
  ];

  return (
    <div className="bg-[#f8fafc] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[var(--color-wow-teal)] font-display font-black tracking-wider uppercase text-sm px-4 py-1.5 rounded-full bg-[#0F939B]/10">
            {t.pricingPage.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 mt-4 mb-6 leading-tight">
            {t.pricingPage.titlePart1} <span className="text-[var(--color-wow-teal)]">{t.pricingPage.titlePart2}</span>
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            {t.pricingPage.desc}
          </p>
        </div>

        {/* Section 1: Daily Tickets */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8 border-b pb-4">
            <div className="p-2.5 bg-[#0F939B]/10 text-[var(--color-wow-teal)] rounded-2xl">
              <Ticket className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 font-display">
              {t.pricingPage.section1}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.pricingPage.tickets.map((item, idx) => (
              <Card 
                key={idx} 
                className="group p-8 border-2 border-slate-100 hover:border-[var(--color-wow-teal)] hover:shadow-xl bg-white transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display font-black text-2xl text-slate-800">{item.title}</h3>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 font-extrabold text-xs">
                      {idx === 1 ? "WOW Promo ⚡" : "Walk-in"}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-slate-900">{item.price}</span>
                    <span className="text-slate-500 text-sm font-semibold">/ {item.sub}</span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  
                  <ul className="space-y-3 pt-4 border-t border-slate-100">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-600">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href={`https://wa.me/962791911362?text=${encodeURIComponent(item.waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block w-full"
                >
                  <Button className="w-full bg-[var(--color-wow-teal)] hover:bg-[#0c7a80] text-white font-bold h-12 rounded-2xl flex items-center justify-center gap-2">
                    <span>{t.pricingPage.ticketCta}</span>
                  </Button>
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 2: Multi-Visit passes */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8 border-b pb-4">
            <div className="p-2.5 bg-amber-50 text-amber-500 rounded-2xl">
              <CalendarDays className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 font-display">
              {t.pricingPage.section2}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.pricingPage.passes.map((item, idx) => (
              <Card 
                key={idx} 
                className="relative group p-8 border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl bg-white transition-all duration-300 flex flex-col justify-between"
              >
                <div className="absolute -top-4 right-6 bg-[var(--color-wow-yellow)] text-[#0f172a] text-xs font-black px-4 py-1.5 rounded-full shadow-sm">
                  {t.pricingPage.save} {item.savings}
                </div>
                <div className="space-y-6 pt-2">
                  <div className="space-y-1">
                    <h3 className="font-display font-black text-2xl text-slate-800">{item.title}</h3>
                    <p className="text-xs font-black text-amber-600">{t.pricingPage.siblingBonus}</p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-slate-900">{item.price}</span>
                    <span className="text-slate-400 line-through text-base font-semibold">{item.original}</span>
                    <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-extrabold text-xs">
                      {item.valid}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  
                  <ul className="space-y-3 pt-4 border-t border-slate-100">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-600">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href={`https://wa.me/962791911362?text=${encodeURIComponent(item.waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block w-full"
                >
                  <Button className="w-full bg-[var(--color-wow-yellow)] hover:bg-[#e6ad00] text-[#0f172a] font-bold h-12 rounded-2xl flex items-center justify-center gap-2">
                    <span>{t.pricingPage.buyCta}</span>
                  </Button>
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 3: Gym classes */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8 border-b pb-4">
            <div className="p-2.5 bg-red-50 text-red-500 rounded-2xl">
              <Dumbbell className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 font-display">
              {t.pricingPage.section3}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.pricingPage.gym.map((item, idx) => (
              <Card 
                key={idx} 
                className="group p-8 border-2 border-slate-100 hover:border-[var(--color-wow-red)] hover:shadow-xl bg-white transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display font-black text-2xl text-slate-800">{item.title}</h3>
                    {idx === 1 && (
                      <span className="px-3 py-1 rounded-full bg-red-50 text-[var(--color-wow-red)] font-extrabold text-xs">
                        {t.pricingPage.popular}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-slate-900">{item.price}</span>
                    <span className="text-slate-500 text-sm font-semibold">/ {item.sub}</span>
                  </div>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  
                  <ul className="space-y-3 pt-4 border-t border-slate-100">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-600">
                        <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href={`https://wa.me/962791911362?text=${encodeURIComponent(item.waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block w-full"
                >
                  <Button className="w-full bg-[var(--color-wow-red)] hover:bg-[#c9323d] text-white font-bold h-12 rounded-2xl flex items-center justify-center gap-2">
                    <span>{t.pricingPage.inquireCta}</span>
                  </Button>
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Grip socks reminder */}
        <section className="max-w-4xl mx-auto mb-24">
          <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 flex items-start gap-4 shadow-sm">
            <ShieldCheck className="w-8 h-8 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 font-bold leading-relaxed">
              {t.pricingPage.gripSockNote}
            </p>
          </div>
        </section>

        {/* FAQs collapsible */}
        <section className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black font-display text-slate-800 flex items-center justify-center gap-2">
              <HelpCircle className="w-7 h-7 text-[var(--color-wow-teal)]" />
              <span>{isRtl ? "أسئلة شائعة حول الأسعار" : "Pricing FAQ"}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {pricingFaqs.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-6 text-left rtl:text-right font-display font-bold text-base text-slate-800 hover:bg-slate-50 transition-colors focus:outline-none"
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-[var(--color-wow-teal)]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 border-t border-slate-50 text-slate-600 text-sm leading-relaxed font-semibold">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
