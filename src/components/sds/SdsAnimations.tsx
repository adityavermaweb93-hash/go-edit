"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SdsAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      // 1. Hero Entrance Timeline
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (document.querySelector(".sds-hero__bg")) {
        heroTl.fromTo(
          ".sds-hero__bg",
          { scale: 1.08 },
          { scale: 1, duration: 2.6, ease: "power2.out" },
          0
        );
      }
      if (document.querySelector(".sds-hero__title-main")) {
        heroTl.from(".sds-hero__title-main", { y: 30, opacity: 0, duration: 0.85 }, 0.1);
      }
      if (document.querySelector(".sds-hero__title-accent")) {
        heroTl.from(".sds-hero__title-accent", { y: 26, opacity: 0, duration: 0.8 }, 0.28);
      }
      if (document.querySelector(".sds-hero__subtitle")) {
        heroTl.from(".sds-hero__subtitle", { y: 18, opacity: 0, duration: 0.6 }, 0.45);
      }
      if (document.querySelectorAll(".sds-hero__actions > *").length) {
        heroTl.from(
          ".sds-hero__actions > *",
          { y: 16, opacity: 0, duration: 0.5, stagger: 0.12 },
          0.6
        );
      }

      // 2. About Section
      if (document.querySelector("#about")) {
        gsap.from("#about .sds-about-media", {
          x: isMobile ? 0 : 36,
          y: isMobile ? 20 : 0,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: "#about", start: "top 82%", once: true },
        });
        gsap.from("#about .sds-about-copy > *", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: "#about", start: "top 82%", once: true },
        });
      }

      // 3. Services
      if (document.querySelectorAll(".sds-service-card").length) {
        gsap.from(".sds-service-card", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: "#services", start: "top 80%", once: true },
        });
      }

      // 4. Why Choose Us
      if (document.querySelectorAll(".sds-pillar-card").length) {
        gsap.from(".sds-pillar-card", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: { trigger: "#why-us", start: "top 80%", once: true },
        });
      }

      // 5. Projects
      if (document.querySelectorAll(".sds-project-card").length) {
        gsap.from(".sds-project-card", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: "#projects", start: "top 80%", once: true },
        });
      }

      // 6. Animated Statistics Counter (verified numeric values only)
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
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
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
