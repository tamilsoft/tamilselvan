"use client";

/**
 * Everything that runs in the browser: effects, the home slider, the chapter
 * menu, Albus. Server-rendered pages import these by name.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import Swiper from "swiper";
import { fullpage, startAlbus, type AlbusConfig } from "@/lib/albus";

/* ======================================================================
   ContentProtection
   ====================================================================== */

/**
 * Content protection: deters casual copying of the portfolio work.
 *
 * Honestly stated, this raises the effort bar for a casual visitor and is not a
 * security control. view-source:, curl, the DevTools menu, Save Page,
 * print-to-PDF and disabling JS all bypass it, and every image has already been
 * downloaded. Configure it through the two lists below.
 */

/** Text inside these stays selectable. Contact details stay copyable on purpose. */
const SELECTABLE =
  '.vlt-navbar-contacts, .vlt-offcanvas-menu__copyright, a[href^="mailto:"], a[href^="tel:"], [data-selectable]';

/** Right-click stays available on form fields, or paste and spellcheck break. */
const CONTEXT_ALLOWED = 'input, textarea, select, [contenteditable="true"]';

function isAllowed(target: EventTarget | null, selector: string) {
  return selector !== "" && target instanceof Element && target.closest(selector) !== null;
}

export function ContentProtection() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      if (!isAllowed(e.target, CONTEXT_ALLOWED)) e.preventDefault();
    };
    const onSelectOrCopy = (e: Event) => {
      if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) return;
      e.preventDefault();
    };
    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof Element && e.target.matches("img")) e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (isAllowed(e.target, CONTEXT_ALLOWED)) return;
      const key = (e.key || "").toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (key === "f12") return e.preventDefault();
      if (ctrl && e.shiftKey && ["i", "j", "c"].includes(key)) return e.preventDefault();
      if (ctrl && ["u", "s", "a", "p", "c"].includes(key)) e.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("selectstart", onSelectOrCopy);
    document.addEventListener("copy", onSelectOrCopy);
    document.addEventListener("cut", onSelectOrCopy);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);
    document.documentElement.classList.add("is-protected");

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("selectstart", onSelectOrCopy);
      document.removeEventListener("copy", onSelectOrCopy);
      document.removeEventListener("cut", onSelectOrCopy);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("is-protected");
    };
  }, []);

  return null;
}

/* ======================================================================
   CurrentYear
   ====================================================================== */

const subscribeYear = () => () => {};

