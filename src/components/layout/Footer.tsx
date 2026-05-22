"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.activities, href: "/activities" },
    { name: t.nav.pricing, href: "/pricing" },
    { name: t.nav.parties, href: "/parties" },
    { name: t.nav.cafe, href: "/cafe" },
    { name: t.nav.visit, href: "/visit" },
  ];

  return (
    <footer className="bg-[#0f172a] text-gray-300 border-t-8 border-[var(--color-wow-teal)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="World of Wonders Amman Logo" 
                width={56} 
                height={56} 
                className="object-contain"
              />
              <span className="font-display text-2xl font-black text-white tracking-tight">
                World of <span className="text-[var(--color-wow-yellow)]">Wonders</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed font-semibold max-w-sm">
              {t.footer.desc}
            </p>
            {/* Social handles */}
            <div className="flex space-x-4 rtl:space-x-reverse">
              {/* Facebook */}
              <a 
                href="https://facebook.com/worldofwonders_jo" 
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-800 text-gray-400 hover:text-[var(--color-wow-yellow)] hover:bg-slate-700 transition-all active:scale-95"
              >
                <span className="sr-only">Facebook</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              {/* Instagram */}
              <a 
                href="https://instagram.com/worldofwonders_jo" 
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-800 text-gray-400 hover:text-[var(--color-wow-yellow)] hover:bg-slate-700 transition-all active:scale-95"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links Column */}
          <div className="col-span-1 md:col-span-3 space-y-6">
            <h3 className="font-display text-lg font-bold text-white border-b border-slate-800 pb-2">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 font-semibold text-sm">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Us Column */}
          <div className="col-span-1 md:col-span-4 space-y-6">
            <h3 className="font-display text-lg font-bold text-white border-b border-slate-800 pb-2">
              {t.footer.contactUs}
            </h3>
            <ul className="space-y-4 font-semibold text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--color-wow-teal)] flex-shrink-0 mt-0.5" />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--color-wow-teal)] flex-shrink-0" />
                <a 
                  href={`https://wa.me/962791911362?text=${encodeURIComponent(
                    t.nav.toggleLang === "English"
                      ? "مرحباً وورلد أوف وندرز عمان! أود الاستفسار بخصوص زيارة المركز."
                      : "Hello WoW Amman! I have a question about visiting."
                  )}`}
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  {t.footer.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--color-wow-teal)] flex-shrink-0" />
                <a href={`mailto:${t.footer.email}`} className="hover:text-white transition-colors">
                  {t.footer.email}
                </a>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-gray-500 font-semibold leading-relaxed">
          <p>&copy; {new Date().getFullYear()} World of Wonders (WoW) Amman. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
