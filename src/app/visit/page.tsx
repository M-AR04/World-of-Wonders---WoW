"use client";

import { useState } from "react";
import { Clock, Phone, Mail, MapPin, ShieldAlert, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function VisitPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { t, isRtl } = useLanguage();

  const safetyIcons = [Sparkles, ShieldAlert, Sparkles];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-[#f8fafc] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-wow-teal)] font-display font-bold tracking-wider uppercase text-sm">
            {t.visit.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 mt-2 mb-6">
            {t.visit.titlePart1} <span className="text-[var(--color-wow-teal)]">{t.visit.titlePart2}</span>
          </h1>
          <p className="text-lg text-slate-600">
            {t.visit.desc}
          </p>
        </div>

        {/* Info Grid: Hours & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-24">
          {/* Opening Hours & Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
              <h3 className={`font-display font-bold text-xl text-slate-800 flex items-center gap-3 border-b pb-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <Clock className="w-6 h-6 text-[var(--color-wow-teal)]" /> {t.visit.hoursTitle}
              </h3>
              <div className="space-y-4">
                {t.visit.hours.map((h, i) => {
                  const isHighlight = i === t.visit.hours.length - 1;
                  return (
                    <div 
                      key={i} 
                      className={`flex justify-between items-center p-3 rounded-2xl ${isRtl ? 'flex-row-reverse' : ''} ${isHighlight ? 'bg-amber-50 border border-amber-200' : 'bg-slate-50'}`}
                    >
                      <div>
                        <span className={`text-sm font-bold block ${isHighlight ? 'text-amber-800' : 'text-slate-700'}`}>{h.day}</span>
                      </div>
                      <span className={`text-sm font-semibold ${isHighlight ? 'text-amber-900 font-extrabold' : 'text-slate-500'}`}>{h.time}</span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h4 className={`font-display font-bold text-slate-800 ${isRtl ? 'text-right' : 'text-left'}`}>{t.visit.quickContact}</h4>
                <div className={`space-y-3 font-semibold text-sm ${isRtl ? 'text-right' : 'text-left'}`}>
                  <a 
                    href={`https://wa.me/962791911362?text=${encodeURIComponent(t.visit.waText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-3 text-slate-600 hover:text-[var(--color-wow-teal)] transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <Phone className="w-5 h-5 text-[var(--color-wow-teal)] flex-shrink-0" />
                    <span>{t.visit.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${t.visit.email}`} 
                    className={`flex items-center gap-3 text-slate-600 hover:text-[var(--color-wow-teal)] transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <Mail className="w-5 h-5 text-[var(--color-wow-teal)] flex-shrink-0" />
                    <span>{t.visit.email}</span>
                  </a>
                  <div className={`flex items-start gap-3 text-slate-600 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <MapPin className="w-5 h-5 text-[var(--color-wow-teal)] flex-shrink-0 mt-0.5" />
                    <span>{t.visit.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Mock */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xl h-full flex flex-col">
              <div className="rounded-2xl overflow-hidden flex-1 relative min-h-[350px] bg-slate-100 border">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.661234978902!2d35.8451234!3d31.9876543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca123456789ab%3A0x1234567890abcdef!2sKhalda%2C%20Amman%2C%20Jordan!5e0!3m2!1sen!2sjo!4v1700000000000!5m2!1sen!2sjo" 
                  className="absolute inset-0 w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className={`flex justify-between items-center mt-4 px-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span className="text-xs font-semibold text-slate-400">{t.visit.mapTitle}</span>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-xs font-bold text-[var(--color-wow-teal)] hover:underline"
                >
                  {t.visit.mapCta}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Safety & Hygiene */}
        <section className="bg-white rounded-3xl p-8 sm:p-16 border border-slate-100 shadow-xl mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[var(--color-wow-red)] font-display font-bold tracking-wider uppercase text-sm">
              {t.visit.safetyBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              {t.visit.safetyTitle}
            </h2>
            <p className="text-slate-500 mt-2 font-semibold">
              {t.visit.safetySub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.visit.safety.map((std, i) => {
              const Icon = safetyIcons[i] || Sparkles;
              return (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-4">
                  <div className={`w-12 h-12 bg-white rounded-xl shadow-sm text-[var(--color-wow-red)] flex items-center justify-center ${isRtl ? 'mr-0 ml-auto' : 'ml-0 mr-auto'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className={`font-display font-bold text-lg text-slate-800 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {std.title}
                  </h3>
                  <p className={`text-sm text-slate-600 leading-relaxed font-semibold ${isRtl ? 'text-right' : 'text-left'}`}>
                    {std.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display text-gray-900">
              {t.visit.faqTitle}
            </h2>
            <p className="text-slate-500 mt-2 font-semibold">
              {t.visit.faqSub}
            </p>
          </div>

          <div className="space-y-4">
            {t.visit.faqs.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className={`w-full flex items-center justify-between p-6 font-display font-bold text-base text-slate-800 hover:bg-slate-50 transition-colors focus:outline-none ${isRtl ? 'text-right flex-row-reverse' : 'text-left'}`}
                >
                  <span>{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-[var(--color-wow-teal)]" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                {openFaq === i && (
                  <div className={`p-6 pt-0 border-t border-slate-50 text-slate-600 text-sm leading-relaxed font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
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