/** The current year, read in the browser so a cached page never shows a stale one. */
export function CurrentYear({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(subscribeYear, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}

/* ======================================================================
   Greeting
   ====================================================================== */

type Part = { word: string; night: boolean };

const subscribeClock = () => () => {};
const DEFAULT_GREETING: Part = { word: "Hello", night: false };
let cachedGreeting: Part | null = null;

/** Good morning / afternoon / evening, by the visitor's own clock. */
function readGreeting(): Part {
  if (cachedGreeting) return cachedGreeting;
  const h = new Date().getHours();
  const word = h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : "Good evening";
  cachedGreeting = { word, night: h < 6 || h >= 18 };
  return cachedGreeting;
}

/** "Good evening from Bangalore", with a sun or a moon. */
export function Greeting() {
  const { word, night } = useSyncExternalStore(subscribeClock, readGreeting, () => DEFAULT_GREETING);
  return (
    <p className="px-greet" data-px="greet">
      <span className={`px-greet__icon ${night ? "px-greet__icon--moon" : "px-greet__icon--sun"}`} aria-hidden="true">
        <svg className="px-greet__sun" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
          <g className="px-greet__rays">
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </g>
        </svg>{" "}
        <svg className="px-greet__moon" viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" fill="currentColor" />
          <path className="px-greet__star" d="M17.5 3.2l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="currentColor" />
        </svg>
      </span>{" "}
      <span className="px-greet__text">{word}</span> <span className="px-greet__from">from Bangalore</span>
    </p>
  );
}

/* ======================================================================
   FullpageSlider
   ====================================================================== */

type Props = {
  /** Slide names in order; each matches a section's data-anchor. */
  anchors: string[];
  /** ms before a move counts as finished (the slide itself eases over 1s in CSS). */
  speed?: number;
  children: React.ReactNode;
};

/** How long after a move new wheel input is ignored. */
const QUIET_MS = 600;

const lead0 = (n: number) => `0${n}`.slice(-2);

/**
 * The home page's stacked, full-screen slides: each wheel flick, swipe or
 * arrow key slides the next section up over the current one. A section with
 * more content than fits scrolls inside itself first, and only hands over to
 * the next slide once it reaches its top or bottom edge.
 *
 * Replaces jQuery pagePiling + the theme's controller, keeping its classes
 * (pp-section, pp-easing, active, pp-viewing-*) so the CSS is unchanged.
 */
export function FullpageSlider({ anchors, speed = 800, children }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLUListElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const html = document.documentElement;
    const body = document.body;
    const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > .vlt-section"));
    const navbar = document.querySelector<HTMLElement>(".vlt-navbar");
    const menuItems = () =>
      Array.from(document.querySelectorAll<HTMLElement>(".vlt-offcanvas-menu ul.sf-menu li[data-menuanchor]"));
    const bullets = Array.from(progressRef.current!.querySelectorAll<HTMLElement>("li"));
    const numbers = numbersRef.current!;

    let active = 0;
    let lastMove = 0;
    let wheelLog: number[] = [];
    let lastWheel = 0;

    // ---- Setup -------------------------------------------------------
    const prevOverflow = [html.style.overflow, body.style.overflow];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    root.style.touchAction = "none";
    sections.forEach((s, i) => {
      s.classList.add("pp-section");
      s.style.zIndex = String(sections.length - i);
    });

    const indexOf = (anchor: string) => anchors.indexOf(anchor);
    const setTranslate = (s: HTMLElement, y: "0" | "-100%", eased: boolean) => {
      s.classList.toggle("pp-easing", eased);
      s.style.transform = `translate3d(0px, ${y === "0" ? "0px" : "-100%"}, 0px)`;
    };

    const syncNavbar = () => {
      const scrolled = (sections[active]?.scrollTop ?? 0) > 0;
      navbar?.classList.toggle("vlt-navbar--solid", scrolled);
    };

    // Light/dark header follows the slide's background.
    const syncBrightness = () => {
      const b = sections[active].dataset.brightness;
      if (b !== "light" && b !== "dark") return;
      html.classList.remove(b === "light" ? "is-light" : "is-dark");
      html.classList.add(b === "light" ? "is-dark" : "is-light");
    };

    const syncNumbers = () => {
      if (active === 0) {
        numbers.innerHTML =
          '<a href="#" aria-label="Next section"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg></a>';
      } else {
        numbers.textContent = lead0(active + 1);
      }
    };

    const syncMenus = () => {
      const anchor = anchors[active];
      for (const li of [...bullets, ...menuItems()]) {
        li.classList.toggle("active", li.dataset.menuanchor === anchor);
      }
    };

    const syncBodyClass = () => {
      body.classList.forEach((c) => c.startsWith("pp-viewing-") && body.classList.remove(c));
      body.classList.add(`pp-viewing-${anchors[active]}`);
    };

    // Animated blocks replay their entrance each time their slide shows.
    const replayBlocks = () => {
      root.querySelectorAll<HTMLElement>(".vlt-animated-block").forEach((b) => {
        b.classList.remove("animated");
        if (b.closest(".vlt-section")?.classList.contains("active")) b.classList.add("animated");
      });
      window.dispatchEvent(new CustomEvent("vlt:change-slide", { detail: { anchor: anchors[active] } }));
    };

    const afterLoad = () => {
      bullets.forEach((li, i) => li.classList.toggle("prev", i < active));
      syncNavbar();
    };

    // ---- Moving ------------------------------------------------------
    const moveToIndex = (dest: number, animated = true) => {
      if (dest < 0 || dest >= sections.length || dest === active) return;
      const from = active;
      const down = dest > from;
      active = dest;
      lastMove = Date.now();
      sections.forEach((s, i) => s.classList.toggle("active", i === dest));
      if (down) {
        // The current slide and any between slide up and away.
        for (let i = from; i < dest; i++) setTranslate(sections[i], "-100%", animated);
        bullets.forEach((li, i) => i < dest && li.classList.add("prev"));
      } else {
        // Slides between come back down over the destination.
        for (let i = dest; i < from; i++) setTranslate(sections[i], "0", animated);
        bullets.forEach((li, i) => i >= dest && li.classList.remove("prev"));
      }
      syncBrightness();
      syncNumbers();
      syncMenus();
      syncBodyClass();
      replayBlocks();
      if (location.hash !== `#${anchors[dest]}`) history.pushState(null, "", `#${anchors[dest]}`);
      window.setTimeout(afterLoad, animated ? speed : 0);
    };

    const isMoving = () => Date.now() - lastMove < QUIET_MS + speed;
    const atEdge = (s: HTMLElement, dir: "up" | "down") =>
      dir === "up" ? s.scrollTop <= 0 : s.scrollTop + 1 + s.clientHeight >= s.scrollHeight;

    /** Move one slide, unless the slide still has content to scroll that way. */
    const step = (dir: "up" | "down") => {
      const s = sections[active];
      if (s.classList.contains("pp-scrollable") && !atEdge(s, dir)) return;
      moveToIndex(active + (dir === "down" ? 1 : -1));
    };

    // ---- Wheel: average recent deltas so trackpad inertia doesn't skip slides.
    const avg = (n: number) => {
      const tail = wheelLog.slice(Math.max(wheelLog.length - n, 1));
      return Math.ceil(tail.reduce((a, b) => a + b, 0) / n);
    };
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const delta = -e.deltaY;
      if (wheelLog.length > 149) wheelLog.shift();
      wheelLog.push(Math.abs(delta));
      if (now - lastWheel > 200) wheelLog = [];
      lastWheel = now;
      if (isMoving()) return;
      if (avg(10) >= avg(70)) {
        if (delta < 0) step("down");
        else if (delta > 0) step("up");
      }
    };

    // ---- Touch: a swipe longer than 5% of the screen moves a slide.
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].pageY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isMoving()) return;
      const y = e.touches[0].pageY;
      if (Math.abs(touchY - y) > (root.clientHeight / 100) * 5) {
        step(touchY > y ? "down" : "up");
      }
    };

    // ---- Keyboard: arrows, Page Up/Down, Home, End.
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (isMoving()) return;
      switch (e.key) {
        case "ArrowUp":
        case "PageUp":
          step("up");
          break;
        case "ArrowDown":
        case "PageDown":
          step("down");
          break;
        case "Home":
          moveToIndex(0);
          break;
        case "End":
          moveToIndex(sections.length - 1);
          break;
      }
    };

    // ---- Links to #Anchor, and back/forward.
    const onHash = () => {
      const i = indexOf(decodeURIComponent(location.hash.slice(1)));
      if (i >= 0) moveToIndex(i);
    };

    const onNumbersClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a")) {
        e.preventDefault();
        moveToIndex(active + 1);
      }
    };

    const onSectionScroll = (e: Event) => {
      if (e.currentTarget === sections[active]) syncNavbar();
    };

    // ---- Start: open at the slide in the URL, if any.
    const start = Math.max(0, indexOf(decodeURIComponent(location.hash.slice(1))));
    active = start;
    sections.forEach((s, i) => {
      s.classList.toggle("active", i === start);
      if (i < start) setTranslate(s, "-100%", false);
    });
    bullets[0]?.classList.add("active");
    progressRef.current!.classList.add("is-show");
    syncBrightness();
    syncNumbers();
    // Like pagePiling: the menu marks a slide only once the visitor moves (or opens a #link).
    if (start > 0) syncMenus();
    syncBodyClass();
    replayBlocks();
    afterLoad();

    root.addEventListener("wheel", onWheel, { passive: true });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    numbers.addEventListener("click", onNumbersClick);
    sections.forEach((s) => s.addEventListener("scroll", onSectionScroll, { passive: true }));

    const unregister = fullpage.register({
      moveTo: (anchor) => {
        const i = indexOf(anchor);
        if (i >= 0) moveToIndex(i);
      },
      moveDown: () => moveToIndex(active + 1),
    });

    return () => {
      unregister();
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      numbers.removeEventListener("click", onNumbersClick);
      sections.forEach((s) => s.removeEventListener("scroll", onSectionScroll));
      html.style.overflow = prevOverflow[0];
      body.style.overflow = prevOverflow[1];
    };
  }, [anchors, speed]);

  return (
    <div className="vlt-fullpage-slider" ref={rootRef}>
      {children}
      {/* Progress Bar */}
      <ul className="vlt-fullpage-slider-progress-bar" ref={progressRef}>
        {anchors.map((a) => (
          <li key={a} data-menuanchor={a}></li>
        ))}
      </ul>
      {/* Numbers */}
      <div className="vlt-fullpage-slider-numbers" ref={numbersRef}></div>
    </div>
  );
}

