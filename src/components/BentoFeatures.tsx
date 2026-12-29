import { ArrowRight } from "lucide-react";
import type { TranslationDict } from "../lib/i18n";

// 齐平细线结构蓝图矩阵（Flush Hairline Blueprint Matrix）：零同质化小图标卡片堆砌，直接内嵌真实双栖拓扑与 OCI 摘要证明
export function BentoFeatures({ t }: { t: TranslationDict }) {
  return (
    <section id="features" aria-labelledby="bento-heading" className="bp-band">
      <div className="bp-shell">
        <div aria-hidden="true" className="bp-gutter" />

        <div className="bp-core bp-core--cross px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="mb-9 max-w-4xl space-y-2">
            <h2
              id="bento-heading"
              className="text-[clamp(1.55rem,1.2rem+1.3vw,2.25rem)] leading-tight font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              {t.bentoTitle}
            </h2>
            <p className="max-w-[64ch] text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.bentoLead}
            </p>
          </div>

          {/* 齐平 1px 共享边框的 12 列技术蓝图矩阵 */}
          <div className="overflow-hidden rounded-2xl border border-[var(--grid-line)] bg-[var(--bg-surface)]">
            {/* 上排：7 + 5 非对称双主舱 */}
            <div className="grid grid-cols-1 divide-y divide-[var(--grid-line)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* 主舱 A (7 列)：无 Docker 云端 Actions vs 有 Docker 单二进制直连对照图 */}
              <article className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-7">
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {t.bento1Title}
                  </h3>
                  <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.bento1Body}
                  </p>
                </div>

                <div className="dot-chamber space-y-2.5 rounded-xl border border-[var(--grid-line)] bg-[var(--bg-canvas)] p-3.5 font-mono text-xs">
                  <div className="grid grid-cols-1 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                    <div>
                      <div className="text-[10px] font-semibold text-[var(--accent-brand)]">
                        NO LOCAL DOCKER
                      </div>
                      <div className="mt-0.5 font-bold text-[var(--ink-primary)]">
                        ocisail dispatch
                      </div>
                    </div>
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] sm:block"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[10px] text-[var(--ink-muted)]">
                        AUTO-FORK + SECRET
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                        GitHub Actions
                      </div>
                    </div>
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] sm:block"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[10px] text-[var(--ok-ink)]">
                        CLOUD PUSH
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--ok-ink)]">
                        ACR / SWR / Hub
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                    <div>
                      <div className="text-[10px] font-semibold text-[var(--accent-amber)]">
                        WITH DOCKER / INTRANET
                      </div>
                      <div className="mt-0.5 font-bold text-[var(--ink-primary)]">
                        ocisail sync
                      </div>
                    </div>
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] sm:block"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[10px] text-[var(--ink-muted)]">
                        DIRECT ENGINE
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                        manifest --amend
                      </div>
                    </div>
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[var(--ink-muted)] sm:block"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[10px] text-[var(--ok-ink)]">
                        INTRANET PUSH
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--ok-ink)]">
                        Harbor / Private
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* 主舱 B (5 列)：OCI Image Index 多架构合并树 */}
              <article className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-5">
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {t.bento2Title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.bento2Body}
                  </p>
                </div>

                <div className="dot-chamber space-y-2 rounded-xl border border-[var(--grid-line)] bg-[var(--bg-canvas)] p-3.5 font-mono text-xs">
                  <div className="truncate text-[11px] font-semibold text-[var(--ink-muted)]">
                    oci.image.index.v1+json (--amend)
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      ├─ linux/amd64
                    </span>
                    <span className="text-[var(--ok-ink)]">verified ✓</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      └─ linux/arm64
                    </span>
                    <span className="text-[var(--accent-brand)]">
                      merged ✓
                    </span>
                  </div>
                </div>
              </article>
            </div>

            {/* 下排：3 列齐平细线技术规格舱（每个均附真实命令/代码证据，拒绝空洞图标卡） */}
            <div className="grid grid-cols-1 divide-y divide-[var(--grid-line)] border-t border-[var(--grid-line)] md:grid-cols-3 md:divide-x md:divide-y-0">
              <article className="flex min-w-0 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                    {t.bento3Title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.bento3Body}
                  </p>
                </div>
                <code className="block truncate rounded-lg border border-[var(--grid-line)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--accent-brand)]">
                  apache/kafka:4.4.0 =&gt; :4.4.0-prod
                </code>
              </article>

              <article className="flex min-w-0 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                    {t.bento4Title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.bento4Body}
                  </p>
                </div>
                <code className="block truncate rounded-lg border border-[var(--grid-line)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]">
                  curl -fsSL https://ocisail.github.io/install.sh | sh
                </code>
              </article>

              <article className="flex min-w-0 flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                    {t.bento5Title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {t.bento5Body}
                  </p>
                </div>
                <code className="block truncate rounded-lg border border-[var(--grid-line)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ok-ink)]">
                  --retries 3 --cleanup --password-stdin
                </code>
              </article>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="bp-gutter" />
      </div>
    </section>
  );
}
