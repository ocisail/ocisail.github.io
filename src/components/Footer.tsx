import type { TranslationDict } from "../lib/i18n";

// 嵌入蓝图结构导轨的多列页脚（仅保留标准 /llms.txt 与一键 /install.sh 入口）
export function Footer({ t }: { t: TranslationDict }) {
  return (
    <footer className="w-full">
      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core px-4 py-12 sm:px-6 md:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-3 lg:col-span-2">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-[var(--ink-primary)] no-underline"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="block shrink-0"
                >
                  <rect width="32" height="32" rx="8" fill="#0b1322" />
                  <path d="M8.5 22h15l-2 3h-11l-2-3Z" fill="#38bdf8" />
                  <path d="M15.5 6.8v12.7H9.3L15.5 6.8Z" fill="#f8fafc" />
                  <path d="M17.5 10.3 23.6 19.5h-6.1v-9.2Z" fill="#f59e0b" />
                </svg>
                <span className="text-base font-extrabold tracking-tight">
                  ocisail
                </span>
              </a>
              <p className="max-w-sm text-xs leading-relaxed text-[var(--ink-secondary)]">
                {t.footerTagline}
              </p>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                {t.footerColProduct}
              </h3>
              <ul className="m-0 list-none space-y-2 p-0 text-xs">
                <li>
                  <a
                    href="#studio"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    {t.navStudio}
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    {t.navFeatures}
                  </a>
                </li>
                <li>
                  <a
                    href="#specs"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    {t.navSpecs}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                {t.footerColResources}
              </h3>
              <ul className="m-0 list-none space-y-2 p-0 text-xs">
                <li>
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    /llms.txt
                  </a>
                </li>
                <li>
                  <a
                    href="/install.sh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    /install.sh
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ocisail/ocisail/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    Releases (Binaries)
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[var(--ink-primary)]">
                {t.footerColCommunity}
              </h3>
              <ul className="m-0 list-none space-y-2 p-0 text-xs">
                <li>
                  <a
                    href="https://github.com/ocisail/ocisail"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    ocisail/ocisail
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ocisail/ocisail/actions/workflows/sync.yml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    {t.footerActions}
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/orgs/ocisail/repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    {t.footerOrg}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--grid-line)] pt-6 text-xs text-[var(--ink-muted)]">
            <span>{t.footerCopyright}</span>
            <span className="font-mono">
              https://ocisail.github.io/llms.txt
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </footer>
  );
}
