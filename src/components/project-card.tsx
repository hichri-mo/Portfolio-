"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BriefcaseIcon } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useState } from "react";

interface Props {
  title: string;
  dates: string;
  context: string;
  description: string;
  tags: readonly string[];
  keyFigure: string;
  image?: string;
  video?: string;
  clientProject?: boolean;
  clientLabel: string;
  placeholderLabel: string;
  className?: string;
}

/** Placeholder media: muted panel, perspective floor grid and the project's key figure. */
function MediaPlaceholder({ keyFigure, label }: { keyFigure: string; label: string }) {
  return (
    <div className="relative w-full h-48 overflow-hidden bg-muted">
      <div className="absolute inset-x-[-50%] top-1/2 bottom-[-60%] perspective-grid" aria-hidden />
      <div
        className="absolute inset-0 bg-radial from-transparent from-40% to-muted"
        aria-hidden
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-1">
        <span className="text-3xl font-bold tracking-tighter text-foreground drop-shadow-sm">
          {keyFigure}
        </span>
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
}

function ProjectMedia({
  image,
  video,
  title,
  keyFigure,
  placeholderLabel,
}: Pick<Props, "image" | "video" | "title" | "keyFigure" | "placeholderLabel">) {
  const [error, setError] = useState(false);
  if (video) {
    return (
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        aria-label={title}
        className="w-full h-48 object-cover"
      />
    );
  }
  if (image && !error) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-48 object-cover"
        onError={() => setError(true)}
      />
    );
  }
  return <MediaPlaceholder keyFigure={keyFigure} label={placeholderLabel} />;
}

export function ProjectCard({
  title,
  dates,
  context,
  description,
  tags,
  keyFigure,
  image,
  video,
  clientProject,
  clientLabel,
  placeholderLabel,
  className,
}: Props) {
  const reduceMotion = useReducedMotion();

  // Pointer position over the card, -0.5..0.5 on each axis
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), spring);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="h-full [perspective:900px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "flex flex-col h-full border border-border rounded-xl overflow-hidden bg-card transition-shadow duration-300 hover:shadow-lift hover:ring-2 hover:ring-muted",
          className
        )}
      >
        <div className="relative shrink-0">
          <ProjectMedia
            image={image}
            video={video}
            title={title}
            keyFigure={keyFigure}
            placeholderLabel={placeholderLabel}
          />
          {clientProject && (
            <div className="absolute top-2 right-2">
              <Badge className="flex items-center gap-1.5 text-xs bg-badge text-badge-foreground hover:bg-badge">
                <BriefcaseIcon className="size-3" aria-hidden />
                {clientLabel}
              </Badge>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col gap-3 flex-1">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold leading-snug">{title}</h3>
            <p className="text-xs text-muted-foreground">
              <time>{dates}</time> · {context}
            </p>
          </div>
          <p className="text-xs flex-1 text-pretty font-sans leading-relaxed text-muted-foreground">
            {description}
          </p>
          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-1 mt-auto">
              {tags.map((tag) => (
                <li key={tag}>
                  <Badge
                    className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                    variant="outline"
                  >
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.article>
    </div>
  );
}
