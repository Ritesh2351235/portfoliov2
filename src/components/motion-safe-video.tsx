"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/**
 * Looping, muted demo video that only plays when the visitor allows motion.
 * Starts paused on the poster (also during SSR) and begins playing once the
 * client confirms Reduce Motion is off.
 */
export function MotionSafeVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduceMotion === false) video.play().catch(() => {});
    else video.pause();
  }, [reduceMotion]);

  return <video ref={ref} {...props} loop muted playsInline preload={reduceMotion ? "none" : "auto"} />;
}
