// 与 Rust 核心引擎 `src/reference.rs` 1:1 对齐的 OCI 镜像引用解析、简写展开与命令生成器

export type NamingStrategy = "leaf" | "auto" | "preserve";
export type SecretProfile =
  | "ALIYUN"
  | "DEFAULT"
  | "DOCKERHUB"
  | "GHCR"
  | "HUAWEI"
  | "HARBOR"
  | "CUSTOM";

export interface StudioDefaults {
  registry: string;
  namespace: string;
  naming: NamingStrategy;
  profile: SecretProfile;
  repo: string;
  tag: string;
  username: string;
  ghRepo: string;
  imagesText: string;
  longFlags: boolean;
}

export interface ResolvedMapping {
  line: string;
  ok: true;
  source: string;
  sourceHost: string;
  target: string;
  registry: string;
  namespace: string | null;
}

export interface FailedMapping {
  line: string;
  ok: false;
  error: string;
}

export type MappingOutcome = ResolvedMapping | FailedMapping;

export interface PresetConfig {
  id: string;
  label: string;
  registry: string;
  namespace: string;
  naming: NamingStrategy;
  profile: SecretProfile;
  imagesText: string;
}

export const STUDIO_PRESETS: PresetConfig[] = [
  {
    id: "acr",
    label: "acr:cn-shanghai",
    registry: "acr:cn-shanghai",
    namespace: "online",
    naming: "leaf",
    profile: "ALIYUN",
    imagesText: "registry.k8s.io/kubectl:v1.32.0\napache/kafka:4.4.0 => kafka",
  },
  {
    id: "dockerhub",
    label: "dockerhub",
    registry: "dockerhub",
    namespace: "ocisail",
    naming: "leaf",
    profile: "DOCKERHUB",
    imagesText: "clickhouse:26.9\napache/kafka:4.4.0",
  },
  {
    id: "ghcr",
    label: "ghcr",
    registry: "ghcr",
    namespace: "ocisail",
    naming: "preserve",
    profile: "GHCR",
    imagesText: "ghcr.io/oryd/hydra:v2.3.0\napache/kafka:4.4.0 => infra/kafka:4.4.0",
  },
  {
    id: "swr",
    label: "swr:cn-east-3",
    registry: "swr:cn-east-3",
    namespace: "prod-org",
    naming: "auto",
    profile: "HUAWEI",
    imagesText: "clickhouse:26.9\napache/kafka:4.4.0 => :4.4.0-prod",
  },
  {
    id: "ecr",
    label: "ecr:us-east-1",
    registry: "ecr:123456789012.us-east-1",
    namespace: "platform",
    naming: "preserve",
    profile: "CUSTOM",
    imagesText: "registry.k8s.io/kubectl:v1.32.0\nredis:7.4-alpine",
  },
  {
    id: "harbor",
    label: "harbor:8443",
    registry: "harbor.company.com:8443",
    namespace: "platform/infra",
    naming: "preserve",
    profile: "HARBOR",
    imagesText: "apache/kafka:4.4.0 => :4.4.0-verified",
  },
];

const PRESET_TOKENS = new Set([
  "dockerhub",
  "hub",
  "docker",
  "ghcr",
  "quay",
  "mcr",
  "gcr",
  "tcr",
  "ccr",
]);

function isPresetToken(seg: string): boolean {
  const s = seg.toLowerCase();
  return (
    PRESET_TOKENS.has(s) ||
    s.startsWith("acr:") ||
    s.startsWith("aliyun:") ||
    s.startsWith("swr:") ||
    s.startsWith("huawei:") ||
    s.startsWith("ecr:") ||
    s.startsWith("gar:") ||
    s.startsWith("pkgdev:")
  );
}

function looksLikeRegistryOrPreset(seg: string): boolean {
  return (
    seg === "localhost" ||
    seg.includes(".") ||
    seg.includes(":") ||
    isPresetToken(seg)
  );
}

