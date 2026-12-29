import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Github,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import {
  LANGUAGE_OPTIONS,
  type LangCode,
  type TranslationDict,
} from "../lib/i18n";

interface NavbarProps {
  lang: LangCode;
  t: TranslationDict;
  onSelectLang: (code: LangCode) => void;
}

// 顶部蓝图导轨导航栏：与全页垂直蓝图线严密对齐，右上角 8 语种 Top-Layer Popover 切换零页面重排
export function Navbar({ lang, t, onSelectLang }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("studio");
  const [langOpen, setLangOpen] = useState<boolean>(false);
  const langTriggerRef = useRef<HTMLButtonElement | null>(null);
  const langPopoverRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const ids = ["studio", "features", "specs", "llms"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!("IntersectionObserver" in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pop = langPopoverRef.current;
    const trig = langTriggerRef.current;
    if (!pop || !trig) return;

    const positionFallback = () => {
      if (
        CSS.supports("position-area", "block-end") &&
        CSS.supports("anchor-name", "--a")
      ) {
        return;
      }
      const rect = trig.getBoundingClientRect();
      const popWidth = 204;
      const left = Math.max(
        12,
        Math.min(rect.right - popWidth, window.innerWidth - popWidth - 12),
      );
      const top = rect.bottom + 6;
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    };

    const onToggle = (event: Event) => {
      const te = event as Event & { newState?: string };
      const open = te.newState === "open" || pop.matches(":popover-open");
      setLangOpen(open);
      if (open) {
        positionFallback();
      }
    };

    pop.addEventListener("toggle", onToggle);
    window.addEventListener("resize", positionFallback);
    return () => {
      pop.removeEventListener("toggle", onToggle);
      window.removeEventListener("resize", positionFallback);
    };
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleThemeToggle = () => {
    const meta = document.querySelector(
      'meta[name="color-scheme"]',
    ) as HTMLMetaElement | null;
    if (!meta) return;
    const sys = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const rendered =
      meta.content === "dark" || meta.content === "light" ? meta.content : sys;
    const next = rendered === "dark" ? "light" : "dark";
    try {
      if (next === sys) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", next);
        meta.content = next;
      }
    } catch {
      meta.content = next === sys ? "light dark" : next;
    }
  };

  const handlePickLang = (code: LangCode) => {
    onSelectLang(code);
    try {
      langPopoverRef.current?.hidePopover();
    } catch {}
  };

  const handleLangMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>(
        'button[role="menuitemradio"]',
      ),
    );
    if (items.length === 0) return;
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    let next = 0;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "ArrowDown")
      next = idx < 0 ? 0 : (idx + 1) % items.length;
    else if (e.key === "ArrowUp")
      next = idx <= 0 ? items.length - 1 : idx - 1;
    e.preventDefault();
    items[next]?.focus({ preventScroll: true });
  };

  const navItems = [
    { id: "studio", label: t.navStudio },
    { id: "features", label: t.navFeatures },
    { id: "specs", label: t.navSpecs },
    { id: "llms", label: t.navLlms },
  ];

  const popoverTriggerProps = {
    popoverTarget: "lang-popover",
  } as Record<string, string>;

  const popoverBoxProps = {
    popover: "auto",
  } as Record<string, string>;

  const dialogAttrs = {
    closedby: "any",
  } as Record<string, string>;

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-[var(--grid-line)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="bp-shell">
          <div aria-hidden="true" className="bp-gutter" />
          <div className="bp-core flex min-h-[3.75rem] items-center justify-between gap-2 px-3 py-2 sm:px-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-3 lg:px-8">
            <a
              href="#top"
              className="inline-flex shrink-0 items-center gap-2 text-[var(--ink-primary)] no-underline sm:gap-2.5"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="block shrink-0"
              >
                <rect width="32" height="32" rx="8" fill="#0b1322" />
                <rect
                  x="1"
                  y="1"
                  width="30"
                  height="30"
                  rx="7"
                  stroke="#38bdf8"
                  strokeOpacity="0.42"
                />
                <path d="M8.5 22h15l-2 3h-11l-2-3Z" fill="#38bdf8" />
                <path d="M15.5 6.8v12.7H9.3L15.5 6.8Z" fill="#f8fafc" />
                <path d="M17.5 10.3 23.6 19.5h-6.1v-9.2Z" fill="#f59e0b" />
              </svg>
              <span className="text-[1.02rem] font-extrabold tracking-[-0.025em]">
                ocisail
              </span>
              <span className="hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)] sm:inline-flex">
                v0.3.0
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden min-w-0 items-center justify-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const isCurrent = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isCurrent ? "location" : undefined}
                    className={`nav-item-link relative inline-flex min-h-[2.25rem] items-center rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap no-underline transition-colors ${
                      isCurrent
                        ? "text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
              <a
                href="https://github.com/ocisail/ocisail"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[2.25rem] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] sm:inline-flex"
              >
                <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <button
                ref={langTriggerRef}
                id="lang-trigger"
                type="button"
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label={t.langMenuLabel}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    try {
                      langPopoverRef.current?.showPopover();
                    } catch {}
                    requestAnimationFrame(() => {
                      langPopoverRef.current
                        ?.querySelector<HTMLButtonElement>(
                          'button[aria-checked="true"], button[role="menuitemradio"]',
                        )
                        ?.focus();
                    });
                  }
                }}
                {...popoverTriggerProps}
                className="inline-flex min-h-[2.25rem] w-[74px] sm:w-[122px] shrink-0 cursor-pointer items-center justify-between gap-1 sm:gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <span className="inline-flex min-w-0 items-center gap-1 sm:gap-1.5">
                  <Globe
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-brand)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono sm:hidden">
                    {currentLangOption.badge}
                  </span>
                  <span className="hidden truncate sm:inline">
                    {currentLangOption.nativeName}
                  </span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                ref={langPopoverRef}
                id="lang-popover"
                className="lang-popover"
                onKeyDown={handleLangMenuKeyDown}
                {...popoverBoxProps}
              >
                <div
                  role="menu"
                  aria-labelledby="lang-trigger"
                  className="grid gap-0.5"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const selected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => handlePickLang(option.code)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-start text-xs font-medium transition-colors ${
                          selected
                            ? "bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]"
                            : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="inline-flex w-6 justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                            {option.badge}
                          </span>
                          <span>{option.nativeName}</span>
                        </span>
                        {selected ? (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--accent-brand)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleThemeToggle}
                aria-label={t.themeToggleLabel}
                title={t.themeToggleLabel}
                className="inline-flex min-h-[2.25rem] w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
              >
                <Sun className="theme-icon-sun h-4 w-4" aria-hidden="true" />
                <Moon className="theme-icon-moon h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label={t.menuOpen}
                onClick={() => drawerRef.current?.showModal()}
                className="inline-flex min-h-[2.25rem] w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div aria-hidden="true" className="bp-gutter" />
        </div>
      </header>

      <dialog
        ref={drawerRef}
        aria-label="Mobile navigation"
        className="mobile-drawer"
        {...dialogAttrs}
      >
        <div className="flex h-full flex-col justify-between p-5">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono text-sm font-bold text-[var(--ink-primary)]">
                ocisail · v0.3.0
              </span>
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label={t.menuClose}
                  className="inline-flex min-h-[2rem] w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <nav aria-label="Mobile" className="grid gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => drawerRef.current?.close()}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-elevated)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="grid gap-2 border-t border-[var(--border-subtle)] pt-4">
            <a
              href="https://github.com/ocisail/ocisail/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.5rem] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] no-underline"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>ocisail · Releases</span>
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.5rem] items-center justify-center rounded-lg border border-[var(--border-subtle)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink-secondary)] no-underline"
            >
              /llms.txt
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
