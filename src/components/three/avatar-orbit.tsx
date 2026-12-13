"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js only loads in the browser, and only after the page is idle
const OrbitScene = dynamic(() => import("./orbit-scene"), { ssr: false });

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static ring shown during SSR, before the 3D scene loads, and as the fallback. */
function OrbitPoster() {
  return (
    <svg viewBox="0 0 170 170" className="size-full" aria-hidden>
      <defs>
        {/* Hide the ring's back (upper) arc where it passes behind the photo */}
        <mask id="orbit-poster-mask">
          <rect width="170" height="170" fill="white" />
          <path d="M28,85 A57,57 0 0 1 142,85 Z" fill="black" />
        </mask>
      </defs>
      <g mask="url(#orbit-poster-mask)">
        <g transform="rotate(-12 85 85)">
          <ellipse cx="85" cy="85" rx="72" ry="24" fill="none" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1" />
          <ellipse cx="85" cy="85" rx="79" ry="27" fill="none" stroke="var(--muted-foreground)" strokeOpacity="0.35" strokeWidth="0.6" />
          <circle cx="13" cy="85" r="3.6" fill="var(--foreground)" />
          <circle cx="121" cy="106" r="2.6" fill="var(--foreground)" />
          <circle cx="152" cy="80" r="2" fill="var(--foreground)" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Wraps the hero avatar with a subtle, monochrome 3D orbit:
 * a tilted ring with three spheres, slow rotation and pointer parallax.
 * Falls back to a static ring on reduced motion or without WebGL.
 */
export function AvatarOrbit({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const start = () => {
      if (hasWebGL()) setReady(true);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1200);
    return () => clearTimeout(id);
  }, [reduceMotion]);

  const show3D = ready && !reduceMotion;

  return (
    <div
      className={cn(
        "relative flex size-[150px] md:size-[190px] items-center justify-center",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
      {/* Above the photo: the scene hides its own back half (see orbit-scene) */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
        {show3D ? (
          <motion.div
            className="size-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <OrbitScene />
          </motion.div>
        ) : (
          <OrbitPoster />
        )}
      </div>
    </div>
  );
}