// 展开预设简写并校验目标 Registry 域名
export function normalizeRegistryDomain(raw: string): string {
  const cleaned = (raw || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
    .toLowerCase();
  if (!cleaned) throw new Error("Registry domain is required");

  if (
    [
      "dockerhub",
      "hub",
      "docker",
      "docker.io",
      "index.docker.io",
      "registry-1.docker.io",
    ].includes(cleaned)
  ) {
    return "docker.io";
  }
  if (cleaned === "ghcr" || cleaned === "ghcr.io") return "ghcr.io";
  if (cleaned === "quay" || cleaned === "quay.io") return "quay.io";
  if (cleaned === "mcr" || cleaned === "mcr.microsoft.com")
    return "mcr.microsoft.com";
  if (cleaned === "gcr" || cleaned === "gcr.io") return "gcr.io";
  if (cleaned === "tcr" || cleaned === "ccr") return "ccr.ccs.tencentyun.com";

  if (cleaned.startsWith("acr:") || cleaned.startsWith("aliyun:")) {
    const region = cleaned.split(":")[1];
    if (!region || !/^[a-z0-9-]+$/.test(region)) {
      throw new Error(`Invalid ACR region in "${raw}"`);
    }
    return `registry.${region}.aliyuncs.com`;
  }
  if (cleaned.startsWith("swr:") || cleaned.startsWith("huawei:")) {
    const region = cleaned.split(":")[1];
    if (!region || !/^[a-z0-9-]+$/.test(region)) {
      throw new Error(`Invalid SWR region in "${raw}"`);
    }
    return `swr.${region}.myhuaweicloud.com`;
  }
  if (cleaned.startsWith("gar:") || cleaned.startsWith("pkgdev:")) {
    const loc = cleaned.split(":")[1];
    if (!loc || !/^[a-z0-9-]+$/.test(loc)) {
      throw new Error(`Invalid GAR location in "${raw}"`);
    }
    return `${loc}-docker.pkg.dev`;
  }
  if (cleaned.startsWith("ecr:")) {
    const spec = cleaned.slice(4);
    const dot = spec.indexOf(".");
    if (dot <= 0 || dot === spec.length - 1) {
      throw new Error("Expected ecr:<account_id>.<region>");
    }
    return `${spec.slice(0, dot)}.dkr.ecr.${spec.slice(dot + 1)}.amazonaws.com`;
  }

  if (cleaned.includes("/") || /\s/.test(cleaned)) {
    throw new Error(`Invalid registry domain "${raw}"`);
  }
  return cleaned;
}

function parseSourceImage(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) {
    throw new Error(`Invalid source image "${raw}"`);
  }

  let beforeDigest = trimmed;
  let digest: string | null = null;
  const atIdx = trimmed.indexOf("@");
  if (atIdx !== -1) {
    beforeDigest = trimmed.slice(0, atIdx);
    digest = trimmed.slice(atIdx + 1);
  }

  const lastSlash = beforeDigest.lastIndexOf("/");
  const lastColon = beforeDigest.lastIndexOf(":");
  let repoWithOptReg = beforeDigest;
  let tag: string | null = null;
  if (lastColon !== -1 && lastColon > lastSlash) {
    repoWithOptReg = beforeDigest.slice(0, lastColon);
    tag = beforeDigest.slice(lastColon + 1);
    if (!/^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$/.test(tag)) {
      throw new Error(`Invalid tag "${tag}"`);
    }
  }

  const firstSlash = repoWithOptReg.indexOf("/");
  let registry: string | null = null;
  let repoPath = repoWithOptReg;
  if (firstSlash !== -1) {
    const first = repoWithOptReg.slice(0, firstSlash);
    if (first === "localhost" || first.includes(".") || first.includes(":")) {
      registry = normalizeRegistryDomain(first);
      repoPath = repoWithOptReg.slice(firstSlash + 1);
    }
  }

  if (registry === "docker.io" && repoPath.startsWith("library/")) {
    repoPath = repoPath.slice("library/".length);
  }
  if (!repoPath) throw new Error(`Missing repository name in "${raw}"`);

  const effectiveTag = tag
    ? tag
    : digest
      ? `sha256-${(digest.split(":")[1] || digest).slice(0, 12)}`
      : "latest";

  return {
    raw: trimmed,
    registry: registry || "docker.io",
    repoPath,
    effectiveTag,
  };
}

