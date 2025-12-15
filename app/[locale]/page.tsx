"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { isRTLLocale } from "@/lib/rtl";
import { ModeToggle } from "@/components/mode-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { Footer } from "@/components/footer";

export default function Home() {
  const locale = useLocale();
  const t = useTranslations();
  const isRTL = isRTLLocale(locale);


  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
  

      <nav
        className="w-full border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="flex items-center justify-center px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex w-full max-w-4xl items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
Test
            
            </Link>
           

            <div
              className={`hidden gap-2 md:flex ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <LanguageToggle />
              <ModeToggle />
            </div>
          </div>
        </div>
      </nav>

      <Footer dir={isRTL ? "rtl" : "ltr"} />
    </div>
  );
}
