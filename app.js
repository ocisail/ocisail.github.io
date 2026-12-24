// Official interactive OCI target builder, accessible tabs, Invoker copy handler, and EN/ZH i18n

const I18N = {
  en: {
    navPresets: "Registries",
    navShorthands: "Shorthands",
    navAudit: "Architecture",
    navLlm: "llm.txt",
    themeAuto: "Theme",
    heroTitle: "Sync multi-arch container images to any registry without editing GitHub Secrets by hand.",
    heroLead: "A zero-dependency Rust CLI and GitHub Actions engine for Docker Hub, GHCR, Quay, Harbor, Alibaba Cloud ACR, Huawei Cloud SWR, AWS ECR, and private registries. Specify normalized domain, namespace, repository, and tag—or omit redundant parts to inherit directly from the source image.",
    ctaGithub: "GitHub Repository",
    ctaLlm: "Open llm.txt",
    fact1Key: "Zero-UI Dispatch",
    fact1Val: "Encrypt credentials client-side via <code>gh secret set</code> and trigger <code>sync.yml</code> in one command—safe even on public repositories.",
    fact2Key: "Adaptive Multi-Arch",
    fact2Val: "Inspects upstream OCI manifests automatically. Merges multi-arch lists idempotently (<code>--amend</code>) and never crashes on single-arch images.",
    fact3Key: "Pure Rust std",
    fact3Val: "Zero third-party crates in <code>Cargo.toml</code>. Compiles in under a second in CI with automatic retries and runner disk cleanup.",
    studioTitle: "Interactive Target & Dispatch Builder",
    pillValid: "OCI Validated",
    pillInvalid: "Validation Issue",
    lblRegistry: "Registry Domain / Preset",
    lblNamespace: "Namespace / Org",
    lblNaming: "Path Naming Mode",
    lblRepo: "Image Name Override (Optional)",
    lblTag: "Tag Override (Optional)",
    lblUser: "Username (for Command)",
    lblImages: "Source Images or Inline Shorthand Rules (one per line)",
    phReuseRepo: "Empty = reuse source image",
    phReuseTag: "Empty = reuse source tag",
    lblPreview: "Live Normalized Source => Target Mapping",
    tabGh: "gh Dispatch (Encrypted)",
    tabCli: "Local Rust CLI",
    tabFile: "images.txt",
    tabUi: "Actions UI Inputs",
    presetsTitle: "Canonical Registry Domains & Shorthand Presets",
    presetsIntro: "Pass any standard OCI Distribution v2 host (including custom ports like <code>harbor.example.com:8443</code>) or use concise presets that automatically enforce each platform's namespace hierarchy rules.",
    thPreset: "Preset / Input",
    thDomain: "Canonical Domain",
    thHierarchy: "Hierarchy & Path Rule",
    ruleDockerhub: "Two-level <code>&lt;user&gt;/&lt;single-repo&gt;:&lt;tag&gt;</code>; pairs naturally with <code>--naming leaf</code> or <code>flatten</code>.",
    ruleGhcr: "Supports single-level and multi-level repository paths under <code>&lt;owner&gt;/...</code>.",
    ruleAcr: "Alibaba Cloud ACR; enforces single-level repository names under <code>&lt;namespace&gt;</code>.",
    ruleSwr: "Huawei Cloud SWR; enforces single-level repository names under <code>&lt;organization&gt;</code>.",
    ruleEcr: "AWS Elastic Container Registry; optional namespace prefix with multi-segment paths.",
    ruleGar: "Google Artifact Registry; maps <code>&lt;project&gt;/&lt;repo&gt;/&lt;image&gt;:&lt;tag&gt;</code>.",
    ruleHarbor: "Any self-hosted Harbor, Nexus, Distribution v2, or Quay endpoint.",
    shortTitle: "Shorthand Mapping & Automatic Source Reuse",
    shortIntro: "Every component of a target image (registry, namespace, repository name, tag) has a deterministic default. Omit any field to inherit it directly from global flags or the copied source image.",
    thRule: "Rule Expression",
    thResolved: "Resolved Target (<code>--registry swr:cn-east-3 --namespace ocisail</code>)",
    thInherited: "Inherited Automatically",
    inh1: "Registry, namespace, image name (<code>clickhouse</code>), and tag (<code>26.9</code>).",
    inh2: "Registry, namespace, and source tag (<code>4.4.0</code>); overrides image name only.",
    inh3: "Registry, namespace, and flattened source image name; overrides tag only.",
    inh4: "Trailing <code>/</code> switches registry & namespace while reusing both image name and tag.",
    inh5: "Derives a safe deterministic digest tag instead of overwriting <code>:latest</code>.",
    auditTitle: "Engineering Audit: Deep Fixes Shipped in v0.2",
    auditIntro: "v0.2 replaces single-vendor branch forks with a modular, dependency-inverted Rust engine verified by strict <code>clippy::pedantic</code> lints and mock-runner unit tests.",
    aud1Title: "Unified Multi-Registry Engine",
    aud1Body: "Eliminated separate hardcoded branches for Alibaba Cloud ACR and Huawei Cloud SWR, along with the broken cross-branch workflow mismatch. One binary and one unified workflow now serve every OCI registry.",
    aud2Title: "Zero-Header-Leak Action Security",
    aud2Body: "Manual <code>workflow_dispatch</code> credentials are never referenced in YAML <code>env:</code> expressions (which GitHub prints in step headers before masking). Passwords are read and masked directly from <code>$GITHUB_EVENT_PATH</code> in memory, scrubbed on disk, and piped via <code>--password-stdin</code>.",
    aud3Title: "Upstream Manifest Probing & --amend",
    aud3Body: "Probes <code>docker manifest inspect --verbose</code> before pulling so single-arch upstream images never crash on missing <code>linux/arm64</code> manifests, and uses <code>manifest create --amend</code> for idempotent local re-runs.",
    aud4Title: "Retries, Fault Isolation & Disk Cleanup",
    aud4Body: "Transient registry timeouts retry automatically with backoff. Batch sync isolates per-image errors instead of panicking on image #1, and removes synced local layers after each push so GitHub Actions runners never run out of disk.",
    llmTitle: "AI Assistant Prompt Specification (llm.txt)",
    llmIntro: "Give any AI coding assistant instant mastery over <code>ocisail</code> flags, registry shorthands, and encrypted <code>gh</code> dispatch workflows.",
    copied: "Copied",
    copyFailed: "Copy failed",
    presetsCol2: "Canonical Domain",
    presetsCol3: "Hierarchy Rule",
    shortCol2: "Resolved Target",
    shortCol3: "Inherited Fields",
  },
  zh: {
    navPresets: "支持仓库",
    navShorthands: "简写语法",
    navAudit: "深度优化",
    navLlm: "llm.txt",
    themeAuto: "主题",
    heroTitle: "无需手工反复修改 GitHub Secrets，向任意仓库同步多架构容器镜像。",
    heroLead: "零第三方依赖的 Rust CLI 与 GitHub Actions 容器同步引擎，原生支持 Docker Hub、GHCR、Quay、Harbor、阿里云 ACR、华为云 SWR、腾讯云 TCR、AWS ECR 及自建私有仓库。支持按域名、命名空间、镜像名、Tag 规范填写，省略项自动从被复制的源镜像继承复用。",
    ctaGithub: "访问 GitHub 仓库",
    ctaLlm: "查看 llm.txt",
    fact1Key: "一键 gh 换仓触发",
    fact1Val: "在终端通过 <code>gh secret set</code> 客户端公钥加密更新凭据并触发 <code>sync.yml</code>，即使在公开仓库（Public）也绝对安全零泄露。",
    fact2Key: "自适应多架构探测",
    fact2Val: "拉取前自动探测上游 OCI Manifest。多架构镜像通过 <code>--amend</code> 幂等合并，遇到仅发布单架构的上游镜像自动优雅直推，绝不崩溃。",
    fact3Key: "纯标准库极速构建",
    fact3Val: "<code>Cargo.toml</code> 零外部依赖，CI 编译仅需约 1 秒；内置指数退避网络重试、批次容错汇总与 Runner 磁盘空间自动回收。",
    studioTitle: "交互式目标仓库规范化与命令生成器",
    pillValid: "OCI 规范校验通过",
    pillInvalid: "存在规范冲突",
    lblRegistry: "目标域名 / 预设简写",
    lblNamespace: "命名空间 / 组织名",
    lblNaming: "镜像名路径转换策略",
    lblRepo: "指定镜像名（可选，留空复用源镜像）",
    lblTag: "指定 Tag（可选，留空复用源 Tag）",
    lblUser: "登录用户名（用于生成命令）",
    lblImages: "源镜像列表或行内简写映射（每行一条）",
    phReuseRepo: "留空 = 自动复用源镜像名",
    phReuseTag: "留空 = 自动复用源镜像 Tag",
    lblPreview: "实时规范化解析预览（Source => Target）",
    tabGh: "gh 远程加密触发",
    tabCli: "本地 Rust CLI",
    tabFile: "images.txt",
    tabUi: "Actions 网页表单值",
    presetsTitle: "标准仓库域名与内置预设简写",
    presetsIntro: "既可填写任意符合 OCI Distribution v2 规范的域名（支持 <code>harbor.example.com:8443</code> 端口），也可使用内置简写自动校验各平台层级约束。",
    thPreset: "简写 / 输入值",
    thDomain: "展开后的标准域名",
    thHierarchy: "命名空间与路径约束",
    ruleDockerhub: "两级路径 <code>&lt;用户名&gt;/&lt;单层镜像名&gt;:&lt;tag&gt;</code>；推荐配合 <code>--naming leaf</code> 或 <code>flatten</code>。",
    ruleGhcr: "支持 <code>&lt;组织或用户&gt;/...</code> 下的单层或多级嵌套镜像路径。",
    ruleAcr: "阿里云容器镜像服务 ACR；自动校验 <code>&lt;命名空间&gt;</code> 下的单层仓库名约束。",
    ruleSwr: "华为云容器镜像服务 SWR；自动校验 <code>&lt;组织名&gt;</code> 下的单层仓库名约束。",
    ruleEcr: "AWS ECR 容器仓库；支持可选命名空间前缀与多级路径。",
    ruleGar: "Google Artifact Registry；支持 <code>&lt;项目&gt;/&lt;仓库&gt;/&lt;镜像&gt;:&lt;tag&gt;</code>。",
    ruleHarbor: "任意自建 Harbor、Nexus、Docker Registry v2 或 Quay 私有实例。",
    shortTitle: "简写映射语法与源镜像属性自动复用",
    shortIntro: "目标镜像的四个组成部分（域名、命名空间、镜像名、Tag）均支持确定性回退：省略任意字段即可自动复用全局配置或被复制源镜像的同名属性。",
    thRule: "规则表达式",
    thResolved: "解析结果（全局 <code>--registry swr:cn-east-3 --namespace ocisail</code>）",
    thInherited: "自动复用的属性",
    inh1: "完全复用全局域名、命名空间，以及源镜像名 <code>clickhouse</code> 与 Tag <code>26.9</code>。",
    inh2: "复用域名、命名空间与源 Tag <code>4.4.0</code>；仅覆盖目标镜像名为 <code>kafka</code>。",
    inh3: "复用域名、命名空间与展平源镜像名；仅将 Tag 改为 <code>4.4.0-prod</code>。",
    inh4: "末尾 <code>/</code> 表示临时切换目标域名与命名空间，同时自动复用源镜像名与源 Tag。",
    inh5: "无 Tag 的纯 Digest 引用自动派生确定性安全 Tag，绝不静默覆盖目标 <code>:latest</code>。",
    auditTitle: "深度工程审查：v0.2 核心修复与架构升级",
    auditIntro: "v0.2 彻底终结了按云厂商拆分分支的历史包袱，采用依赖倒置（DIP）模块化架构，并通过严格 <code>clippy::pedantic</code> 静态审查与无守护进程单元测试验证。",
    aud1Title: "统一全平台多仓库引擎",
    aud1Body: "消除了旧版 main（阿里云）与 huawei（华为云）分支割裂及工作流环境变量失配崩溃的缺陷，一套代码与单一工作流统一驱动所有仓库。",
    aud2Title: "零步骤头泄露的凭据安全架构",
    aud2Body: "不在 YAML 的 <code>env:</code> 表达式中直接引用手动输入的密码（防止 GitHub 在遮罩生效前将其打印在步骤折叠头中），改为内存直读 <code>$GITHUB_EVENT_PATH</code>、立即遮罩并擦除磁盘负载，全程走 <code>--password-stdin</code>。",
    aud3Title: "上游架构预探测与 --amend 幂等合并",
    aud3Body: "同步前预探测 <code>docker manifest inspect --verbose</code>，解决旧版遇到仅 x86 单架构镜像硬拉 arm64 直接崩溃的问题；<code>manifest create --amend</code> 确保本地重复执行完全幂等。",
    aud4Title: "退避重试、批次隔离与 CI 磁盘清理",
    aud4Body: "网络瞬态超时自动退避重试；批量同步单条失败不再直接 panic 中断整批任务；每张镜像推送后自动清理本地层缓存，杜绝 GitHub Actions 爆盘。",
    llmTitle: "AI 编程助手专用上下文提示词（llm.txt）",
    llmIntro: "将此提示词交给 Claude、ChatGPT、Gemini、Cursor 或 T3 Code，即可让 AI 精准生成符合规范的同步指令与简写映射。",
    copied: "已复制",
    copyFailed: "复制失败",
    presetsCol2: "展开域名",
    presetsCol3: "路径约束",
    shortCol2: "解析结果",
    shortCol3: "自动复用项",
  },
};