/* ======================================================================
   OffcanvasMenu
   ====================================================================== */

const NAV = [
  ["Home", "Home"],
  ["About", "About"],
  ["Work", "Selected Works"],
  ["Experience", "Experience"],
  ["Tools", "Expertise"],
  ["Capabilities", "Capabilities"],
  ["Education", "Education"],
  ["Contact", "Contact"],
] as const;

const EASE = "power2.out";

/**
 * The slide-in menu from the right, with the dimmed overlay behind it.
 * Opened by any .js-offcanvas-menu-open button (the header burger); closed by
 * its own X, the overlay, Escape, or picking a slide.
 */
export function OffcanvasMenu() {
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const isOpen = useRef(false);

  const parts = () => {
    const menu = menuRef.current!;
    return {
      menu,
      overlay: overlayRef.current!,
      items: menu.querySelectorAll("ul.sf-menu > li"),
      header: menu.querySelector(".vlt-offcanvas-menu__header"),
      footer: menu.querySelectorAll(".vlt-offcanvas-menu__footer > div"),
    };
  };

  const open = useCallback(() => {
    if (isOpen.current) return;
    isOpen.current = true;
    const { menu, overlay, items, header, footer } = parts();
    gsap
      .timeline({ defaults: { ease: EASE } })
      .set(document.documentElement, { overflow: "hidden" })
      .to(overlay, { duration: 0.3, autoAlpha: 1 })
      .fromTo(menu, { x: "100%" }, { duration: 0.6, x: 0, visibility: "visible" }, "-=.3")
      .fromTo(header, { x: 50, autoAlpha: 0 }, { duration: 0.3, x: 0, autoAlpha: 1 }, "-=.3")
      .fromTo(items, { x: 50, autoAlpha: 0 }, { duration: 0.3, x: 0, autoAlpha: 1, stagger: { each: 0.1, from: "start" } }, "-=.15")
      .fromTo(footer, { x: 50, autoAlpha: 0 }, { duration: 0.3, x: 0, autoAlpha: 1, stagger: { each: 0.1, from: "start" } }, "-=.15");
  }, []);

  const close = useCallback(() => {
    if (!isOpen.current) return;
    isOpen.current = false;
    const { menu, overlay, items, header, footer } = parts();
    gsap
      .timeline({ defaults: { ease: EASE } })
      .set(document.documentElement, { overflow: "inherit" })
      .to(footer, { duration: 0.3, x: 50, autoAlpha: 0, stagger: { each: 0.1, from: "end" } })
      .to(items, { duration: 0.3, x: 50, autoAlpha: 0, stagger: { each: 0.1, from: "end" } }, "-=.15")
      .to(header, { duration: 0.3, x: 50, autoAlpha: 0 }, "-=.15")
      .to(menu, { duration: 0.6, x: "100%" }, "-=.15")
      .set(menu, { visibility: "hidden" })
      .to(overlay, { duration: 0.3, autoAlpha: 0 }, "-=.6");
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest(".js-offcanvas-menu-open")) {
        e.preventDefault();
        open();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen.current) {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keyup", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keyup", onKey);
    };
  }, [open, close]);

  const onClose = (e: React.MouseEvent) => {
    e.preventDefault();
    close();
  };

  return (
    <>
      <div className="vlt-offcanvas-menu" ref={menuRef}>
        <div className="vlt-offcanvas-menu__header">
          <a className="vlt-menu-burger vlt-menu-burger--opened js-offcanvas-menu-close" href="#" role="button" aria-label="Close menu" onClick={onClose}>
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </a>
        </div>
        <nav className="vlt-offcanvas-menu__navigation">
          <ul className="sf-menu">
            {NAV.map(([anchor, label]) => (
              <li key={anchor} data-menuanchor={anchor}>
                <a href={`#${anchor}`} onClick={() => close()}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="vlt-offcanvas-menu__footer">
          <div className="vlt-offcanvas-menu__socials">
            <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" aria-label="Behance (opens in new tab)">Behance</a>
            <a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener" aria-label="LinkedIn (opens in new tab)">LinkedIn</a>
          </div>
          <div className="vlt-offcanvas-menu__copyright">
            <p>
              &copy; TAMILSOFT 2026 Copyright.
              <br />
              All rights reserved.
            </p>
          </div>
        </div>
      </div>
      <div className="vlt-site-overlay" ref={overlayRef} onClick={onClose}></div>
    </>
  );
}

/* ======================================================================
   CustomCursor
   ====================================================================== */

const isMobile = () => /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);

/**
 * The trailing circle cursor: follows the pointer with a little lag, grows
 * over links and buttons, hides over form fields, and can show a word from
 * a data-cursor attribute. Desktop only.
 */
export function CustomCursor() {
  const circleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isMobile() || !document.documentElement.classList.contains("vlt-is--custom-cursor")) return;
    const n = circleRef.current!;
    const label = labelRef.current!;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const LAG = 0.25;

    gsap.set(n, { xPercent: -50, yPercent: -50 });
    const tick = () => {
      pos.x += (target.x - pos.x) * LAG;
      pos.y += (target.y - pos.y) * LAG;
      gsap.set(n, { x: pos.x, y: pos.y });
    };
    gsap.ticker.add(tick);

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onDown = () => gsap.to(n, { duration: 0.3, scale: 0.7 });
    const onUp = () => gsap.to(n, { duration: 0.3, scale: 1 });

    // Delegated enter/leave, like the theme's jQuery .on(selector) handlers.
    const FIELDS = "input, textarea, select, .vlt-video-button > a";
    const LINKS = 'a, button, [role="button"]';
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      const from = e.relatedTarget as Element | null;
      const entered = (sel: string) => {
        const el = t.closest(sel);
        return el && !(from && el.contains(from)) ? el : null;
      };
      if (entered(FIELDS)) gsap.to(n, { duration: 0.3, scale: 0, opacity: 0 });
      if (entered(LINKS)) gsap.to(n, { duration: 0.3, height: 60, width: 60 });
      const c = entered("[data-cursor]");
      if (c) gsap.to(n, { duration: 0.3, height: 80, width: 80, opacity: 1, onStart: () => void (label.textContent = c.getAttribute("data-cursor")) });
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as Element;
      const to = e.relatedTarget as Element | null;
      const left = (sel: string) => {
        const el = t.closest(sel);
        return el && !(to && el.contains(to)) ? el : null;
      };
      if (left(FIELDS)) gsap.to(n, { duration: 0.3, scale: 1, opacity: 0.1 });
      if (left(LINKS)) gsap.to(n, { duration: 0.3, height: 15, width: 15 });
      if (left("[data-cursor]")) gsap.to(n, { duration: 0.3, height: 15, width: 15, opacity: 0.1, onStart: () => void (label.textContent = "") });
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div className="vlt-custom-cursor">
      <div className="circle" ref={circleRef}>
        <span ref={labelRef}></span>
      </div>
    </div>
  );
}