// 解析单行规则并校验目标平台层级约束
export function resolveMappingLine(
  line: string,
  defaults: Pick<
    StudioDefaults,
    "registry" | "namespace" | "naming" | "repo" | "tag"
  >,
): ResolvedMapping {
  const cleanLine = line.replace(/\s+#.*$/, "").trim();
  let srcRaw = cleanLine;
  let inlineTarget: string | null = null;

  const arrowMatch = cleanLine.match(/^(.*?)\s*(?:=>|->)\s*(.+)$/);
  if (arrowMatch) {
    srcRaw = arrowMatch[1].trim();
    inlineTarget = arrowMatch[2].trim();
  } else {
    const parts = cleanLine.split(/\s+/);
    if (parts.length === 2) {
      srcRaw = parts[0];
      inlineTarget = parts[1];
    } else if (parts.length > 2) {
      throw new Error(`Invalid rule "${cleanLine}"`);
    }
  }

  const src = parseSourceImage(srcRaw);
  let registry = normalizeRegistryDomain(defaults.registry);
  let namespace: string | null =
    (defaults.namespace || "")
      .trim()
      .replace(/^\/+|\/+$/g, "")
      .toLowerCase() || null;
  let repo: string | null =
    (defaults.repo || "")
      .trim()
      .replace(/^\/+|\/+$/g, "")
      .toLowerCase() || null;
  let tag: string | null = (defaults.tag || "").trim() || null;

  if (inlineTarget) {
    if (inlineTarget.startsWith(":")) {
      tag = inlineTarget.slice(1);
    } else {
      const reuseRepo = inlineTarget.endsWith("/");
      const core = inlineTarget.replace(/\/+$/, "");
      const lastSlash = core.lastIndexOf("/");
      const lastColon = core.lastIndexOf(":");
      const hasTag =
        lastColon !== -1 &&
        !reuseRepo &&
        (lastSlash !== -1 ? lastColon > lastSlash : !isPresetToken(core));

      let pathPart = core;
      if (hasTag) {
        tag = core.slice(lastColon + 1);
        pathPart = core.slice(0, lastColon);
      }

      if (reuseRepo) {
        const firstSlash = pathPart.indexOf("/");
        if (firstSlash !== -1) {
          const first = pathPart.slice(0, firstSlash);
          const rest = pathPart.slice(firstSlash + 1);
          if (looksLikeRegistryOrPreset(first)) {
            registry = normalizeRegistryDomain(first);
            namespace = rest ? rest.toLowerCase() : null;
          } else {
            namespace = pathPart.toLowerCase();
          }
        } else if (looksLikeRegistryOrPreset(pathPart)) {
          registry = normalizeRegistryDomain(pathPart);
        } else {
          namespace = pathPart.toLowerCase();
        }
        repo = null;
      } else {
        const segs = pathPart.split("/");
        if (segs.length === 1) {
          repo = segs[0].toLowerCase();
        } else if (segs.length === 2) {
          if (looksLikeRegistryOrPreset(segs[0])) {
            registry = normalizeRegistryDomain(segs[0]);
            namespace = null;
            repo = segs[1].toLowerCase();
          } else {
            namespace = segs[0].toLowerCase();
            repo = segs[1].toLowerCase();
          }
        } else if (looksLikeRegistryOrPreset(segs[0])) {
          registry = normalizeRegistryDomain(segs[0]);
          namespace = segs.slice(1, -1).join("/").toLowerCase();
          repo = (segs.at(-1) || "").toLowerCase();
        } else {
          namespace = segs.slice(0, -1).join("/").toLowerCase();
          repo = (segs.at(-1) || "").toLowerCase();
        }
      }
    }
  }

  if (!repo) {
    if (defaults.naming === "leaf") {
      const idx = src.repoPath.lastIndexOf("/");
      repo = (idx === -1 ? src.repoPath : src.repoPath.slice(idx + 1)).toLowerCase();
    } else if (defaults.naming === "preserve") {
      repo = src.repoPath.toLowerCase();
    } else {
      repo = src.repoPath.replaceAll("/", "-").toLowerCase();
    }
  }

  const finalTag = tag || src.effectiveTag;
  if (!/^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$/.test(finalTag)) {
    throw new Error(`Invalid target tag "${finalTag}"`);
  }

  const singleLevelOnly =
    registry === "docker.io" ||
    registry.endsWith(".aliyuncs.com") ||
    registry.endsWith(".myhuaweicloud.com") ||
    registry === "quay.io" ||
    registry === "ccr.ccs.tencentyun.com";

  if (singleLevelOnly) {
    if (!namespace) {
      throw new Error(`${registry} requires a namespace / organization`);
    }
    if (namespace.includes("/")) {
      throw new Error(`${registry} only supports a single-level namespace`);
    }
    if (repo.includes("/")) {
      throw new Error(
        `${registry} requires a single-level image name (choose leaf or auto)`,
      );
    }
  }

  const fullTarget = namespace
    ? `${registry}/${namespace}/${repo}:${finalTag}`
    : `${registry}/${repo}:${finalTag}`;

  return {
    line,
    ok: true,
    source: src.raw,
    sourceHost: src.registry,
    target: fullTarget,
    registry,
    namespace,
  };
}

export function shellQuote(val: string): string {
  if (/^[A-Za-z0-9_./:@-]+$/.test(val)) return val;
  return `'${val.replaceAll("'", "'\\''")}'`;
}

export function evaluateStudio(state: StudioDefaults) {
  const lines = state.imagesText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

  const outcomes: MappingOutcome[] = [];

  if (lines.length === 0) {
    outcomes.push({
      line: "(empty)",
      ok: false,
      error: "Add at least one source image rule.",
    });
  } else if (lines.length > 1 && state.repo.trim()) {
    outcomes.push({
      line: "--repo",
      ok: false,
      error:
        "Global image name override applies one name to all rows; leave it empty for batches or use inline 'source => name'.",
    });
  } else {
    for (const line of lines) {
      try {
        outcomes.push(resolveMappingLine(line, state));
      } catch (err) {
        outcomes.push({
          line,
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }
  }

  const hasError = outcomes.some((o) => !o.ok);
  const firstValid = outcomes.find((o): o is ResolvedMapping => o.ok) || null;

  const ghRepoFlag = state.longFlags ? "--repo" : "-R";
  const ghFieldFlag = state.longFlags ? "--raw-field" : "-f";
  const ghTypedFieldFlag = state.longFlags ? "--field" : "-F";
  const ghMethodFlag = state.longFlags ? "--method" : "-X";
  const ghBodyFlag = state.longFlags ? "--body" : "-b";

  const fRepo = state.longFlags ? "--github-repo" : "-R";
  const fReg = state.longFlags ? "--registry" : "-r";
  const fNs = state.longFlags ? "--namespace" : "-n";
  const fTag = state.longFlags ? "--tag" : "-t";
  const fUser = state.longFlags ? "--username" : "-u";

  const rawReg = state.registry.trim() || "acr:cn-shanghai";
  const regArg = shellQuote(rawReg);
  const nsTrim = state.namespace.trim();
  const repoTrim = state.repo.trim();
  const tagTrim = state.tag.trim();
  const username = state.username.trim() || "your-registry-user";
  const customGhRepo = state.ghRepo.trim();
  const useAutoFork = customGhRepo.length === 0;
  const ghRepoRef = useAutoFork ? '"$GH_REPO"' : shellQuote(customGhRepo);
  const imgArgs = lines.map((l) => `  ${shellQuote(l)}`).join(" \\\n");
  const joinedImages = lines.join("; ");

  const secretUserKey =
    state.profile === "DEFAULT"
      ? "REGISTRY_USERNAME"
      : `${state.profile}_USERNAME`;
  const secretPassKey =
    state.profile === "DEFAULT"
      ? "REGISTRY_PASSWORD"
      : `${state.profile}_PASSWORD`;

  const ghWorkflowFields = [
    `  ${ghFieldFlag} ${shellQuote(`registry=${rawReg}`)}`,
    nsTrim ? `  ${ghFieldFlag} ${shellQuote(`namespace=${nsTrim}`)}` : null,
    repoTrim ? `  ${ghFieldFlag} ${shellQuote(`repository=${repoTrim}`)}` : null,
    tagTrim ? `  ${ghFieldFlag} ${shellQuote(`tag=${tagTrim}`)}` : null,
    state.naming !== "auto"
      ? `  ${ghFieldFlag} naming=${state.naming}`
      : null,
    state.profile !== "DEFAULT"
      ? `  ${ghFieldFlag} secret_profile=${state.profile}`
      : null,
    joinedImages
      ? `  ${ghFieldFlag} ${shellQuote(`images=${joinedImages}`)}`
      : null,
  ].filter(Boolean) as string[];

  const forkHeaderLines = useAutoFork
    ? [
        `GH_REPO="$(gh api user --jq .login)/ocisail"`,
        ``,
        `# 0. First-time setup: cloud-fork to your GitHub account & enable Actions (run once)`,
        `gh repo fork ocisail/ocisail --clone=false --remote=false`,
        `gh api ${ghMethodFlag} PUT "repos/$GH_REPO/actions/permissions" ${ghTypedFieldFlag} enabled=true`,
        `gh workflow enable sync.yml ${ghRepoFlag} "$GH_REPO"`,
        ``,
      ]
    : [];

  const ghCmd = [
    ...forkHeaderLines,
    `# 1. Save encrypted GitHub Secrets in your repo (run once or when rotating)`,
    `gh secret set ${secretUserKey} ${ghRepoFlag} ${ghRepoRef} ${ghBodyFlag} ${shellQuote(username)}`,
    `gh secret set ${secretPassKey} ${ghRepoFlag} ${ghRepoRef} ${ghBodyFlag} '<YOUR_PASSWORD>'`,
    ``,
    `# 2. Trigger GitHub Actions cloud sync (daily command — zero local download)`,
    `gh workflow run sync.yml \\`,
    `  ${ghRepoFlag} ${ghRepoRef}${ghWorkflowFields.length > 0 ? ` \\\n${ghWorkflowFields.join(" \\\n")}` : ""}`,
    ``,
    `# 3. Optional: watch live cloud logs`,
    `gh run watch ${ghRepoFlag} ${ghRepoRef}`,
  ].join("\n");

  const commonFlags = [
    `  ${fReg} ${regArg}`,
    nsTrim ? `  ${fNs} ${shellQuote(nsTrim)}` : null,
    repoTrim ? `  --repo ${shellQuote(repoTrim)}` : null,
    tagTrim ? `  ${fTag} ${shellQuote(tagTrim)}` : null,
    state.naming !== "auto" ? `  --naming ${state.naming}` : null,
  ].filter(Boolean) as string[];

  const profileLine =
    state.profile !== "DEFAULT" ? `  --profile ${state.profile} \\` : null;
  const dispatchRepoLine = customGhRepo
    ? `  ${fRepo} ${shellQuote(customGhRepo)} \\`
    : null;

  const shCmd = [
    `# One-line binary install (no Rust & no local Docker required):`,
    `# curl -fsSL https://ocisail.github.io/install.sh | sh`,
    ``,
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail dispatch \\`,
    dispatchRepoLine,
    ...commonFlags.map((f) => `${f} \\`),
    profileLine,
    `  ${fUser} ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --watch${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const cliCmd = [
    `# Direct multi-arch binary transfer (for servers / intranet nodes WITH Docker):`,
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail sync \\`,
    ...commonFlags.map((f) => `${f} \\`),
    `  ${fUser} ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --cleanup${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ].join("\n");

  const fileCmd = [
    `# images.txt (ocisail ${fReg} ${regArg}${nsTrim ? ` ${fNs} ${shellQuote(nsTrim)}` : ""})`,
    ...lines,
  ].join("\n");

  let normalizedDomain = state.registry.trim();
  try {
    normalizedDomain = normalizeRegistryDomain(normalizedDomain);
  } catch {}

  const uiCmd = [
    `# GitHub Actions -> Sync Container Images -> Run workflow`,
    `images:         ${lines.join("; ")}`,
    `registry:       ${normalizedDomain}`,
    `namespace:      ${nsTrim || "(empty)"}`,
    `repository:     ${repoTrim || "(empty = inherit source image name)"}`,
    `tag:            ${tagTrim || "(empty = inherit source image tag)"}`,
    `naming:         ${state.naming}`,
    `platforms:      auto`,
    `secret_profile: ${state.profile}`,
  ].join("\n");

  return {
    lines,
    outcomes,
    hasError,
    firstValid,
    commands: {
      gh: ghCmd,
      sh: shCmd,
      cli: cliCmd,
      file: fileCmd,
      ui: uiCmd,
    },
  };
}
