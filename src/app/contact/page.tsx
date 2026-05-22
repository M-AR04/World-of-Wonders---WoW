"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Phone, Mail, MapPin, MessageCircle, Gift, Sparkles, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t, isRtl } = useLanguage();

  const contactOptions = [
    {
      title: t.contact.lblPhoneTitle,
      desc: t.contact.lblPhoneDesc,
      info: "+962 7 9191 1362",
      icon: Phone
    },
    {
      title: t.contact.lblEmailTitle,
      desc: t.contact.lblEmailDesc,
      info: "worldofwonders.jo@gmail.com",
      icon: Mail
    },
    {
      title: t.contact.lblVisitTitle,
      desc: t.contact.lblVisitDesc,
      info: t.footer.address,
      icon: MapPin
    }
  ];

  const quickChats = [
    {
      ...t.contact.options[0],
      accent: "border-[var(--color-wow-teal)]",
      textColor: "text-[var(--color-wow-teal)]",
      icon: MessageCircle,
    },
    {
      ...t.contact.options[1],
      accent: "border-[var(--color-wow-red)]",
      textColor: "text-[var(--color-wow-red)]",
      icon: Gift,
    },
    {
      ...t.contact.options[2],
      accent: "border-[var(--color-wow-yellow)]",
      textColor: "text-amber-500",
      icon: Sparkles,
    },
    {
      ...t.contact.options[3],
      accent: "border-slate-300",
      textColor: "text-slate-700",
      icon: BookOpen,
    }
  ];

  return (
    <div className="bg-[#f8fafc] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-wow-teal)] font-display font-bold tracking-wider uppercase text-sm">
            {t.contact.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 mt-2 mb-6">
            {t.contact.titlePart1} <span className="text-[var(--color-wow-teal)]">{t.contact.titlePart2}</span>
          </h1>
          <p className="text-lg text-slate-600">
            {t.contact.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Quick Contact Info Cards */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
            {contactOptions.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <div key={i} className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex items-start gap-4 h-full ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                  <div className="w-12 h-12 rounded-2xl bg-[#0F939B]/10 text-[var(--color-wow-teal)] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-lg">{opt.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 mb-2 leading-relaxed font-semibold">{opt.desc}</p>
                    <span className="text-sm font-extrabold text-[var(--color-wow-teal)] font-mono">{opt.info}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Targeted WhatsApp Grid Dashboard */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xl">
              <h3 className={`font-display font-black text-2xl text-slate-800 border-b pb-4 mb-8 ${isRtl ? 'text-right' : 'text-left'}`}>
                {t.contact.lblTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {quickChats.map((chat, idx) => {
                  const Icon = chat.icon;
                  return (
                    <Card key={idx} className={`p-6 border-2 flex flex-col justify-between h-full bg-slate-50 hover:bg-white hover:shadow-lg transition-all ${chat.accent} ${isRtl ? 'text-right' : 'text-left'}`}>
                      <div className="space-y-3">
                        <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                          <div className={`p-2.5 rounded-xl bg-slate-100 ${chat.textColor}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <h4 className="font-display font-bold text-slate-800 text-base">{chat.title}</h4>
                        </div>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                          {chat.desc}
                        </p>
                      </div>

                      <a 
                        href={`https://wa.me/962791911362?text=${encodeURIComponent(chat.waText)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 block w-full"
                      >
                        <Button className="w-full bg-[#0F939B] hover:bg-[#0c7a80] text-white font-bold text-xs">
                          {chat.btnText}
                        </Button>
                      </a>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