/* ======================================================================
   ShowcaseEffects
   ====================================================================== */

/**
 * The Capabilities slide. Desktop: hovering a capability shows its image, and
 * the list and images drift against the pointer. Phones and tablets: a
 * swipeable card slider instead. Renders nothing; works on the slide's markup.
 */
export function ShowcaseEffects() {
  // Phones/tablets: the card slider.
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".vlt-project-showcase-slider .swiper-container");
    if (!el) return;
    const swiper = new Swiper(el, {
      speed: 1000,
      spaceBetween: 30,
      grabCursor: true,
      slidesPerView: 1,
      breakpoints: { 575: { slidesPerView: 2 } },
    });
    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  // Desktop: hover to pick, pointer parallax.
  useEffect(() => {
    const host = document.querySelector<HTMLElement>(".vlt-project-showcase");
    if (!host) return;
    const list = host.querySelector<HTMLElement>(".vlt-project-showcase__items")!;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".vlt-project-showcase__item"));
    const imagesBox = host.querySelector<HTMLElement>(".vlt-project-showcase__images")!;
    const images = Array.from(imagesBox.querySelectorAll<HTMLElement>(".vlt-project-showcase__image"));

    const select = (i: number) => {
      items.forEach((it, j) => it.classList.toggle("is-active", i === j));
      images.forEach((im, j) => im.classList.toggle("is-active", i === j));
    };
    const onEnter = items.map((_, i) => () => select(i));
    items.forEach((it, i) => it.addEventListener("mouseenter", onEnter[i]));
    select(0);

    let pointerX: number | undefined;
    let listShift = 0;
    let imageShift = 0;
    const measure = () => {
      const w = host.offsetWidth;
      listShift = (w - list.offsetWidth) / w;
      imageShift = (w - imagesBox.offsetWidth) / w;
    };
    measure();

    const onMove = (e: MouseEvent) => {
      pointerX = e.pageX - (host.getBoundingClientRect().left + window.scrollX);
    };
    const tick = () => {
      if (pointerX === undefined) return;
      gsap.set(list, { x: pointerX * listShift });
      gsap.set(imagesBox, { right: pointerX * imageShift });
    };
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 250);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", onResize);
    gsap.ticker.add(tick);
    return () => {
      items.forEach((it, i) => it.removeEventListener("mouseenter", onEnter[i]));
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
    };
  }, []);

  return null;
}

