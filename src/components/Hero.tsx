import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileCode2,
  Github,
  Lock,
  Layers,
  Terminal,
} from "lucide-react";
import type { TranslationDict } from "../lib/i18n";
import {
  STUDIO_PRESETS,
  type PresetConfig,
  type ResolvedMapping,
  type StudioDefaults,
} from "../lib/oci";
import { CopyButton } from "./CopyButton";
import { HighlightedCode } from "./CodeBlock";

interface HeroProps {
  t: TranslationDict;
  studioState: StudioDefaults;
  firstValid: ResolvedMapping | null;
  hasError: boolean;
  onSelectPreset: (preset: PresetConfig) => void;
}

const QUICK_SNIPPETS = {
  install:
    'GH_REPO="$(gh api user --jq .login)/ocisail" && gh repo fork ocisail/ocisail --clone=false --remote=false && gh api --method PUT "repos/$GH_REPO/actions/permissions" --field enabled=true && gh workflow enable sync.yml --repo "$GH_REPO"',
  plan:
    'GH_REPO="$(gh api user --jq .login)/ocisail" && gh secret set ALIYUN_USERNAME --repo "$GH_REPO" --body \'<USER>\' && gh secret set ALIYUN_PASSWORD --repo "$GH_REPO" --body \'<PASSWORD>\'',
  dispatch:
    'gh workflow run sync.yml --repo "$(gh api user --jq .login)/ocisail" --raw-field registry=acr:cn-shanghai --raw-field namespace=online --raw-field naming=leaf --raw-field secret_profile=ALIYUN --raw-field images=registry.k8s.io/kubectl:v1.32.0',
} as const;

