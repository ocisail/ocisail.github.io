import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import type { TranslationDict } from "../lib/i18n";
import {
  STUDIO_PRESETS,
  type MappingOutcome,
  type NamingStrategy,
  type PresetConfig,
  type SecretProfile,
  type StudioDefaults,
} from "../lib/oci";
import { CopyButton } from "./CopyButton";
import { HighlightedCode } from "./CodeBlock";

type OutputTabKey = "sh" | "gh" | "cli" | "ui" | "file";

interface CommandStudioProps {
  t: TranslationDict;
  state: StudioDefaults;
  outcomes: MappingOutcome[];
  hasError: boolean;
  commands: Record<OutputTabKey, string>;
  onChange: (patch: Partial<StudioDefaults>) => void;
  onSelectPreset: (preset: PresetConfig) => void;
}

// 双栖目标仓库配置与 5 形态命令工作台（嵌入蓝图结构导轨与双层机械外框）
export function CommandStudio({
  t,
  state,
  outcomes,
  hasError,
  commands,
  onChange,
  onSelectPreset,
}: CommandStudioProps) {
  const [activeTab, setActiveTab] = useState<OutputTabKey>("sh");
  const tabRefs = useRef<Record<OutputTabKey, HTMLButtonElement | null>>({
    sh: null,
    gh: null,
    cli: null,
    ui: null,
    file: null,
  });
  const panelRefs = useRef<Record<OutputTabKey, HTMLDivElement | null>>({
    sh: null,
    gh: null,
    cli: null,
    ui: null,
    file: null,
  });

  const tabList: { key: OutputTabKey; label: string; headerFile: string }[] = [
    {
      key: "sh",
      label: t.tabSh,
      headerFile: "ocisail dispatch · GitHub Actions cloud (no local Docker)",
    },
    {
      key: "gh",
      label: t.tabGh,
      headerFile: "gh workflow run · zero binary download (no local Docker)",
    },
    {
      key: "cli",
      label: t.tabCli,
      headerFile: "ocisail sync · direct multi-arch transfer (requires Docker)",
    },
    {
      key: "ui",
      label: t.tabUi,
      headerFile: ".github/workflows/sync.yml · workflow_dispatch inputs",
    },
    {
      key: "file",
      label: t.tabFile,
      headerFile: "images.txt · declarative batch list",
    },
  ];

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    for (const item of tabList) {
      const panel = panelRefs.current[item.key];
      if (!panel) continue;
      if (item.key === activeTab) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      const onBeforeMatch = () => setActiveTab(item.key);
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", onBeforeMatch),
      );
    }
    return () => {
      for (const fn of cleanups) fn();
    };
  }, [activeTab]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabList.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + tabList.length) % tabList.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabList.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const targetKey = tabList[nextIdx].key;
      setActiveTab(targetKey);
      const btn = tabRefs.current[targetKey];
      btn?.focus();
      btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const focusgroupAttrs = {
    focusgroup: "tablist nomemory",
  } as Record<string, string>;

  return (
    <section id="studio" aria-labelledby="studio-heading" className="bp-band">
      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core bp-core--cross px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-4xl space-y-2">
              <h2
                id="studio-heading"
                className="text-[clamp(1.55rem,1.2rem+1.3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                {t.studioTitle}
              </h2>
              <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.studioLead}
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                hasError
                  ? "border-[var(--err-border)] bg-[var(--err-bg)] text-[var(--err-ink)]"
                  : "border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok-ink)]"
              }`}
            >
              {hasError ? (
                <AlertTriangle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{hasError ? t.statusInvalid : t.statusValid}</span>
            </span>
          </div>

          {/* 双层机械外框包裹的分割式命令工作台 */}
          <div className="bezel-frame">
            <div className="overflow-hidden rounded-[0.8125rem] border border-[var(--grid-line)] bg-[var(--bg-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--grid-line)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6">
                <div
                  role="group"
                  aria-label="Target registry presets"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {STUDIO_PRESETS.map((preset) => {
                    const active = state.registry.trim() === preset.registry;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelectPreset(preset)}
                        className={`min-h-[2rem] cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--accent-brand)] bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)] select-none">
                  <input
                    type="checkbox"
                    checked={state.longFlags}
                    onChange={(e) => onChange({ longFlags: e.target.checked })}
                    className="h-4 w-4 cursor-pointer rounded"
                  />
                  <span>{t.longFlagsLabel}</span>
                </label>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* 左栏：结构化四元组参数输入 + 实时映射表 */}
                <div className="min-w-0 space-y-4 border-b border-[var(--grid-line)] p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-registry"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblRegistry}
                      </label>
                      <input
                        id="studio-registry"
                        type="text"
                        value={state.registry}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) => onChange({ registry: e.target.value })}
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-namespace"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblNamespace}
                      </label>
                      <input
                        id="studio-namespace"
                        type="text"
                        value={state.namespace}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) =>
                          onChange({ namespace: e.target.value })
                        }
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-naming"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblNaming}
                      </label>
                      <select
                        id="studio-naming"
                        value={state.naming}
                        onChange={(e) =>
                          onChange({ naming: e.target.value as NamingStrategy })
                        }
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <option value="leaf">
                          leaf (apache/kafka -&gt; kafka)
                        </option>
                        <option value="auto">
                          auto / flatten (apache-kafka)
                        </option>
                        <option value="preserve">
                          preserve (apache/kafka)
                        </option>
                      </select>
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-profile"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblProfile}
                      </label>
                      <select
                        id="studio-profile"
                        value={state.profile}
                        onChange={(e) =>
                          onChange({
                            profile: e.target.value as SecretProfile,
                          })
                        }
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <option value="ALIYUN">ALIYUN (ALIYUN_*)</option>
                        <option value="DEFAULT">DEFAULT (REGISTRY_*)</option>
                        <option value="DOCKERHUB">
                          DOCKERHUB (DOCKERHUB_*)
                        </option>
                        <option value="GHCR">GHCR (GHCR_*)</option>
                        <option value="HUAWEI">HUAWEI (HUAWEI_*)</option>
                        <option value="HARBOR">HARBOR (HARBOR_*)</option>
                        <option value="CUSTOM">CUSTOM (CUSTOM_*)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-repo"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblRepo}
                      </label>
                      <input
                        id="studio-repo"
                        type="text"
                        value={state.repo}
                        placeholder={t.phReuseRepo}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) => onChange({ repo: e.target.value })}
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-tag"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblTag}
                      </label>
                      <input
                        id="studio-tag"
                        type="text"
                        value={state.tag}
                        placeholder={t.phReuseTag}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) => onChange({ tag: e.target.value })}
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-user"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblUser}
                      </label>
                      <input
                        id="studio-user"
                        type="text"
                        value={state.username}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) => onChange({ username: e.target.value })}
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <label
                        htmlFor="studio-ghrepo"
                        className="block truncate text-xs font-semibold text-[var(--ink-secondary)]"
                      >
                        {t.lblGhRepo}
                      </label>
                      <input
                        id="studio-ghrepo"
                        type="text"
                        value={state.ghRepo}
                        placeholder={t.phGhRepo}
                        spellCheck={false}
                        autoComplete="off"
                        onChange={(e) => onChange({ ghRepo: e.target.value })}
                        className="min-h-[2.5rem] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)]"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <label
                      htmlFor="studio-images"
                      className="block text-xs font-semibold text-[var(--ink-secondary)]"
                    >
                      {t.lblImages}
                    </label>
                    <textarea
                      id="studio-images"
                      rows={3}
                      value={state.imagesText}
                      spellCheck={false}
                      onChange={(e) => onChange({ imagesText: e.target.value })}
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-xs leading-relaxed text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                    />
                  </div>

                  <div className="dot-chamber rounded-xl border border-[var(--grid-line)] bg-[var(--bg-canvas)] p-3.5">
                    <div className="mb-2 text-xs font-bold text-[var(--ink-secondary)]">
                      {t.previewHeader}
                    </div>
                    <ul className="m-0 list-none space-y-2 p-0 font-mono text-xs">
                      {outcomes.map((item, idx) =>
                        item.ok ? (
                          <li
                            key={idx}
                            className="flex flex-wrap items-baseline gap-1.5 break-all"
                          >
                            <span className="text-[var(--ink-primary)]">
                              {item.source}
                            </span>
                            <span className="font-bold text-[var(--accent-amber)]">
                              =&gt;
                            </span>
                            <span className="font-semibold text-[var(--accent-brand)]">
                              {item.target}
                            </span>
                          </li>
                        ) : (
                          <li
                            key={idx}
                            className="font-semibold break-words text-[var(--err-ink)]"
                          >
                            {item.line}: {item.error}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>

                {/* 右栏：5 形态输出终端舱 */}
                <div className="dot-chamber flex min-w-0 flex-col justify-between gap-4 bg-[var(--bg-canvas)] p-4 sm:p-6 lg:col-span-6">
                  <div className="min-w-0">
                    <div
                      role="tablist"
                      aria-label="Generated command formats"
                      {...focusgroupAttrs}
                      className="flex overflow-x-auto border-b border-[var(--grid-line)]"
                    >
                      {tabList.map((tab, idx) => {
                        const selected = activeTab === tab.key;
                        const startAttr = selected
                          ? ({ focusgroupstart: "" } as Record<string, string>)
                          : {};
                        return (
                          <button
                            key={tab.key}
                            ref={(el) => {
                              tabRefs.current[tab.key] = el;
                            }}
                            id={`studio-tab-${tab.key}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActiveTab(tab.key)}
                            onKeyDown={(e) => handleTabKeyDown(e, idx)}
                            {...startAttr}
                            className={`tab-underline relative min-h-[2.5rem] flex-none cursor-pointer px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                              selected
                                ? "text-[var(--accent-brand)]"
                                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="min-w-0">
                      {tabList.map((tab) => {
                        const codeId = `studio-out-${tab.key}`;
                        return (
                          <div
                            key={tab.key}
                            ref={(el) => {
                              panelRefs.current[tab.key] = el;
                            }}
                            role="tabpanel"
                            id={`studio-panel-${tab.key}`}
                            aria-labelledby={`studio-tab-${tab.key}`}
                          >
                            <div className="pt-4">
                              <div className="terminal-surface w-full overflow-hidden">
                                <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3.5 py-2">
                                  <span className="truncate font-mono text-[11px] font-medium text-slate-400">
                                    {tab.headerFile}
                                  </span>
                                  <CopyButton
                                    targetId={codeId}
                                    label={t.copyLabel}
                                    copiedText={t.copied}
                                    failedText={t.copyFailed}
                                    ariaLabel={`Copy ${tab.label}`}
                                  />
                                </div>
                                <pre className="m-0 overflow-x-auto p-4 text-xs leading-[1.68] text-slate-100">
                                  <code id={codeId}>
                                    <HighlightedCode code={commands[tab.key]} />
                                  </code>
                                </pre>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-[var(--grid-line)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-brand)]"
                      aria-hidden="true"
                    />
                    <p className="m-0">{t.securityHint}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </section>
  );
}
