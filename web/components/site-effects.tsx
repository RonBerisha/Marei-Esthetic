"use client";

/* Marei Esthetic · interactions (ported from main.js)
   GSAP (ScrollTrigger + SplitText) for motion, Lenis for smooth scroll.
   Everything still works if the visitor prefers reduced motion. */
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
  interface Window { __mareiMotion?: boolean }
}

export function SiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>("[data-header]");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const useMotion = !reduceMotion;
    window.__mareiMotion = true;
    if (!useMotion) root.classList.remove("motion");

    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: EventTarget, type: K | string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn, opts);
      cleanups.push(() => t.removeEventListener(type, fn, opts));
    };

    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ---------------- Open now (Prishtina time) ---------------- */
    (function openStatus() {
      let day: number, minutes: number;
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Belgrade", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
        }).formatToParts(new Date());
        const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
        day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
        minutes = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
      } catch {
        const d = new Date(); day = d.getDay(); minutes = d.getHours() * 60 + d.getMinutes();
      }
      const OPEN = 9 * 60 + 30, CLOSE = 18 * 60 + 30;
      const isOpen = day !== 0 && minutes >= OPEN && minutes < CLOSE;
      document.querySelectorAll(".hours tr.is-today").forEach((r) => r.classList.remove("is-today"));
      document.querySelector(`.hours tr[data-day="${day}"]`)?.classList.add("is-today");
      const label = isOpen
        ? "Hapur tani · mbyllet në 18:30"
        : `Mbyllur tani · hapet ${minutes >= CLOSE ? (day === 6 ? "të hënën" : "nesër") : day === 0 ? "të hënën" : "sot"} në 09:30`;
      document.querySelectorAll<HTMLElement>("[data-open-badge]").forEach((badge) => {
        badge.classList.toggle("is-open", isOpen);
        badge.classList.toggle("is-closed", !isOpen);
        const text = badge.querySelector("[data-open-text]");
        if (text) text.textContent = label;
      });
    })();

    /* ---------------- Smooth scroll (Lenis) ---------------- */
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (useMotion) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const headerOffset = () => (header ? header.offsetHeight : 0);
    function scrollToTarget(target: HTMLElement | 0) {
      if (lenis) {
        lenis.scrollTo(target, { offset: target === 0 ? 0 : -headerOffset() + 1, duration: 1.2 });
      } else {
        const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - headerOffset() + 1;
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }

    /* ---------------- Mobile menu ---------------- */
    const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
    const menu = document.querySelector<HTMLElement>("[data-mobile-menu]");
    function setMenu(open: boolean) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Mbyll menynë" : "Hap menynë");
      menu.hidden = !open;
      header?.classList.toggle("is-scrolled", open || window.scrollY > 10);
      if (open) lenis?.stop(); else lenis?.start();
      document.body.style.overflow = open ? "hidden" : "";
      if (open && useMotion) {
        gsap.from(menu.querySelectorAll("li, .btn"), { y: 24, opacity: 0, duration: 0.5, stagger: 0.05, ease: "power3.out" });
      }
    }
    if (toggle) on(toggle, "click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    on(document, "keydown", ((e: KeyboardEvent) => {
      if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
    }) as EventListener);

    /* ---------------- Anchor links ---------------- */
    on(document, "click", ((e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!;
      if (id.length < 2) return;
      const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      if (menu && !menu.hidden) setMenu(false);
      scrollToTarget(target);
      if (target !== 0) history.replaceState(null, "", id);
    }) as EventListener);

    /* ---------------- Header state ---------------- */
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 10);
    onScroll();
    on(window, "scroll", onScroll, { passive: true });

    /* ---------------- Lightbox ---------------- */
    const lightbox = document.querySelector<HTMLDialogElement>("[data-lightbox]");
    const lbImg = document.querySelector<HTMLImageElement>("[data-lightbox-img]");
    let lastTrigger: HTMLElement | null = null;
    document.querySelectorAll<HTMLElement>("[data-full]").forEach((btn) => {
      on(btn, "click", () => {
        if (!lightbox?.showModal || !lbImg) return;
        lastTrigger = btn;
        const img = btn.querySelector("img");
        lbImg.src = btn.dataset.full!;
        lbImg.alt = img ? img.alt : "";
        lightbox.showModal();
        lenis?.stop();
        if (useMotion) gsap.fromTo(lbImg, { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
      });
    });
    if (lightbox) {
      on(lightbox, "close", () => { lenis?.start(); lastTrigger?.focus(); });
      on(lightbox, "click", (e) => { if (e.target === lightbox) lightbox.close(); });
    }
    const lbClose = document.querySelector("[data-lightbox-close]");
    if (lbClose) on(lbClose, "click", () => lightbox?.close());

    /* ---------------- Active nav link ---------------- */
    const navLinks = [...document.querySelectorAll<HTMLAnchorElement>(".nav-list a")];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    cleanups.push(() => io.disconnect());

    /* =========================================================
       Motion (GSAP)
       ========================================================= */
    const ctx = gsap.context(() => {
      if (!useMotion) return;
      const ease = "power3.out";

      // Headings: line-masked word reveal
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const isHero = el.classList.contains("hero-title");
        SplitText.create(el, {
          type: "lines, words",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.words, {
              yPercent: 110,
              duration: isHero ? 1.1 : 0.9,
              stagger: isHero ? 0.06 : 0.04,
              ease,
              delay: isHero ? 0.15 : 0,
              scrollTrigger: isHero ? undefined : { trigger: el, start: "top 85%", once: true },
            });
          },
        });
      });

      // Classic hero intro (shown below 1025px; the orbit hero animates itself)
      const heroTl = gsap.timeline({ defaults: { ease } });
      heroTl
        .to(".hero-classic [data-reveal]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, startAt: { y: 24 } }, 0.5)
        .from(".hero-classic [data-clip]", { clipPath: "inset(100% 0% 0% 0% round 18px)", duration: 1.3, stagger: 0.15, ease: "expo.out" }, 0.2)
        .from(".hero-classic [data-clip] img", { scale: 1.25, duration: 1.6, stagger: 0.15, ease: "expo.out" }, 0.2)
        .from(".hero-classic .open-badge", { y: 20, opacity: 0, duration: 0.7 }, 1.1);

      // Generic reveals outside the hero
      gsap.utils.toArray<HTMLElement>("[data-reveal]").filter((el) => !el.closest(".hero")).forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Cards: staggered per group
      ScrollTrigger.batch("[data-card]", {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease }),
      });

      // Clip reveals outside hero
      gsap.utils.toArray<HTMLElement>("[data-clip]").filter((el) => !el.closest(".hero")).forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(100% 0% 0% 0% round 18px)",
          duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Gentle image parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, {
          yPercent: 0, ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Gallery tiles
      gsap.from(".g-item", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease,
        scrollTrigger: { trigger: "[data-gallery]", start: "top 85%", once: true },
      });

      // Counters
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count!);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = obj.v.toFixed(decimals); },
        });
      });

      // Marquee: endless, speeds up a little with scroll velocity
      const track = document.querySelector("[data-marquee]");
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = Math.min(Math.abs(self.getVelocity()) / 400, 3);
            gsap.to(loop, { timeScale: 1 + v, duration: 0.3, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
          },
        });
      }
    });

    // Layout settles once fonts and images load
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    on(window, "load", refresh);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      document.body.style.overflow = "";
    };
  }, []);

  return null;
}
