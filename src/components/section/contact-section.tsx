import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { getTranslations } from "next-intl/server";

const LINK =
  "text-link hover:underline underline-offset-4 rounded-sm";

export default async function ContactSection() {
  const tr = await getTranslations("contact");
  return (
    <div className="border rounded-xl p-10 relative bg-card/40">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-primary-foreground text-sm font-medium">{tr("pill")}</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden" aria-hidden>
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          color="var(--grid)"
          maxOpacity={1}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 id="contact-title" className="text-3xl font-bold tracking-tighter sm:text-5xl">{tr("title")}</h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {tr.rich("text", {
            address: DATA.contact.email,
            email: (chunks) => (
              <a href={DATA.contact.social.Email.url} className={LINK}>
                {chunks}
              </a>
            ),
            linkedin: (chunks) => (
              <a
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>
    </div>
  );
}
