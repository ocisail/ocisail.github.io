import {
  ArrowRight,
  Cpu,
  GitCompareArrows,
  PackageCheck,
  RefreshCw,
  Shield,
} from "lucide-react";
import type { TranslationDict } from "../lib/i18n";

// 非对称 12 列 Bento 架构能力矩阵：上层 7+5 展示加密触发流与多架构合并流，下层 4+4+4 展示核心工程指标
export function BentoFeatures({ t }: { t: TranslationDict }) {
  return (
    <section
      id="features"
      aria-labelledby="bento-heading"
      className="border-b border-[var(--border-subtle)] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-2">
          <h2
            id="bento-heading"
            className="text-[clamp(1.55rem,1.2rem+1.3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.025em] text-[var(--ink-primary)]"
          >
            {t.bentoTitle}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.bentoLead}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* 主面板 1 (7 列)：加密 gh 远程触发管道 */}
          <article className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:col-span-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent-brand)]">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                {t.bento1Title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t.bento1Body}
              </p>
            </div>

            <div className="grid grid-cols-1 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 font-mono text-xs sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="text-[11px] text-[var(--ink-muted)]">
                  01 · Zero-Install
                </div>
                <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                  gh secret set
                </div>
              </div>
              <ArrowRight
                className="mx-auto hidden h-4 w-4 text-[var(--ink-muted)] sm:block"
                aria-hidden="true"
              />
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="text-[11px] text-[var(--ink-muted)]">
                  02 · Cloud Trigger
                </div>
                <div className="mt-0.5 font-semibold text-[var(--accent-brand)]">
                  gh workflow run
                </div>
              </div>
              <ArrowRight
                className="mx-auto hidden h-4 w-4 text-[var(--ink-muted)] sm:block"
                aria-hidden="true"
              />
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="text-[11px] text-[var(--ink-muted)]">
                  03 · GitHub Actions
                </div>
                <div className="mt-0.5 font-semibold text-[var(--ok-ink)]">
                  multi-arch push
                </div>
              </div>
            </div>
          </article>

          {/* 主面板 2 (5 列)：自适应多架构合并 */}
          <article className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:col-span-6 lg:col-span-5">
            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent-brand)]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                {t.bento2Title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {t.bento2Body}
              </p>
            </div>

            <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 font-mono text-xs">
              <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5">
                <span className="font-semibold text-[var(--ink-primary)]">
                  linux/amd64
                </span>
                <span className="text-[var(--ok-ink)]">pull &amp; push ✓</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5">
                <span className="font-semibold text-[var(--ink-primary)]">
                  linux/arm64
                </span>
                <span className="text-[var(--accent-brand)]">
                  manifest --amend ✓
                </span>
              </div>
            </div>
          </article>

          {/* 下排 3 个 4 列模块 */}
          <article className="min-w-0 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:col-span-2 lg:col-span-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-brand)]">
              <GitCompareArrows className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[var(--ink-primary)]">
              {t.bento3Title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.bento3Body}
            </p>
          </article>

          <article className="min-w-0 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:col-span-2 lg:col-span-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-brand)]">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[var(--ink-primary)]">
              {t.bento4Title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.bento4Body}
            </p>
          </article>

          <article className="min-w-0 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:col-span-2 lg:col-span-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-brand)]">
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[var(--ink-primary)]">
              {t.bento5Title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.bento5Body}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
