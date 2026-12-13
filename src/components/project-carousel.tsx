"use client";

import { ProjectCard } from "@/components/project-card";
import { DATA, t } from "@/data/resume";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useMemo, useSyncExternalStore } from "react";

type EmblaCarouselType = NonNullable<UseEmblaCarouselType[1]>;

/** Subscribe to Embla events without setState-in-effect. */
function useEmblaValue<T>(
  api: EmblaCarouselType | undefined,
  read: (api: EmblaCarouselType) => T,
  fallback: T
) {
  const subscribe = useCallback(
    (cb: () => void) => {
      if (!api) return () => {};
      api.on("select", cb).on("reInit", cb);
      return () => {
        api.off("select", cb).off("reInit", cb);
      };
    },
    [api]
  );
  return useSyncExternalStore(
    subscribe,
    () => (api ? read(api) : fallback),
    () => fallback
  );
}

const readSelected = (api: EmblaCarouselType) => api.selectedScrollSnap();
const readSnapCount = (api: EmblaCarouselType) => api.scrollSnapList().length;

export default function ProjectCarousel() {
  const locale = useLocale();
  const tr = useTranslations("projects");
  const reduceMotion = useReducedMotion();

  const plugins = useMemo(
    () =>
      reduceMotion
        ? []
        : [
            Autoplay({
              delay: 6000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ],
    [reduceMotion]
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true, slidesToScroll: 1 },
    plugins
  );

  const selected = useEmblaValue(emblaApi, readSelected, 0);
  const snapCount = useEmblaValue(emblaApi, readSnapCount, DATA.projects.length);
  const total = DATA.projects.length;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      emblaApi?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      emblaApi?.scrollNext();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={tr("carousel")}
      onKeyDown={onKeyDown}
      className="flex flex-col gap-5"
    >
      <div className="overflow-hidden -my-4 py-4" ref={emblaRef}>
        <ul className="flex -ml-3 touch-pan-y">
          {DATA.projects.map((project, index) => (
            <li
              key={project.title.en}
              role="group"
              aria-roledescription="slide"
              aria-label={tr("slide", { index: index + 1, total })}
              className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 pl-3"
            >
              <ProjectCard
                title={t(project.title, locale)}
                dates={project.year}
                context={t(project.context, locale)}
                description={t(project.description, locale)}
                tags={project.technologies}
                keyFigure={project.keyFigure}
                image={project.image}
                video={project.video}
                clientProject={project.clientProject}
                clientLabel={tr("clientProject")}
                placeholderLabel={tr("mediaPlaceholder")}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label={tr("previous")}
          className="flex size-9 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: snapCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={tr("goTo", { index: i + 1 })}
              aria-current={i === selected ? "true" : undefined}
              className="group flex h-6 items-center cursor-pointer"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  i === selected
                    ? "w-6 bg-primary"
                    : "w-1.5 bg-border group-hover:bg-muted-foreground"
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label={tr("next")}
          className="flex size-9 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
