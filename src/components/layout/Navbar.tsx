"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t, isRtl, mounted } = useLanguage();

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.activities, href: "/activities" },
    { name: t.nav.pricing, href: "/pricing" },
    { name: t.nav.parties, href: "/parties" },
    { name: t.nav.cafe, href: "/cafe" },
    { name: t.nav.visit, href: "/visit" },
  ];

  const waContactLink = `https://wa.me/962791911362?text=${encodeURIComponent(
    language === "ar"
      ? "مرحباً وورلد أوف وندرز عمان! أود الاستفسار عن باقات اللعب أو حجز تذكرة."
      : "Hello WoW Amman! I would like to inquire about booking a visit or play passes."
  )}`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo & Brand Name */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="World of Wonders Amman Logo" 
                width={52} 
                height={52} 
                className="object-contain transform hover:rotate-6 transition-transform duration-300"
                priority
              />
              <span className="font-display text-xl sm:text-2xl font-black text-[var(--color-wow-teal)] tracking-tight">
                World of <span className="text-[var(--color-wow-yellow)]">Wonders</span>
              </span>
            </Link>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden lg:block">
            <div className="flex items-baseline space-x-1 xl:space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-display text-sm xl:text-base font-bold text-slate-600 hover:text-[var(--color-wow-teal)] transition-colors px-2 py-1 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Desktop Call to Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:border-[var(--color-wow-teal)] hover:bg-slate-50 text-sm font-extrabold text-slate-700 hover:text-[var(--color-wow-teal)] transition-all active:scale-95 duration-200"
            >
              <Globe className="w-4 h-4" />
              <span>{t.nav.toggleLang}</span>
            </button>

            {/* WhatsApp CTA */}
            <a 
              href={waContactLink} 
              target="_blank" 
              rel="noreferrer"
            >
              <Button className="font-bold flex items-center gap-2 py-2.5 h-auto text-sm">
                <span>{t.nav.contactBtn}</span>
              </Button>
            </a>
          </div>
          
          {/* Mobile Menu Icon */}
          <div className="-mr-2 flex lg:hidden items-center gap-2">
            {/* Language Switcher for mobile next to trigger */}
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-black text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{mounted ? (language === "en" ? "العربية" : "EN") : "العربية"}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white shadow-inner">
          <div className="space-y-1 px-2 pb-5 pt-3 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block rounded-xl px-4 py-3 font-display text-base font-bold text-slate-700 hover:bg-slate-50 hover:text-[var(--color-wow-teal)] transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Drawer CTAs */}
            <div className="px-4 pt-3 border-t border-slate-50 space-y-3">
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-full border border-slate-200 font-extrabold text-sm text-slate-700 bg-slate-50 active:bg-slate-100"
              >
                <Globe className="w-4 h-4 text-[var(--color-wow-teal)]" />
                <span>{t.nav.toggleLang}</span>
              </button>
              
              <a 
                href={waContactLink} 
                target="_blank" 
                rel="noreferrer"
                className="block w-full"
                onClick={() => setIsOpen(false)}
              >
                <Button className="w-full font-bold flex items-center justify-center gap-2 py-3 h-auto text-sm">
                  <span>{t.nav.contactBtn}</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
