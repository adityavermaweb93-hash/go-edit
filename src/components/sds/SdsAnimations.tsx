"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SdsAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      // 1. Hero smooth background zoom
      const heroBg = document.querySelector(".sds-hero__bg");
      if (heroBg) {
        gsap.fromTo(
          heroBg,
          { scale: 1.07 },
          { scale: 1.0, duration: 2.4, ease: "power2.out" }
        );

        // Subtle parallax on desktop scroll
        if (isDesktop) {
          gsap.to(heroBg, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: ".sds-hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      // 2. Subtle upward settle on section elements (never hides at opacity: 0)
      document.querySelectorAll(".sds-reveal").forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 3. Verified numeric statistics counters
      document.querySelectorAll(".sds-stat-num").forEach((el) => {
        const raw = (el.textContent || "").trim();
        const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
        if (!match) return;

        const target = parseFloat(match[1]);
        const suffix = match[2] || "";
        const isFloat = match[1].includes(".");
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent =
              (isFloat ? counter.val.toFixed(1) : Math.round(counter.val)) + suffix;
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
