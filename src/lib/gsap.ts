"use client";

// Centralized GSAP setup for client components only.
// Usage (client component):
//   import { gsap, useGSAP, registerScrollTrigger } from "@/lib/gsap";
//   const ref = useRef(null);
//   useGSAP(() => {
//     gsap.to(".box", { x: 200 });
//   }, { scope: ref });
//   // If you need ScrollTrigger:
//   // await registerScrollTrigger();
//   // gsap.to(".box", { x: 400, scrollTrigger: { trigger: ".box" } });

import gsapCore from "gsap";
import { useGSAP as useGSAPHook } from "@gsap/react";

// Register the React hook as a GSAP plugin once (recommended by GSAP docs)
// to avoid React version discrepancies.
let hookRegistered = false;
if (!hookRegistered) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  gsapCore.registerPlugin(useGSAPHook as unknown as any);
  hookRegistered = true;
}

let scrollTriggerRegistered = false;

/**
 * Dynamically load and register ScrollTrigger once on the client.
 * Call this before using any ScrollTrigger features.
 */
export async function registerScrollTrigger() {
  if (scrollTriggerRegistered) return;
  // Only attempt on the client
  if (typeof window === "undefined") return;
  const mod = await import("gsap/ScrollTrigger");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ScrollTrigger = (mod as any).ScrollTrigger ?? (mod as any).default;
  if (ScrollTrigger) {
    gsapCore.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
}

export const gsap = gsapCore;
export const useGSAP = useGSAPHook;
