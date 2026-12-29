import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  FileCode2,
  Github,
  Layers,
  Lock,
  Server,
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
  dispatch:
    "curl -fsSL https://ocisail.github.io/install.sh | sh\nocisail dispatch --registry acr:cn-shanghai --namespace online --naming leaf --profile ALIYUN --watch registry.k8s.io/kubectl:v1.32.0",
  plan:
    'GH_REPO="$(gh api user --jq .login)/ocisail" && gh repo fork ocisail/ocisail --clone=false --remote=false && gh api --method PUT "repos/$GH_REPO/actions/permissions" --field enabled=true && gh workflow enable sync.yml --repo "$GH_REPO"',
  install:
    "ocisail sync --registry harbor.company.com:8443 --namespace platform/infra --naming preserve --cleanup registry.k8s.io/kubectl:v1.32.0",
} as const;

// 首屏结构蓝图舞台：零眉标大字排版 + 双层机械外框三模式切换器 + 实时双栖执行拓扑舱
export function Hero({
  t,
  studioState,
  firstValid,
  hasError,
  onSelectPreset,
}: HeroProps) {
  const [quickMode, setQuickMode] =
    useState<keyof typeof QUICK_SNIPPETS>("dispatch");

  const activeSource = firstValid?.source || "registry.k8s.io/kubectl:v1.32.0";
  const activeTarget =
    firstValid?.target ||
    "registry.cn-shanghai.aliyuncs.com/online/kubectl:v1.32.0";
  const activeDomain =
    firstValid?.registry || "registry.cn-shanghai.aliyuncs.com";
  const activeGhRepo =
    studioState.ghRepo.trim() || "<you>/ocisail (auto-fork)";
  const isDirectMode = quickMode === "install";

  return (
    <section id="top" className="bp-band overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--hero-aurora)" }}
      />

      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core bp-core--cross">
          <div className="grid grid-cols-1 items-center gap-10 px-4 pt-10 pb-10 sm:px-6 md:pt-14 md:pb-14 lg:grid-cols-12 lg:gap-10 lg:px-8">
            {/* 左栏：建筑感主标题、行动按钮组、双层机械外框三模式切换台 */}
            <div className="min-w-0 space-y-6 lg:col-span-6">
              <h1 className="text-[clamp(2.05rem,1.35rem+2.45vw,3.45rem)] leading-[1.09] font-extrabold tracking-[-0.038em] text-[var(--ink-primary)]">
                <span className="block">{t.heroTitleLine1}</span>
                <span className="mt-1.5 block text-[var(--accent-brand)]">
                  {t.heroTitleLine2}
                </span>
              </h1>

              <p className="max-w-[60ch] text-[clamp(0.95rem,0.91rem+0.2vw,1.06rem)] leading-relaxed text-[var(--ink-secondary)]">
                {t.heroLead}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#studio"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl bg-[var(--accent-brand)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-brand-ink)] no-underline transition-colors hover:bg-[var(--accent-brand-hover)]"
                >
                  <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.ctaStudio}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="https://github.com/ocisail/ocisail"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.ctaGithub}</span>
                </a>

                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                >
                  <FileCode2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.ctaLlms}</span>
                </a>
              </div>

              {/* 双层机械外框：三模式快速切换终端 */}
              <div className="bezel-frame">
                <div className="terminal-surface w-full overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3 py-2">
                    <div
                      role="group"
                      aria-label="Execution mode selector"
                      className="flex flex-wrap items-center gap-1"
                    >
                      {(
                        [
                          ["dispatch", t.quickDispatch],
                          ["plan", t.quickPlan],
                          ["install", t.quickInstall],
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
                                : "border-transparent text-slate-400 hover:bg-slate-800/80 hover:text-slate-200"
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

                  <pre className="m-0 overflow-x-auto px-3.5 py-3 text-xs leading-[1.68] text-slate-100">
                    <code id="hero-quick-command">
                      <HighlightedCode code={QUICK_SNIPPETS[quickMode]} />
                    </code>
                  </pre>
                </div>
              </div>

              {/* 双栖场景分流条（细线结构网格，替代传统大数字吹嘘卡片） */}
              <div className="grid grid-cols-1 divide-y divide-[var(--grid-line)] overflow-hidden rounded-xl border border-[var(--grid-line)] bg-[var(--bg-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="flex items-start gap-3 p-3.5">
                  <Cloud
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-brand)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--ink-primary)]">
                      {t.metric1Label}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {t.metric1Value}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5">
                  <Server
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-amber)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--ink-primary)]">
                      {t.metric2Label}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)]">
                      {t.metric2Value}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 右栏：双层机械外框 + 实时双栖执行拓扑与多架构 Manifest 遥测舱 */}
            <div className="min-w-0 lg:col-span-6">
              <div className="bezel-frame">
                <aside
                  aria-label={t.termTitle}
                  className="terminal-surface w-full overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/95 px-4 py-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="flex shrink-0 items-center gap-1.5"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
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

                  <div className="space-y-3.5 p-4 sm:p-5 font-mono text-xs">
                    {/* 动态三节点执行拓扑图（随左栏三模式按钮实时切换） */}
                    <div className="grid grid-cols-1 items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                      <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-2">
                        <div className="text-[10px] text-slate-400">
                          {isDirectMode ? "HOST · DOCKER" : "LOCAL · 0 DOCKER"}
                        </div>
                        <div className="mt-0.5 truncate font-semibold text-slate-100">
                          {quickMode === "plan"
                            ? "pure gh CLI"
                            : isDirectMode
                              ? "ocisail sync"
                              : "ocisail dispatch"}
                        </div>
                      </div>
                      <ArrowRight
                        className="mx-auto hidden h-3.5 w-3.5 text-sky-400 sm:block"
                        aria-hidden="true"
                      />
                      <div className="rounded-lg border border-sky-500/30 bg-sky-950/30 px-2.5 py-2">
                        <div className="text-[10px] text-sky-300/80">
                          {isDirectMode ? "LOCAL ENGINE" : "GITHUB ACTIONS"}
                        </div>
                        <div className="mt-0.5 truncate font-semibold text-sky-300">
                          {isDirectMode ? "manifest --amend" : activeGhRepo}
                        </div>
                      </div>
                      <ArrowRight
                        className="mx-auto hidden h-3.5 w-3.5 text-emerald-400 sm:block"
                        aria-hidden="true"
                      />
                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-2.5 py-2">
                        <div className="text-[10px] text-emerald-300/80">
                          TARGET REGISTRY
                        </div>
                        <div className="mt-0.5 truncate font-semibold text-emerald-300">
                          {studioState.registry || "acr:cn-shanghai"}
                        </div>
                      </div>
                    </div>

                    {/* 实时联动命令摘要 */}
                    <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3.5">
                      <div className="flex items-start gap-2 text-slate-200">
                        <span className="select-none text-sky-400">$</span>
                        <div className="min-w-0 break-all leading-relaxed">
                          <span className="font-semibold text-emerald-300">
                            {quickMode === "plan"
                              ? "gh workflow run sync.yml"
                              : isDirectMode
                                ? "ocisail sync"
                                : "ocisail dispatch"}
                          </span>{" "}
                          {quickMode === "plan" ? (
                            <>
                              <span className="text-sky-300">--raw-field</span>{" "}
                              <span className="text-amber-300">
                                registry=
                                {studioState.registry || "acr:cn-shanghai"}
                              </span>{" "}
                              {studioState.namespace ? (
                                <>
                                  <span className="text-sky-300">
                                    --raw-field
                                  </span>{" "}
                                  <span className="text-amber-300">
                                    namespace={studioState.namespace}
                                  </span>{" "}
                                </>
                              ) : null}
                              <span className="text-sky-300">--raw-field</span>{" "}
                              <span className="text-slate-200">
                                naming={studioState.naming}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="text-sky-300">--registry</span>{" "}
                              <span className="text-amber-300">
                                {studioState.registry || "acr:cn-shanghai"}
                              </span>{" "}
                              {studioState.namespace ? (
                                <>
                                  <span className="text-sky-300">
                                    --namespace
                                  </span>{" "}
                                  <span className="text-amber-300">
                                    {studioState.namespace}
                                  </span>{" "}
                                </>
                              ) : null}
                              <span className="text-sky-300">--naming</span>{" "}
                              <span className="text-slate-200">
                                {studioState.naming}
                              </span>{" "}
                              {isDirectMode ? (
                                <span className="text-sky-300">--cleanup</span>
                              ) : (
                                <>
                                  <span className="text-sky-300">
                                    --profile
                                  </span>{" "}
                                  <span className="text-slate-200">
                                    {studioState.profile}
                                  </span>{" "}
                                  <span className="text-sky-300">--watch</span>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 多架构 Manifest 探测详情 */}
                    <div className="space-y-2 rounded-xl border border-slate-800/90 bg-slate-900/65 p-3.5">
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
                      <div className="truncate text-slate-300">
                        {activeSource}
                      </div>
                      <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/85 px-2.5 py-1.5">
                          <span className="text-slate-200">linux/amd64</span>
                          <span className="text-emerald-400">✓ digest</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/85 px-2.5 py-1.5">
                          <span className="text-slate-200">linux/arm64</span>
                          <span className="text-emerald-400">✓ digest</span>
                        </div>
                      </div>
                    </div>

                    {/* 加密凭据传输 */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-900/65 px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-200">
                        <Lock
                          className="h-3.5 w-3.5 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{t.termStep2}</span>
                      </span>
                      <span className="rounded bg-slate-950 px-2 py-0.5 text-[11px] text-amber-300">
                        {isDirectMode
                          ? "docker login --password-stdin"
                          : `${studioState.profile === "DEFAULT" ? "REGISTRY_*" : `${studioState.profile}_*`} · LibSodium`}
                      </span>
                    </div>

                    {/* 规范化最终目标地址 */}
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
                        host: {activeDomain}
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>

          {/* 底部齐平蓝图预设导轨条 */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--grid-line)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6 lg:px-8">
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

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </section>
  );
}
