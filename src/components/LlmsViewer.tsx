import { useEffect, useState } from "react";
import { ExternalLink, FileCode2 } from "lucide-react";
import type { TranslationDict } from "../lib/i18n";
import { CopyButton } from "./CopyButton";

// 嵌入蓝图导轨与双层机械外框的标准 /llms.txt AI 上下文规范查看器
export function LlmsViewer({ t }: { t: TranslationDict }) {
  const [content, setContent] = useState<string>("Loading /llms.txt ...");
  const [lineCount, setLineCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    fetch("/llms.txt")
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error("404"))))
      .then((text) => {
        if (!active) return;
        const trimmed = text.trim();
        setContent(trimmed);
        setLineCount(trimmed.split("\n").length);
      })
      .catch(() => {
        if (!active) return;
        setContent("# See https://ocisail.github.io/llms.txt");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="llms" aria-labelledby="llms-heading" className="bp-band">
      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core bp-core--cross px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-4xl space-y-2">
              <h2
                id="llms-heading"
                className="text-[clamp(1.55rem,1.2rem+1.3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                {t.llmsTitle}
              </h2>
              <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.llmsLead}
              </p>
            </div>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.5rem] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <FileCode2
                className="h-4 w-4 shrink-0 text-[var(--accent-brand)]"
                aria-hidden="true"
              />
              <span>{t.llmsOpenRaw}</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="bezel-frame">
            <div className="terminal-surface overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs">
                  <span className="font-semibold text-slate-200">llms.txt</span>
                  {lineCount > 0 ? (
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-400">
                      {lineCount} {t.linesUnit}
                    </span>
                  ) : null}
                </div>
                <CopyButton
                  targetId="llms-raw-content"
                  label={t.copyLabel}
                  copiedText={t.copied}
                  failedText={t.copyFailed}
                  ariaLabel="Copy llms.txt specification"
                />
              </div>

              <pre className="m-0 max-h-[380px] overflow-auto p-4 sm:p-5 text-xs leading-relaxed text-slate-200">
                <code id="llms-raw-content">{content}</code>
              </pre>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </section>
  );
}
