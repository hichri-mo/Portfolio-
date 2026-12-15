import { DATA } from "@/data/resume";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: DATA.name,
  alternates: { canonical: `${DATA.url}/${routing.defaultLocale}/` },
};

// A static host cannot redirect by language, so the browser does it:
// last language chosen (next-intl cookie), then browser languages, then the default.
const redirectScript = `(function () {
  var locales = ${JSON.stringify(routing.locales)};
  var cookie = document.cookie.match(/(?:^|; )NEXT_LOCALE=([^;]+)/);
  var wanted = (cookie ? [cookie[1]] : []).concat(navigator.languages || [navigator.language]);
  var locale = ${JSON.stringify(routing.defaultLocale)};
  for (var i = 0; i < wanted.length; i++) {
    var code = String(wanted[i]).slice(0, 2).toLowerCase();
    if (locales.indexOf(code) !== -1) { locale = code; break; }
  }
  location.replace("/" + locale + "/" + location.search + location.hash);
})();`;

export default function RootPage() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <Link href="/en/">English</Link> · <Link href="/fr/">Français</Link>
      </noscript>
    </main>
  );
}