/* ======================================================================
   ChapterMenu
   ====================================================================== */

export type ChapterPart = {
  /** Part name, e.g. "The problem". */
  name: string;
  /** Chapter id the part name links to. */
  href: string;
  chapters?: { id: string; title: string }[];
};

/**
 * The chapter menu beside the case study: marks the chapter being read and,
 * on small screens, folds into a toggle that shows the current chapter.
 * Also drives the reading-progress bar at the top of the page.
 */
export function ChapterMenu({ parts }: { parts: ChapterPart[] }) {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState<string>(parts[0]?.href.slice(1) ?? "");

  // The chapter being read is the last one whose top has passed 40% of the
  // viewport; before the first, it is the first. Same pass fills the bar.
  useEffect(() => {
    const doc = document.documentElement;
    const bar = document.querySelector<HTMLElement>(".cs-progress span");
    const chapters = Array.from(document.querySelectorAll<HTMLElement>(".cs-chapter[id]"));

    const onScroll = () => {
      if (bar) {
        const max = doc.scrollHeight - doc.clientHeight;
        bar.style.width = `${max > 0 ? (doc.scrollTop / max) * 100 : 0}%`;
      }
      const line = doc.clientHeight * 0.4;
      let id = chapters[0]?.id ?? "";
      for (const c of chapters) if (c.getBoundingClientRect().top <= line) id = c.id;
      setCurrent(id);
    };

    // First pass on the next frame, so state is never set during the effect itself.
    const first = requestAnimationFrame(() => {
      setReady(true);
      onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close on a click outside, and on Escape (focus back to the toggle).
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // A part with sub-chapters marks the sub-chapter; a part without marks itself.
  const isOn = (href: string) => href === `#${current}`;
  let nowLabel = parts[0]?.name ?? "";
  for (const p of parts) {
    if (p.chapters?.length) {
      const hit = p.chapters.find((c) => isOn(`#${c.id}`));
      if (hit) nowLabel = hit.title;
    } else if (isOn(p.href)) nowLabel = p.name;
  }

  const cls = ["cs-toc", ready && "is-ready", open && "is-open"].filter(Boolean).join(" ");

  return (
    <nav
      ref={navRef}
      className={cls}
      aria-label="Chapters"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <button
        ref={toggleRef}
        className="cs-toc__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="cs-toc-list"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="cs-toc__now">{nowLabel}</span>
        <span className="cs-toc__hint">
          Chapters{" "}
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 1.5l5 5 5-5" />
          </svg>
        </span>
      </button>
      <ul className="cs-toc__list" id="cs-toc-list">
        {parts.map((p) => {
          const partOpen = p.chapters?.length ? p.chapters.some((c) => isOn(`#${c.id}`)) : isOn(p.href);
          return (
            <li key={p.href} className={partOpen ? "cs-toc__part is-open" : "cs-toc__part"}>
              <a
                className="cs-toc__name"
                href={p.href}
                aria-current={!p.chapters?.length && isOn(p.href) ? "true" : undefined}
              >
                {p.name}
              </a>
              {p.chapters?.length ? (
                <ul>
                  {p.chapters.map((c) => (
                    <li key={c.id}>
                      <a className="cs-toc__link" href={`#${c.id}`} aria-current={isOn(`#${c.id}`) ? "true" : undefined}>
                        {c.title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ======================================================================
   Albus
   ====================================================================== */

/** Mounts Albus once the page is hydrated. Renders nothing itself. */
export function Albus({ config }: { config?: AlbusConfig }) {
  useEffect(() => {
    startAlbus(config);
  }, [config]);
  return null;
}
