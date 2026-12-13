"use client";

import { LogoMark } from "@/components/section-pill";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA, t } from "@/data/resume";
import { MONTH_YEAR, monthToDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

export default function WorkSection() {
  const locale = useLocale();
  const format = useFormatter();
  const tr = useTranslations("work");

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={DATA.work[0]?.company}
      className="w-full grid gap-6"
    >
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger
            aria-label={tr("toggle", { company: work.company })}
            className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden"
          >
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <LogoMark src={work.logoUrl} name={work.company} />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    {work.company}
                    <span className="relative inline-flex items-center w-3.5 h-3.5" aria-hidden>
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {t(work.title, locale)} · {work.location}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span>
                  {format.dateTime(monthToDate(work.start), MONTH_YEAR)} –{" "}
                  {work.end
                    ? format.dateTime(monthToDate(work.end), MONTH_YEAR)
                    : tr("present")}
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-13 text-xs sm:text-sm text-muted-foreground">
            {work.client && (
              <p className="mb-2 font-medium text-foreground/80">{t(work.client, locale)}</p>
            )}
            <ul className="list-disc space-y-1.5 pl-4 marker:text-border">
              {work.bullets.map((b, i) => (
                <li key={i}>{t(b, locale)}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
