"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { motion, useReducedMotion } from "motion/react";

const BLUR_FADE_DELAY = 0.04;

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();
  return (
    <ul className="flex flex-wrap gap-2">
      {DATA.skills.map((skill, id) => (
        <li key={skill.name}>
          <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.025} inView>
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2 hover:shadow-lift hover:border-foreground/20 transition-[box-shadow,border-color]"
            >
              {skill.icon && (
                <skill.icon className="size-4 rounded overflow-hidden object-contain" />
              )}
              <span className="text-foreground text-sm font-medium">{skill.name}</span>
            </motion.div>
          </BlurFade>
        </li>
      ))}
    </ul>
  );
}
