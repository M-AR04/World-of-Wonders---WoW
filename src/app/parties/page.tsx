"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check, Gift, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PartiesPage() {
  const { t, language, isRtl } = useLanguage();
  const [selectedPackage, setSelectedPackage] = useState<string>("standard");
  const [kidsCount, setKidsCount] = useState<number>(20);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Style metadata for packages
  const packageStyles: Record<string, { color: string; accent: string; textColor: string; featured?: boolean }> = {
    basic: {
      color: "border-slate-200",
      accent: "bg-[var(--color-wow-teal)]",
      textColor: "text-[var(--color-wow-teal)]",
    },
    standard: {
      color: "border-[var(--color-wow-yellow)]",
      accent: "bg-[var(--color-wow-yellow)]",
      textColor: "text-amber-500",
      featured: true,
    },
    premium: {
      color: "border-[var(--color-wow-red)]",
      accent: "bg-[var(--color-wow-red)]",
      textColor: "text-[var(--color-wow-red)]",
    }
  };

  const toggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  // Get active package and calculate totals
  const activePkgData = t.parties.packages.find(p => p.id === selectedPackage) || t.parties.packages[1];
  const basePrice = parseInt(activePkgData.price.replace(/[^\d]/g, "")) || 0;
  
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const addon = t.parties.addons.find(a => a.id === id);
    return sum + (addon?.price || 0);
  }, 0);
  
  const totalPrice = basePrice + addonsTotal;

  // Build dynamic WhatsApp link based on language and selection
  const generateWhatsAppLink = () => {
    const activePkgName = activePkgData.name;
    const activeAddonsList = selectedAddons
      .map(id => t.parties.addons.find(a => a.id === id)?.name)
      .join(", ");
    
    let text = "";
    if (language === "ar") {
      text = `مرحباً وورلد أوف وندرز عمان! 🎈\n\nأود الاستفسار وحجز حفلة وتأكيد توفر المواعيد بالمعلومات التالية:\n`;
      text += `- الباقة الأساسية: *${activePkgName}* (${activePkgData.price})\n`;
      text += `- عدد الأطفال المتوقع: *${kidsCount}*\n`;
      if (selectedAddons.length > 0) {
        text += `- الإضافات: *${activeAddonsList}*\n`;
      }
      text += `- التكلفة الإجمالية التقديرية: *${totalPrice} دينار أردني*\n\nيرجى إعلامي بالمواعيد المتاحة وإجراءات تأكيد الحجز! شكراً لكم.`;
    } else {
      text = `Hello World of Wonders Amman! 🎈\n\nI am interested in booking a Birthday Party and would like to confirm availability:\n`;
      text += `- Package: *${activePkgName}* (${activePkgData.price})\n`;
      text += `- Expected Kids: *${kidsCount}*\n`;
      if (selectedAddons.length > 0) {
        text += `- Add-ons: *${activeAddonsList}*\n`;
      }
      text += `- Estimated Total: *${totalPrice} JD*\n\nPlease let me know the available dates and booking process!`;
    }

    return `https://wa.me/962791911362?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#f8fafc] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-wow-red)] font-display font-black tracking-wider uppercase text-sm px-4 py-1.5 rounded-full bg-red-50">
            {t.parties.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 mt-4 mb-6 leading-tight">
            {t.parties.titlePart1} <span className="text-[var(--color-wow-red)]">{t.parties.titlePart2}</span>
          </h1>
          <p className="text-lg text-slate-600 font-semibold leading-relaxed">
            {t.parties.desc}
          </p>
        </div>

        {/* Static Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 items-stretch">
          {t.parties.packages.map((pkg) => {
            const style = packageStyles[pkg.id] || packageStyles.basic;
            return (
              <div 
                key={pkg.id} 
                className={`relative rounded-3xl border-2 bg-white flex flex-col p-8 shadow-md hover:shadow-xl transition-all duration-300 ${style.color} ${style.featured ? 'scale-105 md:-translate-y-2' : ''}`}
              >
                {style.featured && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-wow-yellow)] text-slate-950 text-xs font-black font-display px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                    {t.parties.mostPopular}
                  </span>
                )}
                
                <h3 className="font-display font-black text-2xl text-slate-800 mt-2 text-start">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-4xl font-extrabold text-slate-900">{pkg.price}</span>
                  <span className="text-slate-500 text-sm font-bold">/ {pkg.capacity}</span>
                </div>
                
                <ul className="space-y-3.5 mt-8 flex-1 border-t pt-6 text-start">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm font-bold leading-relaxed">
                      <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`w-full mt-8 py-3 rounded-full font-display font-black text-sm transition-all duration-200 active:scale-95 ${selectedPackage === pkg.id ? 'bg-[#0f172a] text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                >
                  {selectedPackage === pkg.id ? t.parties.selectedBuilder : `${t.parties.configureCta} ${pkg.name.split(" ")[0]}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live Premium Inquiry Calculator */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 mb-20">
          <div className="text-center mb-8 border-b pb-6">
            <h2 className="text-2xl font-black font-display text-slate-800 flex items-center justify-center gap-2">
              <Gift className="w-7 h-7 text-[var(--color-wow-teal)]" /> 
              <span>{t.parties.calcTitle}</span>
            </h2>
            <p className="text-sm text-slate-500 font-bold mt-1">{t.parties.calcSub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left Column: Configuration */}
            <div className="space-y-6 text-start">
              {/* Package selector */}
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2.5">{t.parties.lblBasePkg}</label>
                <div className="grid grid-cols-3 gap-2">
                  {t.parties.packages.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      className={`p-3 rounded-2xl border text-xs sm:text-sm font-extrabold transition-all duration-200 ${selectedPackage === pkg.id ? 'border-[var(--color-wow-teal)] bg-[#0F939B]/5 text-[var(--color-wow-teal)] shadow-sm' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                      onClick={() => setSelectedPackage(pkg.id)}
                    >
                      {pkg.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Headcount */}
              <div>
                <div className="flex justify-between text-sm font-black text-slate-700 mb-2">
                  <span>{t.parties.lblKids}</span>
                  <span className="text-[var(--color-wow-teal)] font-mono">{kidsCount} {language === "ar" ? "أطفال" : "kids"}</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="50"
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--color-wow-teal)]"
                  value={kidsCount}
                  onChange={(e) => setKidsCount(parseInt(e.target.value))}
                />
              </div>

              {/* Add-ons list */}
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2.5">{t.parties.lblAddons}</label>
                <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1">
                  {t.parties.addons.map((addon) => (
                    <div 
                      key={addon.id}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer select-none transition-all duration-200 ${selectedAddons.includes(addon.id) ? 'border-[var(--color-wow-teal)] bg-[#0F939B]/5' : 'border-slate-100 bg-slate-50'}`}
                      onClick={() => toggleAddon(addon.id)}
                    >
                      <div className="flex items-center gap-2">
                        <input 
                          type="checkbox"
                          className="w-4 h-4 rounded border-slate-300 text-[var(--color-wow-teal)] focus:ring-[var(--color-wow-teal)]"
                          checked={selectedAddons.includes(addon.id)}
                          readOnly
                        />
                        <span className="text-xs font-black text-slate-700">{addon.name}</span>
                      </div>
                      <span className="text-xs sm:text-sm font-extrabold text-[var(--color-wow-teal)] whitespace-nowrap">
                        +{addon.price} {language === "ar" ? "د.أ" : "JD"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Pricing & Link Output */}
            <div className="flex flex-col justify-between p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4 text-start">
              <div className="space-y-3">
                <h4 className="font-display font-black text-slate-800 text-lg border-b pb-2">
                  {t.parties.lblSummary}
                </h4>
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>{t.parties.lblSelPkg}</span>
                  <span className="font-extrabold text-slate-800">{activePkgData.name.split(" ")[0]}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>{t.parties.lblBasePrice}</span>
                  <span className="font-extrabold text-slate-800">{activePkgData.price}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>{t.parties.lblExtraAddons}</span>
                  <span className="font-extrabold text-slate-800">{addonsTotal} {language === "ar" ? "د.أ" : "JD"}</span>
                </div>
                <div className="flex justify-between items-center text-base font-black text-slate-900 border-t pt-3">
                  <span>{t.parties.lblEstTotal}</span>
                  <span className="text-2xl text-[var(--color-wow-red)] font-extrabold">
                    {totalPrice} {language === "ar" ? "دينار" : "JD"}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200">
                <a 
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full"
                >
                  <Button className="w-full bg-[var(--color-wow-teal)] hover:bg-[#0c7a80] text-white font-bold gap-2 text-base shadow-lg shadow-[#0F939B]/20 py-4 h-auto rounded-2xl active:scale-95 transition-all">
                    {t.parties.calcCta}
                  </Button>
                </a>
                <p className="text-[10px] text-center text-slate-400 font-bold leading-relaxed">
                  {t.parties.calcNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Nursery & School Graduation Section */}
        <section className="bg-gradient-to-r from-[var(--color-wow-teal)] to-cyan-700 rounded-3xl p-8 sm:p-16 text-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-bold">
              <Award className="w-4 h-4 text-[var(--color-wow-yellow)]" />
              <span>{t.parties.gradBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display">{t.parties.gradTitle}</h2>
            <p className="text-lg text-white/95 leading-relaxed font-semibold">
              {t.parties.gradDesc}
            </p>
            <div className="flex gap-4">
              <a 
                href={`https://wa.me/962791911362?text=${encodeURIComponent(t.parties.waGradText)}`} 
                target="_blank" 
                rel="noreferrer"
              >
                <Button variant="secondary" size="lg" className="font-display font-black shadow-lg shadow-yellow-500/10">
                  {t.parties.gradCta}
                </Button>
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-3 bg-slate-200">
            <Image 
              src="/images/wow_birthday.png" 
              alt="Graduation Celebration WoW" 
              fill
              className="object-cover"
            />
          </div>
        </section>

      </div>
    </div>
  );
}
