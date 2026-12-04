"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SdsAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Subtle hero image settle (never hides text at opacity: 0)
      if (document.querySelector(".sds-hero__bg")) {
        gsap.fromTo(
          ".sds-hero__bg",
          { scale: 1.04 },
          { scale: 1, duration: 1.8, ease: "power2.out" }
        );
      }

      // Subtle upward settle on cards without opacity: 0 so nothing ever appears blank
      [".sds-service-card", ".sds-project-card"].forEach((selector) => {
        const els = document.querySelectorAll(selector);
        if (!els.length) return;
        gsap.from(els, {
          y: 14,
          duration: 0.45,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: els[0],
            start: "top 95%",
            once: true,
          },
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
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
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
