"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SdsAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Subtle hero image settle & clean entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power2.out" } });
      if (document.querySelector(".sds-hero__bg")) {
        heroTl.fromTo(".sds-hero__bg", { scale: 1.04 }, { scale: 1, duration: 2.0 }, 0);
      }
      if (document.querySelector(".sds-hero__title-main")) {
        heroTl.from(".sds-hero__title-main", { y: 12, opacity: 0, duration: 0.55 }, 0.05);
      }
      if (document.querySelector(".sds-hero__title-accent")) {
        heroTl.from(".sds-hero__title-accent", { y: 10, opacity: 0, duration: 0.5 }, 0.15);
      }
      if (document.querySelector(".sds-hero__subtitle")) {
        heroTl.from(".sds-hero__subtitle", { opacity: 0, duration: 0.5 }, 0.25);
      }

      // Subtle section fades (no exaggerated sliding)
      [".sds-service-card", ".sds-project-card"].forEach((selector) => {
        const els = document.querySelectorAll(selector);
        if (!els.length) return;
        gsap.from(els, {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: els[0], start: "top 88%", once: true },
        });
      });

      // Verified numeric stats counter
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
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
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
