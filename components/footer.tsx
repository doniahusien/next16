"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface FooterProps {
  dir?: "ltr" | "rtl";
}

export function Footer({ dir }: FooterProps) {
  const t = useTranslations();

  return (
    <footer
      className="mt-auto w-full border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
      dir={dir}
    >
      <div className="flex items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col gap-8 sm:gap-12">
        
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-2">
                <Link
                  href="/"
                  className="fit-content flex items-center gap-2 transition-opacity hover:opacity-80"
                >
                  <Image
                    className="dark:invert"
                    src="/nexcn.svg" 
                    alt="Nexcn logo" 
                    width={32}
                    height={32}
                    style={{ width: "32px", height: "32px" }}
                  />
                  <span className="text-lg font-semibold text-black dark:text-white">
                    Test
                  </span>
                </Link>
               
              </div>


              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-black dark:text-white">
                  {t("footer.links.social")}
                </h3>
              
              </div>
            </div>

           
          </div>
        </div>
      </div>
    </footer>
  );
}