let currentLang = (() => {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "zh" || urlLang === "en") return urlLang;
  try {
    const saved = localStorage.getItem("ocisail-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
})();

// --- 1. Mirror of Rust `src/reference.rs` OCI & Shorthand Normalization ---
const PRESET_TOKENS = new Set(["dockerhub", "hub", "docker", "ghcr", "quay", "mcr", "gcr", "tcr", "ccr"]);

function isPresetToken(seg) {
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

function looksLikeRegistryOrPreset(seg) {
  return seg === "localhost" || seg.includes(".") || seg.includes(":") || isPresetToken(seg);
}

function normalizeRegistryDomain(raw) {
  let cleaned = (raw || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  if (!cleaned) throw new Error("Registry domain is required");

  if (["dockerhub", "hub", "docker", "docker.io", "index.docker.io", "registry-1.docker.io"].includes(cleaned)) {
    return "docker.io";
  }
  if (cleaned === "ghcr" || cleaned === "ghcr.io") return "ghcr.io";
  if (cleaned === "quay" || cleaned === "quay.io") return "quay.io";
  if (cleaned === "mcr" || cleaned === "mcr.microsoft.com") return "mcr.microsoft.com";
  if (cleaned === "gcr" || cleaned === "gcr.io") return "gcr.io";
  if (cleaned === "tcr" || cleaned === "ccr") return "ccr.ccs.tencentyun.com";

  if (cleaned.startsWith("acr:") || cleaned.startsWith("aliyun:")) {
    const region = cleaned.split(":")[1];
    if (!region || !/^[a-z0-9-]+$/.test(region)) throw new Error(`Invalid ACR region in "${raw}"`);
    return `registry.${region}.aliyuncs.com`;
  }
  if (cleaned.startsWith("swr:") || cleaned.startsWith("huawei:")) {
    const region = cleaned.split(":")[1];
    if (!region || !/^[a-z0-9-]+$/.test(region)) throw new Error(`Invalid SWR region in "${raw}"`);
    return `swr.${region}.myhuaweicloud.com`;
  }
  if (cleaned.startsWith("gar:") || cleaned.startsWith("pkgdev:")) {
    const loc = cleaned.split(":")[1];
    if (!loc || !/^[a-z0-9-]+$/.test(loc)) throw new Error(`Invalid GAR location in "${raw}"`);
    return `${loc}-docker.pkg.dev`;
  }
  if (cleaned.startsWith("ecr:")) {
    const spec = cleaned.slice(4);
    const dot = spec.indexOf(".");
    if (dot <= 0 || dot === spec.length - 1) throw new Error("Expected ecr:<account_id>.<region>");
    return `${spec.slice(0, dot)}.dkr.ecr.${spec.slice(dot + 1)}.amazonaws.com`;
  }

  if (cleaned.includes("/") || /\s/.test(cleaned)) {
    throw new Error(`Invalid registry domain "${raw}"`);
  }
  return cleaned;
}

function parseSourceImage(raw) {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) throw new Error(`Invalid source image "${raw}"`);

  let beforeDigest = trimmed;
  let digest = null;
  const atIdx = trimmed.indexOf("@");
  if (atIdx !== -1) {
    beforeDigest = trimmed.slice(0, atIdx);
    digest = trimmed.slice(atIdx + 1);
  }

  const lastSlash = beforeDigest.lastIndexOf("/");
  const lastColon = beforeDigest.lastIndexOf(":");
  let repoWithOptReg = beforeDigest;
  let tag = null;
  if (lastColon !== -1 && lastColon > lastSlash) {
    repoWithOptReg = beforeDigest.slice(0, lastColon);
    tag = beforeDigest.slice(lastColon + 1);
    if (!/^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$/.test(tag)) {
      throw new Error(`Invalid tag "${tag}"`);
    }
  }

  const firstSlash = repoWithOptReg.indexOf("/");
  let registry = null;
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

  return { raw: trimmed, registry, repoPath, effectiveTag };
}

function resolveLine(line, defaults) {
  const cleanLine = line.replace(/\s+#.*$/, "").trim();
  let srcRaw = cleanLine;
  let inlineTarget = null;

  const arrowMatch = cleanLine.match(/^(.*?)\s*(?:=>|->)\s*(.+)$/);
  if (arrowMatch) {
    srcRaw = arrowMatch[1].trim();
    inlineTarget = arrowMatch[2].trim();
  } else {
    const parts = cleanLine.split(/\s+/);
    if (parts.length === 2) {
      [srcRaw, inlineTarget] = parts;
    } else if (parts.length > 2) {
      throw new Error(`Invalid rule "${cleanLine}"`);
    }
  }

  const src = parseSourceImage(srcRaw);
  let registry = normalizeRegistryDomain(defaults.registry);
  let namespace = (defaults.namespace || "").trim().replace(/^\/+|\/+$/g, "").toLowerCase() || null;
  let repo = (defaults.repo || "").trim().replace(/^\/+|\/+$/g, "").toLowerCase() || null;
  let tag = (defaults.tag || "").trim() || null;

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
          repo = segs.at(-1).toLowerCase();
        } else {
          namespace = segs.slice(0, -1).join("/").toLowerCase();
          repo = segs.at(-1).toLowerCase();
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
    registry === "quay.io";

  if (singleLevelOnly) {
    if (!namespace) throw new Error(`${registry} requires a namespace / organization`);
    if (namespace.includes("/")) throw new Error(`${registry} only supports a single-level namespace`);
    if (repo.includes("/")) {
      throw new Error(`${registry} requires a single-level image name (choose leaf or auto/flatten instead of preserve)`);
    }
  }

  const fullTarget = namespace ? `${registry}/${namespace}/${repo}:${finalTag}` : `${registry}/${repo}:${finalTag}`;
  return { source: src.raw, target: fullTarget };
}

// --- 2. Live Builder Rendering ---
const elRegistry = document.getElementById("in-registry");
const elNamespace = document.getElementById("in-namespace");
const elNaming = document.getElementById("in-naming");
const elRepo = document.getElementById("in-repo");
const elTag = document.getElementById("in-tag");
const elUser = document.getElementById("in-user");
const elImages = document.getElementById("in-images");
const elResList = document.getElementById("resolution-list");
const elPill = document.getElementById("validation-pill");

const elOutGh = document.getElementById("out-gh");
const elOutCli = document.getElementById("out-cli");
const elOutFile = document.getElementById("out-file");
const elOutUi = document.getElementById("out-ui");
const presetChips = Array.from(document.querySelectorAll(".preset-chip"));

function shellQuote(val) {
  if (/^[A-Za-z0-9_./:@-]+$/.test(val)) return val;
  return `'${val.replaceAll("'", "'\\''")}'`;
}

function updateStudio() {
  const defaults = {
    registry: elRegistry.value,
    namespace: elNamespace.value,
    naming: elNaming.value,
    repo: elRepo.value,
    tag: elTag.value,
  };
  const username = elUser.value.trim() || "your-user";
  const lines = elImages.value
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

  for (const chip of presetChips) {
    chip.setAttribute("aria-pressed", String(chip.dataset.preset === defaults.registry.trim()));
  }

  elResList.replaceChildren();
  let hasError = false;

  if (lines.length > 1 && defaults.repo.trim()) {
    hasError = true;
    const li = document.createElement("li");
    li.className = "resolution-error";
    li.textContent = "Global Image Name Override applies one name to all rows; leave it empty for multiple images or use inline 'source => name' per line.";
    elResList.append(li);
  } else if (lines.length === 0) {
    hasError = true;
    const li = document.createElement("li");
    li.className = "resolution-error";
    li.textContent = "Add at least one source image above.";
    elResList.append(li);
  } else {
    for (const line of lines) {
      const li = document.createElement("li");
      li.className = "resolution-item";
      try {
        const res = resolveLine(line, defaults);
        const srcSpan = document.createElement("span");
        srcSpan.textContent = res.source;
        const arrow = document.createElement("span");
        arrow.className = "resolution-arrow";
        arrow.textContent = "=>";
        const dstSpan = document.createElement("span");
        dstSpan.className = "resolution-target";
        dstSpan.textContent = res.target;
        li.append(srcSpan, arrow, dstSpan);
      } catch (err) {
        hasError = true;
        li.className = "resolution-error";
        li.textContent = `${line} — ${err.message}`;
      }
      elResList.append(li);
    }
  }

  const dict = I18N[currentLang];
  elPill.dataset.invalid = String(hasError);
  elPill.textContent = hasError ? dict.pillInvalid : dict.pillValid;

  const regArg = shellQuote(defaults.registry.trim() || "dockerhub");
  const nsTrim = defaults.namespace.trim();
  const repoTrim = defaults.repo.trim();
  const tagTrim = defaults.tag.trim();
  const imgArgs = lines.map((l) => `  ${shellQuote(l)}`).join(" \\\n");

  const commonFlags = [
    `  --registry ${regArg}`,
    nsTrim ? `  --namespace ${shellQuote(nsTrim)}` : null,
    repoTrim ? `  --repo ${shellQuote(repoTrim)}` : null,
    tagTrim ? `  --tag ${shellQuote(tagTrim)}` : null,
    defaults.naming !== "auto" ? `  --naming ${defaults.naming}` : null,
  ].filter(Boolean);

  elOutGh.textContent = [
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail dispatch \\`,
    `  --github-repo ocisail/ocisail \\`,
    ...commonFlags.map((f) => `${f} \\`),
    `  --username ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --watch${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ].join("\n");

  elOutCli.textContent = [
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail sync \\`,
    ...commonFlags.map((f) => `${f} \\`),
    `  --username ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --cleanup${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ].join("\n");

  elOutFile.textContent = [
    `# images.txt (run with: ocisail --registry ${regArg}${nsTrim ? ` --namespace ${shellQuote(nsTrim)}` : ""})`,
    ...lines,
  ].join("\n");

  let normalizedDomain = defaults.registry.trim();
  try {
    normalizedDomain = normalizeRegistryDomain(normalizedDomain);
  } catch {}

  elOutUi.textContent = [
    `# GitHub Actions -> Sync Container Images -> Run workflow`,
    `images:         ${lines.join("; ")}`,
    `registry:       ${normalizedDomain}`,
    `namespace:      ${nsTrim || "(empty)"}`,
    `repository:     ${repoTrim || "(empty — reuses source image name)"}`,
    `tag:            ${tagTrim || "(empty — reuses source image tag)"}`,
    `naming:         ${defaults.naming}`,
    `platforms:      auto`,
    `secret_profile: DEFAULT`,
  ].join("\n");
}

for (const el of [elRegistry, elNamespace, elNaming, elRepo, elTag, elUser, elImages]) {
  el.addEventListener("input", updateStudio);
  el.addEventListener("change", updateStudio);
}

for (const chip of presetChips) {
  chip.addEventListener("click", () => {
    elRegistry.value = chip.dataset.preset;
    elNamespace.value = chip.dataset.ns;
    elNaming.value = chip.dataset.naming;
    updateStudio();
  });
}

// --- 3. Accessible Tabs with hidden="until-found" & beforematch sync ---
const tabs = Array.from(document.querySelectorAll('.tablist [role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));

function selectTab(nextTab, moveFocus = false) {
  for (let i = 0; i < tabs.length; i += 1) {
    const tab = tabs[i];
    const panel = panels[i];
    const active = tab === nextTab;
    tab.setAttribute("aria-selected", String(active));
    tab.toggleAttribute("focusgroupstart", active);
    tab.tabIndex = active ? 0 : -1;
    if (active) {
      panel.removeAttribute("hidden");
    } else {
      panel.setAttribute("hidden", "until-found");
    }
  }
  if (moveFocus) nextTab.focus();
  nextTab.scrollIntoView({ block: "nearest", inline: "nearest" });
}

for (let i = 0; i < tabs.length; i += 1) {
  const tab = tabs[i];
  const panel = panels[i];
  tab.addEventListener("click", () => selectTab(tab, false));
  panel.addEventListener("beforematch", () => selectTab(tab, false));

  // Fallback roving arrow keys when native focusgroup is unavailable
  if (!Object.hasOwn(HTMLElement.prototype, "focusGroup")) {
    tab.addEventListener("keydown", (event) => {
      let targetIdx = null;
      if (event.key === "ArrowRight") targetIdx = (i + 1) % tabs.length;
      else if (event.key === "ArrowLeft") targetIdx = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") targetIdx = 0;
      else if (event.key === "End") targetIdx = tabs.length - 1;
      if (targetIdx !== null) {
        event.preventDefault();
        selectTab(tabs[targetIdx], true);
      }
    });
  }
}

// --- 4. Invoker Commands Copy Button + Progressive Fallback (modern-web-guidance: copy-button) ---
const copyTimers = new WeakMap();
let lastAnnouncedMessage = "";

function legacyCopy(text) {
  const prev = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    prev?.focus?.({ preventScroll: true });
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  const dict = I18N[currentLang];
  let message = ok ? dict.copied : dict.copyFailed;
  if (message === lastAnnouncedMessage) message += "\u00A0";
  lastAnnouncedMessage = message;

  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      if (tip) tip.textContent = "";
    }, 2000),
  );
}

async function copyFromTarget(button, target) {
  const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    const ok = legacyCopy(text);
    reportCopy(button, ok);
  }
}

if ("CommandEvent" in window) {
  document.addEventListener(
    "command",
    (event) => {
      if (event.command === "--copy" && event.target) {
        copyFromTarget(event.source, event.target);
      }
    },
    true,
  );
} else {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute("commandfor"));
    if (target) copyFromTarget(button, target);
  });
}

