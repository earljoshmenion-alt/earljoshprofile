"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { ProjectCategory } from "@/content/profile";

export type Overlay =
  | { kind: "palette" }
  | { kind: "hci" }
  | { kind: "resume" }
  | { kind: "case"; id: string }
  | null;

export type CategoryFilter = "ALL" | ProjectCategory;

type UIContextValue = {
  darkMode: boolean;
  toggleTheme: () => void;
  /** "⌘K" on Apple devices, "Ctrl K" elsewhere. */
  shortcutLabel: string;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;

  menuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;

  overlay: Overlay;
  openOverlay: (overlay: NonNullable<Overlay>) => void;
  closeOverlay: () => void;

  category: CategoryFilter;
  skill: string | null;
  selectCategory: (category: CategoryFilter) => void;
  filterBySkill: (skill: string) => void;
  resetFilters: () => void;

  navigate: (sectionId: string) => void;
  scrollToTop: () => void;
  copy: (text: string, label: string) => void;
  toast: (message: string) => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

function prefersReducedMotion(manual: boolean) {
  return manual || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const DARK_QUERY = "(prefers-color-scheme: dark)";

function subscribeSystemTheme(onChange: () => void) {
  const mq = window.matchMedia(DARK_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const noopSubscribe = () => () => {};

export function UIProvider({ children }: { children: ReactNode }) {
  // Theme: follow the OS until the visitor picks one with the toggle.
  const systemDark = useSyncExternalStore(
    subscribeSystemTheme,
    () => window.matchMedia(DARK_QUERY).matches,
    () => false,
  );
  const [themeOverride, setThemeOverride] = useState<"light" | "dark" | null>(null);
  const darkMode = themeOverride ? themeOverride === "dark" : systemDark;

  const shortcutLabel = useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K",
  );

  const [reducedMotion, setReducedMotion] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [category, setCategory] = useState<CategoryFilter>("ALL");
  const [skill, setSkill] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const overlayRef = useRef<Overlay>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = darkMode ? "light" : "dark";
    const html = document.documentElement;
    html.classList.toggle("light-mode", next === "light");
    html.classList.toggle("dark-mode", next === "dark");
    setThemeOverride(next);
    toast(next === "dark" ? "Dark mode on" : "Light mode on");
  }, [darkMode, toast]);

  const toggleReducedMotion = useCallback(() => {
    const isReduced = document.documentElement.classList.toggle("reduced-motion");
    setReducedMotion(isReduced);
    toast(isReduced ? "Reduced motion enabled" : "Standard motion enabled");
  }, [toast]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  // Remember what had focus when the first overlay opened, so closing returns
  // focus there (switching between overlays keeps the original trigger).
  const openOverlay = useCallback((next: NonNullable<Overlay>) => {
    if (!overlayRef.current) {
      lastFocused.current = document.activeElement as HTMLElement | null;
    }
    overlayRef.current = next;
    setMenuOpen(false);
    setOverlay(next);
  }, []);

  const closeOverlay = useCallback(() => {
    if (!overlayRef.current) return;
    overlayRef.current = null;
    setOverlay(null);
    const target = lastFocused.current;
    requestAnimationFrame(() => target?.focus());
  }, []);

  const navigate = useCallback(
    (sectionId: string) => {
      setMenuOpen(false);
      const target = document.getElementById(sectionId);
      target?.scrollIntoView({
        behavior: prefersReducedMotion(reducedMotion) ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion],
  );

  const scrollToTop = useCallback(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion(reducedMotion) ? "auto" : "smooth" });
  }, [reducedMotion]);

  const selectCategory = useCallback((next: CategoryFilter) => {
    setCategory(next);
    setSkill(null);
  }, []);

  const filterBySkill = useCallback(
    (next: string) => {
      setCategory("ALL");
      setSkill(next);
      navigate("projects");
      toast(`Filtered projects by ${next}`);
    },
    [navigate, toast],
  );

  const resetFilters = useCallback(() => selectCategory("ALL"), [selectCategory]);

  const copy = useCallback(
    (text: string, label: string) => {
      const fallback = () => {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        return ok;
      };

      const done = (ok: boolean) => toast(ok ? `${label} copied to clipboard` : `Could not copy ${label}`);

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(
          () => done(true),
          () => done(fallback()),
        );
      } else {
        done(fallback());
      }
    },
    [toast],
  );

  // Global shortcuts: Ctrl/Cmd+K toggles the palette, Escape closes everything.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (overlayRef.current?.kind === "palette") closeOverlay();
        else openOverlay({ kind: "palette" });
      } else if (event.key === "Escape") {
        closeOverlay();
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openOverlay, closeOverlay]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const value = useMemo<UIContextValue>(
    () => ({
      darkMode,
      toggleTheme,
      shortcutLabel,
      reducedMotion,
      toggleReducedMotion,
      menuOpen,
      toggleMenu,
      closeMenu,
      overlay,
      openOverlay,
      closeOverlay,
      category,
      skill,
      selectCategory,
      filterBySkill,
      resetFilters,
      navigate,
      scrollToTop,
      copy,
      toast,
    }),
    [
      darkMode,
      toggleTheme,
      shortcutLabel,
      reducedMotion,
      toggleReducedMotion,
      menuOpen,
      toggleMenu,
      closeMenu,
      overlay,
      openOverlay,
      closeOverlay,
      category,
      skill,
      selectCategory,
      filterBySkill,
      resetFilters,
      navigate,
      scrollToTop,
      copy,
      toast,
    ],
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed right-5 bottom-5 z-50 transition-all duration-200 ${
          toastVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
      >
        <div className="flex items-center gap-2.5 rounded-xl border border-accent bg-surface px-4 py-3 font-mono text-xs font-semibold text-ink shadow-xl">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      </div>
    </UIContext.Provider>
  );
}
