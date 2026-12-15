import FaqChat from "@/components/faq-chat";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import TopControls from "@/components/top-controls";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA, t } from "@/data/resume";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { notFound } from "next/navigation";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Only /en and /fr exist
export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const tr = await getTranslations({ locale, namespace: "meta" });

  const image = { url: `/${locale}/og.png`, width: 1200, height: 630, alt: DATA.name };

  return {
    metadataBase: new URL(DATA.url),
    title: { default: tr("title"), template: `%s | ${DATA.name}` },
    description: tr("description"),
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        en: "/en/",
        fr: "/fr/",
        "x-default": "/en/",
      },
    },
    openGraph: {
      title: tr("title"),
      description: tr("description"),
      url: `/${locale}/`,
      siteName: DATA.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      type: "profile",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: tr("title"),
      description: tr("description"),
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const tr = await getTranslations({ locale, namespace: "a11y" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: DATA.name,
    jobTitle: t(DATA.role, locale),
    email: `mailto:${DATA.contact.email}`,
    url: `${DATA.url}/${locale}/`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tunis",
      addressCountry: "TN",
    },
    sameAs: [DATA.contact.social.LinkedIn.url, DATA.contact.social.GitHub.url],
    knowsLanguage: ["ar", "fr", "en"],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <TooltipProvider delayDuration={0}>
              <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                {tr("skip")}
              </a>
              <div
                aria-hidden
                className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0"
              >
                <FlickeringGrid
                  className="h-full w-full"
                  squareSize={2}
                  gridGap={2}
                  color="var(--grid)"
                  maxOpacity={1}
                  style={{
                    maskImage: "linear-gradient(to bottom, black, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black, transparent)",
                  }}
                />
              </div>
              <TopControls />
              <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
                {children}
              </div>
              <Navbar />
              <FaqChat />
            </TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