// --- 5. Two-State System-Respecting Color Scheme Toggle (modern-web-guidance: dark-mode-toggle) ---
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const btnTheme = document.getElementById("theme-toggle");

function getSystemScheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme() {
  const content = metaScheme.content;
  return content === "dark" || content === "light" ? content : getSystemScheme();
}

btnTheme.addEventListener("click", () => {
  const sys = getSystemScheme();
  const next = getRenderedScheme() === "dark" ? "light" : "dark";
  try {
    if (next === sys) {
      localStorage.removeItem("color-scheme");
      metaScheme.content = "light dark";
    } else {
      localStorage.setItem("color-scheme", next);
      metaScheme.content = next;
    }
  } catch {
    metaScheme.content = next === sys ? "light dark" : next;
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    metaScheme.content = event.newValue ?? "light dark";
  }
});

// --- 6. Bilingual EN / 简体中文 Switcher ---
const btnLang = document.getElementById("lang-toggle");
const presetsTable = document.getElementById("presets-table");
const shortTable = document.getElementById("short-table");

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  const dict = I18N[lang];

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.dataset.i18n;
    if (dict[key]) node.innerHTML = dict[key];
  }
  for (const input of document.querySelectorAll("[data-i18n-placeholder]")) {
    const key = input.dataset.i18nPlaceholder;
    if (dict[key]) input.placeholder = dict[key];
  }

  presetsTable.style.setProperty("--col-2", `"${dict.presetsCol2}"`);
  presetsTable.style.setProperty("--col-3", `"${dict.presetsCol3}"`);
  shortTable.style.setProperty("--col-2", `"${dict.shortCol2}"`);
  shortTable.style.setProperty("--col-3", `"${dict.shortCol3}"`);

  btnLang.textContent = lang === "zh" ? "EN" : "中文";
  btnLang.setAttribute("aria-label", lang === "zh" ? "Switch language to English" : "切换语言为简体中文");
  updateStudio();
}

btnLang.addEventListener("click", () => {
  const next = currentLang === "zh" ? "en" : "zh";
  try {
    localStorage.setItem("ocisail-lang", next);
  } catch {}
  applyLanguage(next);
});

// --- 7. Load live llm.txt into viewer ---
async function loadLlmTxt() {
  const codeEl = document.getElementById("llm-content");
  try {
    const resp = await fetch("./llm.txt");
    if (resp.ok) {
      codeEl.textContent = (await resp.text()).trim();
      return;
    }
  } catch {}
  codeEl.textContent = "# See /llm.txt in ocisail/ocisail or ocisail/ocisail.github.io";
}

applyLanguage(currentLang);
loadLlmTxt();
