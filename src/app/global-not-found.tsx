import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Home } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

// One 404.html serves every URL: it holds both languages and shows French under /fr
const langScript = `if (/^\\/fr(\\/|$)/.test(location.pathname)) document.documentElement.lang = "fr";`;

export default async function GlobalNotFound() {
  const versions = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      tr: await getTranslations({ locale, namespace: "notFound" }),
    }))
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          GeistSans.variable,
          GeistMono.variable
        )}
      >
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="min-h-screen flex items-center justify-center p-8">
            {versions.map(({ locale, tr }) => (
              <div
                key={locale}
                lang={locale}
                className={cn(
                  "flex-col items-center text-center max-w-md relative",
                  locale === "fr" ? "hidden [html[lang=fr]_&]:flex" : "flex [html[lang=fr]_&]:hidden"
                )}
              >
                <p
                  aria-hidden
                  className="text-[200px] font-semibold font-mono bg-linear-to-b from-primary/30 to-secondary/10 text-transparent bg-clip-text absolute -top-40 left-1/2 -translate-x-1/2 mask-[linear-gradient(to_bottom,black,black_20%,transparent_80%)] tracking-tighter"
                >
                  404
                </p>
                <h1 className="text-4xl tracking-tight font-semibold text-foreground mb-2">
                  {tr("title")}
                </h1>
                <p className="text-muted-foreground mb-8 text-balance tracking-tight font-medium">
                  {tr("text")}
                </p>
                <Button asChild variant="outline" className="gap-2 cursor-pointer">
                  <a href={`/${locale}/`}>
                    <Home className="h-4 w-4" aria-hidden />
                    {tr("home")}
                  </a>
                </Button>
              </div>
            ))}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
