"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { LogoMark } from "@/components/section-pill";
import { DATA, t } from "@/data/resume";
import { MONTH_YEAR, monthToDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowUpRight, AwardIcon, LanguagesIcon } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

const BLUR_FADE_DELAY = 0.04;

export default function EducationSection() {
  const locale = useLocale();
  const format = useFormatter();
  const tr = useTranslations("sections");

  return (
    <div className="flex flex-col gap-10">
      <ul className="flex flex-col gap-8">
        {DATA.education.map((education, index) => (
          <li key={education.school}>
            <BlurFade delay={BLUR_FADE_DELAY * 2 + index * 0.05} inView>
              <div className="flex items-center gap-x-3 justify-between">
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  <LogoMark src={education.logoUrl} name={education.school} />
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="font-semibold leading-tight">
                      {t(education.degree, locale)}
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {education.school}, {education.location}
                    </div>
                  </div>
                </div>
                <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                  {format.dateTime(monthToDate(education.start), MONTH_YEAR)} –{" "}
                  {format.dateTime(monthToDate(education.end), MONTH_YEAR)}
                </div>
              </div>
            </BlurFade>
          </li>
        ))}
      </ul>

      <BlurFade delay={BLUR_FADE_DELAY * 4} inView>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <AwardIcon className="size-4 text-muted-foreground" aria-hidden />
          {tr("certifications")}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {DATA.certifications.map((cert) => {
            const content = (
              <>
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {cert.issuer}
                </span>
                <span>{cert.name}</span>
                {cert.href && (
                  <ArrowUpRight
                    className="size-3 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    aria-hidden
                  />
                )}
              </>
            );
            const chip = cn(
              "group flex items-center gap-2 rounded-xl border bg-card py-1 pl-1 pr-3 text-xs font-medium transition-colors",
              cert.href && "hover:bg-muted"
            );
            return (
              <li key={cert.name}>
                {cert.href ? (
                  <a href={cert.href} target="_blank" rel="noopener noreferrer" className={chip}>
                    {content}
                  </a>
                ) : (
                  <span className={chip}>{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 5} inView>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <LanguagesIcon className="size-4 text-muted-foreground" aria-hidden />
          {tr("languages")}
        </h3>
        <ul className="grid grid-cols-3 gap-2">
          {DATA.languages.map((lang) => (
            <li key={lang.name.en} className="rounded-xl border bg-card px-3 py-2">
              <div className="text-sm font-semibold">{t(lang.name, locale)}</div>
              <div className="text-xs text-muted-foreground">{t(lang.level, locale)}</div>
            </li>
          ))}
        </ul>
      </BlurFade>
    </div>
  );
}
