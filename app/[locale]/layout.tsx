import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { isRTLLocale } from "@/lib/rtl";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}



export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    
    title: {
      default: "Test",
      template: "%s | Test",
    },
    description:
      " Next.js 16 starter. Includes TypeScript, Tailwind CSS v4, Base UI, shadcn/ui, next-intl i18n with English & ",
    keywords: [
      "Next.js",
      "Next.js starter",
      "TypeScript",
      "Tailwind CSS",
      "Base UI",
      "shadcn/ui",
      "internationalization",
      "i18n",
      "English",
      "Arabic",
      "RTL",
      "Vitest",
      "Playwright",
      "React 19",
    ],
    icons: {
      icon: "/icon.svg",
      apple: "/apple-touch-icon.png",
      shortcut: "/icon.svg",
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SA"],
  
      title: "",
      description:
        "",
     
    }
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = isRTLLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning dir={isRTL ? "rtl" : "ltr"}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} font-sans antialiased`}
        style={{
          fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-geist-sans)",
        }}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            enableColorScheme
            storageKey="nexcn-theme"
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