// 首屏分栏英雄区：左侧清晰标题 + 零遮挡快捷命令栏，右侧实时联动的多架构终端遥测窗口
export function Hero({
  t,
  studioState,
  firstValid,
  hasError,
  onSelectPreset,
}: HeroProps) {
  const [quickMode, setQuickMode] =
    useState<keyof typeof QUICK_SNIPPETS>("install");

  const activeSource = firstValid?.source || "registry.k8s.io/kubectl:v1.32.0";
  const activeTarget =
    firstValid?.target ||
    "registry.cn-shanghai.aliyuncs.com/online/kubectl:v1.32.0";
  const activeDomain =
    firstValid?.registry || "registry.cn-shanghai.aliyuncs.com";
  const activeGhRepo =
    studioState.ghRepo.trim() || "$(gh api user --jq .login)/ocisail";

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--hero-aurora)" }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-10 pb-12 sm:px-6 md:pt-14 md:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 左栏：主标题、行动按钮、零遮挡一键命令栏、核心指标 */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <h1 className="text-[clamp(2rem,1.35rem+2.4vw,3.35rem)] leading-[1.12] font-extrabold tracking-[-0.032em] text-[var(--ink-primary)]">
              <span className="block">{t.heroTitleLine1}</span>
              <span className="mt-1 block text-[var(--accent-brand)]">
                {t.heroTitleLine2}
              </span>
            </h1>

            <p className="max-w-2xl text-[clamp(0.96rem,0.92rem+0.2vw,1.08rem)] leading-relaxed text-[var(--ink-secondary)]">
              {t.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#studio"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent-brand)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-brand-ink)] no-underline transition-colors hover:bg-[var(--accent-brand-hover)]"
              >
                <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.ctaStudio}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/ocisail/ocisail"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.ctaGithub}</span>
              </a>

              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-semibold text-[var(--ink-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]"
              >
                <FileCode2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.ctaLlms}</span>
              </a>
            </div>

            {/* 快捷命令条：顶部工具栏独立承载切换与复制按钮，彻底消除按钮遮挡代码问题 */}
            <div className="terminal-surface w-full overflow-hidden rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-3 py-2">
                <div
                  role="group"
                  aria-label="Quick command selector"
                  className="flex flex-wrap items-center gap-1"
                >
                  {(
                    [
                      ["install", t.quickInstall],
                      ["plan", t.quickPlan],
                      ["dispatch", t.quickDispatch],
                    ] as const
                  ).map(([key, label]) => {
                    const active = quickMode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setQuickMode(key)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "quick-pill-active"
                            : "border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <CopyButton
                  targetId="hero-quick-command"
                  label={t.copyLabel}
                  copiedText={t.copied}
                  failedText={t.copyFailed}
                  ariaLabel="Copy quick command"
                />
              </div>

              <pre className="m-0 overflow-x-auto px-3.5 py-3 text-xs leading-relaxed text-slate-100">
                <code id="hero-quick-command">
                  <HighlightedCode code={QUICK_SNIPPETS[quickMode]} />
                </code>
              </pre>
            </div>

            {/* 三项关键工程指标 */}
            <dl className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-3">
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {t.metric1Label}
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {t.metric1Value}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {t.metric2Label}
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {t.metric2Value}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {t.metric3Label}
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {t.metric3Value}
                </dd>
              </div>
            </dl>
          </div>

          {/* 右栏：真实终端风格的多架构同步遥测面板（与下方工作台状态实时联动） */}
          <div className="min-w-0 lg:col-span-6">
            <aside
              aria-label={t.termTitle}
              className="terminal-surface w-full overflow-hidden rounded-2xl shadow-[var(--panel-shadow)]"
            >
              {/* 终端窗口标题栏 */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  </span>
                  <span className="truncate pl-1 font-mono text-xs font-medium text-slate-300">
                    {t.termTitle}
                  </span>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    hasError ? "term-pill-warn" : "term-pill-ok"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      hasError ? "status-dot-warn" : "status-dot-ok"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{hasError ? t.statusInvalid : t.termReady}</span>
                </span>
              </div>

              {/* 终端执行轨迹 */}
              <div className="space-y-4 p-4 sm:p-5 font-mono text-xs">
                {/* 输入命令摘要 */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <div className="flex items-start gap-2 text-slate-200">
                    <span className="select-none text-sky-400">$</span>
                    <div className="min-w-0 break-all leading-relaxed">
                      <span className="font-semibold text-emerald-300">
                        gh workflow run
                      </span>{" "}
                      <span className="text-slate-200">sync.yml</span>{" "}
                      <span className="text-sky-300">--repo</span>{" "}
                      <span className="text-amber-300">
                        &quot;{activeGhRepo}&quot;
                      </span>{" "}
                      <span className="text-sky-300">--raw-field</span>{" "}
                      <span className="text-amber-300">
                        registry={studioState.registry || "acr:cn-shanghai"}
                      </span>{" "}
                      {studioState.namespace ? (
                        <>
                          <span className="text-sky-300">--raw-field</span>{" "}
                          <span className="text-amber-300">
                            namespace={studioState.namespace}
                          </span>{" "}
                        </>
                      ) : null}
                      <span className="text-sky-300">--raw-field</span>{" "}
                      <span className="text-slate-200">
                        naming={studioState.naming}
                      </span>{" "}
                      <span className="text-sky-300">--raw-field</span>{" "}
                      <span className="text-slate-200">
                        secret_profile={studioState.profile}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 阶段 1：Manifest 探测 */}
                <div className="space-y-2 rounded-xl border border-slate-800/90 bg-slate-900/50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-200">
                      <Layers
                        className="h-3.5 w-3.5 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <span>{t.termStep1}</span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      manifest inspect
                    </span>
                  </div>
                  <div className="truncate text-slate-300">{activeSource}</div>
                  <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5">
                      <span className="text-slate-200">linux/amd64</span>
                      <span className="text-emerald-400">✓ digest</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5">
                      <span className="text-slate-200">linux/arm64</span>
                      <span className="text-emerald-400">✓ digest</span>
                    </div>
                  </div>
                </div>

                {/* 阶段 2：加密凭据上传 */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-900/50 px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-200">
                    <Lock
                      className="h-3.5 w-3.5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{t.termStep2}</span>
                  </span>
                  <span className="rounded bg-slate-950 px-2 py-0.5 text-[11px] text-amber-300">
                    {studioState.profile === "DEFAULT"
                      ? "REGISTRY_*"
                      : `${studioState.profile}_*`}{" "}
                    · stdin
                  </span>
                </div>

                {/* 阶段 3：规范化目标镜像 */}
                <div className="term-card-target space-y-1.5 rounded-xl p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-emerald-300">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{t.termStep3}</span>
                    </span>
                    <span className="text-[11px] text-emerald-300/90">
                      --amend
                    </span>
                  </div>
                  <div className="break-all font-semibold text-sky-300">
                    {activeTarget}
                  </div>
                  <div className="truncate text-[11px] text-slate-400">
                    host: {activeDomain} · repo: {activeGhRepo}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* 底部生态快捷栏：一键切换目标云仓库预设 */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
          <span className="text-xs font-medium text-[var(--ink-secondary)]">
            {t.ecosystemLabel}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {STUDIO_PRESETS.map((preset) => {
              const selected =
                studioState.registry.trim() === preset.registry;
              return (
                <a
                  key={preset.id}
                  href="#studio"
                  onClick={() => onSelectPreset(preset)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold no-underline transition-colors ${
                    selected
                      ? "border-[var(--accent-brand)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {preset.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
