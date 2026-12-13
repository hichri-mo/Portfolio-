"use client";

import { cn } from "@/lib/utils";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useLocale } from "next-intl";
import { useEffect, useRef } from "react";

/** Magic UI NumberTicker: counts up to `value` when scrolled into view. */
export function NumberTicker({
  value,
  className,
  delay = 0,
}: {
  value: number;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(reduceMotion ? value : 0);
  const spring = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!isInView) return;
    const id = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(id);
  }, [motionValue, isInView, delay, value]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) {
          ref.current.textContent = Intl.NumberFormat(locale).format(Math.round(latest));
        }
      }),
    [spring, locale]
  );

  // SSR renders the final value so the number is correct without JS
  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {Intl.NumberFormat(locale).format(value)}
    </span>
  );
}
