"use client";

import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import BackToTop from "./BackToTop";
import CommandPalette from "./CommandPalette";
import Layout from "./Layout/Layout";
import PageLoader from "./Loaders/PageLoader";
import ScrollProgress from "./ScrollProgress";
import type { Theme } from "../utils/constants";
import { printConsoleEasterEgg } from "../utils/consoleEasterEgg";
import { destroySmoothScroll, initSmoothScroll, scrollToTarget } from "../utils/smoothScroll";
import { ThemeContext } from "../utils/theme";

const SortVisualizer = lazy(() => import("./SortVisualizer"));

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>("light");
  const transitionTimeout = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    // The root layout applies the saved theme before paint.
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    printConsoleEasterEgg();

    const handleLoad = () => setLoading(false);
    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  useEffect(() => {
    initSmoothScroll();

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const target = anchor?.getAttribute("href")?.slice(1);
      const section = target && document.getElementById(target);
      if (!section) return;

      event.preventDefault();
      scrollToTarget(section, -90);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      destroySmoothScroll();
    };
  }, []);

  useEffect(() => () => {
    window.clearTimeout(transitionTimeout.current);
    document.documentElement.classList.remove("theme-transitioning");
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-transitioning");
      // Commit the transition rules before changing the theme colors.
      void root.offsetHeight;

      window.clearTimeout(transitionTimeout.current);
      transitionTimeout.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, 350);
    }

    root.dataset.theme = next;
    setTheme(next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }, []);

  return (
    <ThemeContext.Provider value={theme}>
      <AnimatePresence>{loading && <PageLoader />}</AnimatePresence>
      <ScrollProgress />
      <CommandPalette theme={theme} onToggleTheme={toggleTheme} />
      <Suspense fallback={null}>
        <SortVisualizer />
      </Suspense>
      <Layout theme={theme} onToggleTheme={toggleTheme}>
        {children}
      </Layout>
      <BackToTop />
    </ThemeContext.Provider>
  );
}
