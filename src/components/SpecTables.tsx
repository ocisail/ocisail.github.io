import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TranslationDict } from "../lib/i18n";
import type { NamingStrategy, PresetConfig, SecretProfile } from "../lib/oci";

type SpecTab = "presets" | "shorthands" | "profiles";

interface SpecTablesProps {
  t: TranslationDict;
  onLoadPreset: (preset: PresetConfig) => void;
}

// 蓝图导轨分栏规格参考表：支持一键载入上方工作台，窄屏通过 @container 查询无损折叠为语义化条目
export function SpecTables({ t, onLoadPreset }: SpecTablesProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>("presets");
  const tabRefs = useRef<Record<SpecTab, HTMLButtonElement | null>>({
    presets: null,
    shorthands: null,
    profiles: null,
  });

  const tabs: { key: SpecTab; label: string }[] = [
    { key: "presets", label: t.specTabPresets },
    { key: "shorthands", label: t.specTabShorthands },
    { key: "profiles", label: t.specTabProfiles },
  ];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const key = tabs[nextIdx].key;
      setActiveTab(key);
      tabRefs.current[key]?.focus();
    }
  };

  const presetRows: {
    input: string;
    domain: string;
    rule: string;
    sample: {
      registry: string;
      namespace: string;
      naming: NamingStrategy;
      profile: SecretProfile;
      imagesText: string;
    };
  }[] = [
    {
      input: "acr:<region>",
      domain: "registry.<region>.aliyuncs.com",
      rule: t.ruleAcr,
      sample: {
        registry: "acr:cn-shanghai",
        namespace: "online",
        naming: "leaf",
        profile: "ALIYUN",
        imagesText: "registry.k8s.io/kubectl:v1.32.0\napache/kafka:4.4.0 => kafka",
      },
    },
    {
      input: "dockerhub / hub",
      domain: "docker.io",
      rule: t.ruleDockerhub,
      sample: {
        registry: "dockerhub",
        namespace: "ocisail",
        naming: "leaf",
        profile: "DOCKERHUB",
        imagesText: "clickhouse:26.9\napache/kafka:4.4.0",
      },
    },
    {
      input: "ghcr",
      domain: "ghcr.io",
      rule: t.ruleGhcr,
      sample: {
        registry: "ghcr",
        namespace: "ocisail",
        naming: "preserve",
        profile: "GHCR",
        imagesText: "ghcr.io/oryd/hydra:v2.3.0",
      },
    },
    {
      input: "swr:<region>",
      domain: "swr.<region>.myhuaweicloud.com",
      rule: t.ruleSwr,
      sample: {
        registry: "swr:cn-east-3",
        namespace: "prod-org",
        naming: "auto",
        profile: "HUAWEI",
        imagesText: "clickhouse:26.9\napache/kafka:4.4.0 => :4.4.0-prod",
      },
    },
    {
      input: "quay",
      domain: "quay.io",
      rule: t.ruleQuay,
      sample: {
        registry: "quay",
        namespace: "ocisail",
        naming: "leaf",
        profile: "DEFAULT",
        imagesText: "clickhouse:26.9",
      },
    },
    {
      input: "ecr:<acct>.<region>",
      domain: "<acct>.dkr.ecr.<region>.amazonaws.com",
      rule: t.ruleEcr,
      sample: {
        registry: "ecr:123456789012.us-east-1",
        namespace: "platform",
        naming: "preserve",
        profile: "CUSTOM",
        imagesText: "registry.k8s.io/kubectl:v1.32.0",
      },
    },
    {
      input: "gar:<location>",
      domain: "<location>-docker.pkg.dev",
      rule: t.ruleGar,
      sample: {
        registry: "gar:us-central1",
        namespace: "my-gcp-proj/containers",
        naming: "leaf",
        profile: "CUSTOM",
        imagesText: "apache/kafka:4.4.0",
      },
    },
    {
      input: "tcr",
      domain: "ccr.ccs.tencentyun.com",
      rule: t.ruleTcr,
      sample: {
        registry: "tcr",
        namespace: "online",
        naming: "leaf",
        profile: "CUSTOM",
        imagesText: "registry.k8s.io/kubectl:v1.32.0",
      },
    },
    {
      input: "harbor.company.com:8443",
      domain: "harbor.company.com:8443",
      rule: t.ruleHarbor,
      sample: {
        registry: "harbor.company.com:8443",
        namespace: "platform/infra",
        naming: "preserve",
        profile: "HARBOR",
        imagesText: "apache/kafka:4.4.0 => :4.4.0-verified",
      },
    },
  ];

  const shorthandRows = [
    {
      expr: "clickhouse:26.9",
      resolved: "swr.cn-east-3.myhuaweicloud.com/ocisail/clickhouse:26.9",
      desc: t.inh1,
    },
    {
      expr: "apache/kafka:4.4.0 => kafka",
      resolved: "swr.cn-east-3.myhuaweicloud.com/ocisail/kafka:4.4.0",
      desc: t.inh2,
    },
    {
      expr: "apache/kafka:4.4.0 => :4.4.0-prod",
      resolved:
        "swr.cn-east-3.myhuaweicloud.com/ocisail/apache-kafka:4.4.0-prod",
      desc: t.inh3,
    },
    {
      expr: "apache/kafka:4.4.0 => dockerhub/myuser/",
      resolved: "docker.io/myuser/apache-kafka:4.4.0",
      desc: t.inh4,
    },
    {
      expr: "org/app@sha256:0123456789ab...",
      resolved:
        "swr.cn-east-3.myhuaweicloud.com/ocisail/org-app:sha256-0123456789ab",
      desc: t.inh5,
    },
  ];

  const profileRows = [
    { name: "DEFAULT", user: "REGISTRY_USERNAME", pass: "REGISTRY_PASSWORD" },
    { name: "ALIYUN", user: "ALIYUN_USERNAME", pass: "ALIYUN_PASSWORD" },
    {
      name: "DOCKERHUB",
      user: "DOCKERHUB_USERNAME",
      pass: "DOCKERHUB_PASSWORD",
    },
    {
      name: "GHCR",
      user: "GHCR_USERNAME",
      pass: "GHCR_PASSWORD / GHCR_TOKEN",
    },
    {
      name: "HUAWEI",
      user: "HUAWEI_USERNAME / SWR_USERNAME",
      pass: "HUAWEI_PASSWORD / SWR_PASSWORD",
    },
    { name: "HARBOR", user: "HARBOR_USERNAME", pass: "HARBOR_PASSWORD" },
    { name: "CUSTOM", user: "CUSTOM_USERNAME", pass: "CUSTOM_PASSWORD" },
  ];

  return (
    <section id="specs" aria-labelledby="specs-heading" className="bp-band">
      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core bp-core--cross px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-4xl space-y-2">
              <h2
                id="specs-heading"
                className="text-[clamp(1.55rem,1.2rem+1.3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                {t.specsTitle}
              </h2>
              <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.specsLead}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Specification reference tables"
              className="flex overflow-x-auto rounded-xl border border-[var(--grid-line)] bg-[var(--bg-surface)] p-1"
            >
              {tabs.map((tab, idx) => {
                const selected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    ref={(el) => {
                      tabRefs.current[tab.key] = el;
                    }}
                    id={`spec-tab-${tab.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.key)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`spec-tab-pill relative min-h-[2.25rem] flex-none cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      selected
                        ? "bg-[var(--accent-soft)] text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === "presets" ? (
            <div role="tabpanel" aria-labelledby="spec-tab-presets">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="caption-presets"
                className="spec-table-region"
              >
                <table
                  className="spec-table"
                  style={
                    {
                      "--col-2": `"${t.thDomain}"`,
                      "--col-3": `"${t.thHierarchy}"`,
                    } as CSSProperties
                  }
                >
                  <caption id="caption-presets">{t.specTabPresets}</caption>
                  <thead>
                    <tr>
                      <th>{t.thPreset}</th>
                      <th>{t.thDomain}</th>
                      <th>{t.thHierarchy}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {presetRows.map((row) => (
                      <tr key={row.input}>
                        <th>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span>{row.input}</span>
                            <a
                              href="#studio"
                              onClick={() =>
                                onLoadPreset({
                                  id: row.input,
                                  label: row.input,
                                  ...row.sample,
                                })
                              }
                              className="inline-flex items-center gap-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-sans text-[11px] font-semibold text-[var(--accent-brand)] no-underline hover:border-[var(--accent-brand)]"
                            >
                              <span>{t.loadInStudio}</span>
                              <ArrowUpRight
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </th>
                        <td>
                          <code className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
                            {row.domain}
                          </code>
                        </td>
                        <td className="text-[var(--ink-secondary)]">
                          {row.rule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeTab === "shorthands" ? (
            <div role="tabpanel" aria-labelledby="spec-tab-shorthands">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="caption-shorthands"
                className="spec-table-region"
              >
                <table
                  className="spec-table"
                  style={
                    {
                      "--col-2": `"${t.thResolved}"`,
                      "--col-3": `"${t.thInherited}"`,
                    } as CSSProperties
                  }
                >
                  <caption id="caption-shorthands">
                    {t.specTabShorthands}
                  </caption>
                  <thead>
                    <tr>
                      <th>{t.thRule}</th>
                      <th>{t.thResolved}</th>
                      <th>{t.thInherited}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shorthandRows.map((row) => (
                      <tr key={row.expr}>
                        <th>{row.expr}</th>
                        <td>
                          <code className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs break-all">
                            {row.resolved}
                          </code>
                        </td>
                        <td className="text-[var(--ink-secondary)]">
                          {row.desc}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeTab === "profiles" ? (
            <div role="tabpanel" aria-labelledby="spec-tab-profiles">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="caption-profiles"
                className="spec-table-region"
              >
                <table
                  className="spec-table"
                  style={
                    {
                      "--col-2": `"${t.thUserSecret}"`,
                      "--col-3": `"${t.thPassSecret}"`,
                    } as CSSProperties
                  }
                >
                  <caption id="caption-profiles">{t.specTabProfiles}</caption>
                  <thead>
                    <tr>
                      <th>{t.thProfile}</th>
                      <th>{t.thUserSecret}</th>
                      <th>{t.thPassSecret}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profileRows.map((row) => (
                      <tr key={row.name}>
                        <th>{row.name}</th>
                        <td>
                          <code className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
                            {row.user}
                          </code>
                        </td>
                        <td>
                          <code className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
                            {row.pass}
                          </code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </section>
  );
}
