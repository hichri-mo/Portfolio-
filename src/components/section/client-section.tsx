"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { SectionPill } from "@/components/section-pill";
import { Badge } from "@/components/ui/badge";
import { DATA, t } from "@/data/resume";
import { monthToDate } from "@/lib/format";
import { CheckIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

export default function ClientSection() {
  const locale = useLocale();
  const format = useFormatter();
  const tr = useTranslations("client");
  const reduceMotion = useReducedMotion();
  const c = DATA.currentClient;

  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <BlurFade inView className="flex flex-col gap-y-4 items-center justify-center">
        <SectionPill label={tr("pill")} />
        <div className="flex flex-col gap-y-3 items-center justify-center text-center">
          <h2 id="client-title" className="text-3xl font-bold tracking-tighter sm:text-4xl">{tr("title")}</h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed text-balance">
            {tr("subtitle", {
              date: format.dateTime(monthToDate(c.since), { month: "long", year: "numeric" }),
              via: c.via,
              client: c.client,
              country: t(c.country, locale),
            })}
          </p>
        </div>
      </BlurFade>

      <BlurFade inView delay={0.08}>
        <div className="relative overflow-hidden rounded-xl border bg-card p-6 sm:p-8">
          <BorderBeam size={120} duration={10} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full border bg-muted text-sm font-bold ring-2 ring-border">
                {c.client[0]}
              </div>
              <div>
                <div className="font-semibold leading-tight">
                  {c.client} · {t(c.country, locale)}
                </div>
                <div className="text-xs text-muted-foreground">{t(c.domain, locale)}</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/40" />
                <span className="relative inline-flex size-2 rounded-full bg-foreground" />
              </span>
              {tr("live")}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-3 border-y py-5">
            {c.stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1 text-center">
                <dt className="sr-only">{t(stat.label, locale)}</dt>
                <dd className="text-2xl font-bold tracking-tighter sm:text-3xl">
                  {stat.prefix}
                  <NumberTicker value={stat.value} delay={0.15 * i} />
                  {stat.suffix}
                </dd>
                <dd aria-hidden className="text-[11px] leading-tight text-muted-foreground text-balance">
                  {t(stat.label, locale)}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.projects.map((project, i) => (
              <motion.div
                key={i}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.1 * i, ease: "easeOut" }}
                className="flex flex-col gap-3 rounded-xl border bg-background p-4 transition-shadow hover:shadow-lift"
              >
                <h3 className="font-semibold">
                  {typeof project.name === "string" ? project.name : t(project.name, locale)}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t(project.summary, locale)}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {project.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs">
                      <CheckIcon className="mt-0.5 size-3.5 flex-none text-muted-foreground" aria-hidden />
                      <span>{t(h, locale)}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-1 pt-1" aria-label={tr("stack")}>
                  {project.stack.map((s) => (
                    <li key={s}>
                      <Badge variant="outline" className="h-6 px-2 text-[11px] font-medium">
                        {s}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </BlurFade>
    </div>
  );
}
