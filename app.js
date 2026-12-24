// ocisail official website: adaptive navbar, live OCI pipeline visualizer,
// interactive long-flag command builder, accessible tabs, Invoker copy, theme & EN/ZH i18n

const I18N = {
  en: {
    skipLink: "Skip to main content",
    menuLabel: "Menu",
    navBuilder: "Builder",
    navCapabilities: "Capabilities",
    navPresets: "Registries",
    navShorthands: "Shorthands",
    navArchitecture: "Architecture",
    navLlm: "llm.txt",
    heroTitle: "Sail multi-arch container images to any OCI registry in one command.",
    heroLead: "A zero-dependency Rust CLI and GitHub Actions engine for Docker Hub, GHCR, Quay, Harbor, Alibaba Cloud ACR, Huawei Cloud SWR, AWS ECR, and private registries. Switch targets via encrypted <code>gh</code> dispatch or structured workflow inputs, and omit redundant fields to inherit source names and tags automatically.",
    ctaBuilder: "Open Command Builder",
    ctaGithub: "View on GitHub",
    ctaLlm: "AI Prompt (llm.txt)",
    specDepsKey: "Dependencies",
    specDepsVal: "0 external crates (Rust 2024 std)",
    specArchKey: "Manifest Engine",
    specArchVal: "Adaptive amd64 / arm64 + --amend",
    specSecKey: "Secret Transport",
    specSecVal: "Client-encrypted gh secret set + stdin",
    telemetryTitle: "Live Sync Pipeline",
    motionPause: "Pause",
    motionPlay: "Play",
    pipeSourceRole: "Upstream Source",
    pipeEngineRole: "ocisail v0.2 Engine",
    pipeTargetRole: "Canonical Target",
    laneProbe: "probe & push",
    laneAmend: "manifest --amend",
    engineStdin: "password-stdin",
    engineCleanup: "auto-cleanup",
    quickDispatch: "gh Dispatch",
    quickPlan: "Dry-Run Plan",
    quickInstall: "Cargo Install",
    builderTitle: "Interactive Target & Dispatch Builder",
    builderLead: "Mirroring the exact Rust OCI parser from <code>src/reference.rs</code>. Pick a registry preset, tweak any target field or inline shorthand, inspect live validation, and copy ready-to-run commands with readable long flags.",
    pillValid: "OCI Validated",
    pillInvalid: "Validation Issue",
    lblLongFlags: "Readable long flags",
    lblRegistry: "Registry Domain / Preset",
    lblNamespace: "Namespace / Org",
    lblNaming: "Path Naming Strategy",
    lblProfile: "GitHub Secret Profile",
    lblRepo: "Image Name Override (Optional)",
    lblTag: "Tag Override (Optional)",
    lblUser: "Registry Username",
    lblGhRepo: "GitHub Repository",
    lblImages: "Source Images or Inline Shorthand Rules (one per line)",
    phReuseRepo: "Empty = reuse source image",
    phReuseTag: "Empty = reuse source tag",
    lblPreview: "Live Normalized Source => Target Preview",
    tabGh: "gh Dispatch",
    tabSh: "gh-sync.sh",
    tabCli: "Local CLI",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityNote: "Passwords passed via <code>dispatch</code> are LibSodium-encrypted locally by <code>gh secret set</code> before upload. Prefer <code>--password-stdin</code> to avoid leaving credentials in shell history.",
    capTitle: "Engineered for High-Frequency Registry Switching",
    capLead: "Built to replace brittle vendor-locked shell scripts with a single deterministic binary and hardened GitHub Actions workflow.",
    cap1Title: "Universal OCI v2 Targets",
    cap1Body: "Pull from public or private sources and push to Docker Hub, GHCR, Quay, Harbor, Alibaba Cloud ACR, Huawei Cloud SWR, Tencent TCR, AWS ECR, or Google Artifact Registry.",
    cap2Title: "Adaptive Multi-Architecture",
    cap2Body: "Inspects upstream manifests before pulling. Merges multi-arch images idempotently with <code>manifest create --amend</code> and gracefully downgrades on single-arch sources.",
    cap3Title: "Zero-UI Encrypted Dispatch",
    cap3Body: "One terminal command validates mappings locally, encrypts credentials through <code>gh secret set</code>, and triggers remote Actions safely even on public repositories.",
    cap4Title: "Strict Validation & Shorthands",
    cap4Body: "Validates registry host, namespace depth, repo path, and tag rules while automatically reusing source image names and tags whenever you omit them.",
    cap5Title: "Retries, Isolation & Cleanup",
    cap5Body: "Automatic exponential backoff on flaky networks, per-image failure isolation with summary reports, and post-push local image cleanup to prevent CI disk exhaustion.",
    cap6Title: "Zero External Dependencies",
    cap6Body: "Pure Rust 2024 standard library (<code>std</code> only). Compiles in under a second on fresh CI runners with zero third-party supply-chain surface.",
    presetsTitle: "Canonical Registry Domains & Presets",
    presetsLead: "Supply any custom OCI Distribution v2 endpoint (such as <code>harbor.example.com:8443</code>) or concise cloud preset with built-in hierarchy validation.",
    thPreset: "Preset / Input",
    thDomain: "Canonical Domain",
    thHierarchy: "Hierarchy & Path Rule",
    ruleDockerhub: "Two-level <code>&lt;user&gt;/&lt;single-repo&gt;:&lt;tag&gt;</code>; pairs cleanly with <code>--naming leaf</code> or <code>flatten</code>.",
    ruleGhcr: "Supports single-level and multi-level repository paths under <code>&lt;owner&gt;/...</code>.",
    ruleQuay: "Red Hat Quay; enforces single-level repository names under <code>&lt;namespace&gt;</code>.",
    ruleAcr: "Alibaba Cloud ACR personal edition; single-level repo under <code>&lt;namespace&gt;</code>. Enterprise instances pass full domain directly.",
    ruleSwr: "Huawei Cloud SWR; enforces single-level repository names under <code>&lt;organization&gt;</code>.",
    ruleEcr: "AWS Elastic Container Registry; optional namespace prefix with multi-segment paths.",
    ruleGar: "Google Artifact Registry; maps <code>&lt;project&gt;/&lt;repo&gt;/&lt;image&gt;:&lt;tag&gt;</code>.",
    ruleTcr: "Tencent Cloud Container Registry; single-level repo under <code>&lt;namespace&gt;</code>.",
    ruleHarbor: "Any self-hosted Harbor, Nexus, Distribution v2, or private endpoint.",
    shortTitle: "Shorthand Mapping & Secret Profiles",
    shortLead: "Omit any target component to inherit it automatically from global flags or the copied source image. Store frequent credentials once under named profiles to switch instantly.",
    thRule: "Rule Expression",
    thResolved: "Resolved Target (<code>--registry swr:cn-east-3 --namespace ocisail</code>)",
    thInherited: "Inherited Automatically",
    inh1: "Registry, namespace, image name (<code>clickhouse</code>), and tag (<code>26.9</code>).",
    inh2: "Registry, namespace, and source tag (<code>4.4.0</code>); overrides image name only.",
    inh3: "Registry, namespace, and flattened source image name; overrides tag only.",
    inh4: "Trailing <code>/</code> switches registry & namespace while reusing image name and tag.",
    inh5: "Derives a deterministic digest tag instead of overwriting <code>:latest</code>.",
    thProfile: "Profile (--profile)",
    thUserSecret: "Username Secret",
    thPassSecret: "Password / Token Secret",
    auditTitle: "Modular Architecture & Security Guarantees",
    auditLead: "Every module has a single responsibility, decoupled behind a <code>CommandRunner</code> trait for deterministic mock-runner unit tests and verified by strict <code>clippy::pedantic</code> CI gates.",
    aud1Title: "Unified Multi-Registry Engine",
    aud1Body: "Eliminated vendor-locked branches and broken cross-branch env mismatches. One binary (<code>ocisail</code>) and one workflow (<code>sync.yml</code>) drive every OCI registry while keeping legacy <code>HUAWEI_*</code> / <code>SWR_*</code> / <code>ALIYUN_*</code> fallbacks intact.",
    aud2Title: "Zero-Header-Leak Action Security",
    aud2Body: "Manual <code>workflow_dispatch</code> credentials are never interpolated into YAML <code>env:</code> headers. Passwords are read and masked from <code>$GITHUB_EVENT_PATH</code> in memory, scrubbed on disk, and piped via <code>--password-stdin</code>.",
    aud3Title: "Idempotent Multi-Arch Merging",
    aud3Body: "Probes <code>docker manifest inspect --verbose</code> before pulling so single-arch upstream images never fail on missing <code>linux/arm64</code> variants. Re-runs stay idempotent via <code>manifest create --amend</code>.",
    aud4Title: "Clean Module Boundaries",
    aud4Body: "<code>reference.rs</code> (parsing & presets), <code>manifest.rs</code> (platform JSON), <code>runner.rs</code> (DIP trait), <code>sync.rs</code> (retries & cleanup), <code>gh.rs</code> (LibSodium secret dispatch), and <code>config.rs</code> (CLI & env).",
    llmTitle: "AI Assistant Prompt Specification (llm.txt)",
    llmLead: "Give Claude, ChatGPT, Gemini, Cursor, or T3 Code instant mastery over <code>ocisail</code> long flags, registry presets, and encrypted <code>gh</code> dispatch recipes.",
    footerCopy: "MIT License · ocisail Open Source",
    footerOrg: "Organization",
    copied: "Copied",
    copyFailed: "Copy failed",
    presetsCol2: "Canonical Domain",
    presetsCol3: "Hierarchy Rule",
    shortCol2: "Resolved Target",
    shortCol3: "Inherited Fields",
    profilesCol2: "Username Secret",
    profilesCol3: "Password / Token Secret",
    linesSuffix: "lines",
  },
  zh: {
    skipLink: "跳转到正文内容",
    menuLabel: "菜单",
    navBuilder: "命令生成器",
    navCapabilities: "核心特性",
    navPresets: "支持仓库",
    navShorthands: "简写与凭据",
    navArchitecture: "架构安全",
    navLlm: "llm.txt",
    heroTitle: "一条命令，将多架构容器镜像航行至任意 OCI 仓库。",
    heroLead: "零第三方依赖的 Rust CLI 与 GitHub Actions 同步引擎，原生支持 Docker Hub、GHCR、Quay、Harbor、阿里云 ACR、华为云 SWR、AWS ECR 与私有自建仓库。通过加密 <code>gh</code> 远程触发或结构化表单极速换仓，省略项自动复用源镜像名与 Tag。",
    ctaBuilder: "打开命令生成器",
    ctaGithub: "访问 GitHub",
    ctaLlm: "AI 提示词 (llm.txt)",
    specDepsKey: "外部依赖",
    specDepsVal: "0 外部 Crate（纯 Rust 2024 std）",
    specArchKey: "多架构引擎",
    specArchVal: "自适应 amd64 / arm64 + --amend",
    specSecKey: "凭据传输",
    specSecVal: "本地公钥加密 gh secret set + stdin",
    telemetryTitle: "实时同步流水线",
    motionPause: "暂停",
    motionPlay: "播放",
    pipeSourceRole: "上游源镜像",
    pipeEngineRole: "ocisail v0.2 引擎",
    pipeTargetRole: "规范化目标仓库",
    laneProbe: "探测与推送",
    laneAmend: "manifest --amend",
    engineStdin: "password-stdin",
    engineCleanup: "自动清理磁盘",
    quickDispatch: "gh 远程触发",
    quickPlan: "干跑预演",
    quickInstall: "Cargo 安装",
    builderTitle: "交互式目标仓库与命令生成器",
    builderLead: "与 <code>src/reference.rs</code> 完全一致的 OCI 引用解析引擎。选择仓库预设、编辑任意目标字段或行内简写，实时校验规范并一键复制可读长参数命令。",
    pillValid: "OCI 规范校验通过",
    pillInvalid: "存在规范冲突",
    lblLongFlags: "使用语义化长参数",
    lblRegistry: "目标域名 / 预设简写",
    lblNamespace: "命名空间 / 组织名",
    lblNaming: "镜像名路径转换策略",
    lblProfile: "GitHub 凭据档案",
    lblRepo: "指定镜像名（可选，留空复用源镜像）",
    lblTag: "指定 Tag（可选，留空复用源 Tag）",
    lblUser: "仓库登录用户名",
    lblGhRepo: "目标 GitHub 仓库",
    lblImages: "源镜像列表或行内简写映射（每行一条）",
    phReuseRepo: "留空 = 自动复用源镜像名",
    phReuseTag: "留空 = 自动复用源镜像 Tag",
    lblPreview: "实时规范化解析预览（Source => Target）",
    tabGh: "gh 远程触发",
    tabSh: "gh-sync.sh",
    tabCli: "本地 CLI",
    tabFile: "images.txt",
    tabUi: "Actions 网页表单",
    securityNote: "通过 <code>dispatch</code> 传入的密码会由本机 <code>gh secret set</code> 使用 LibSodium 公钥加密后再上传；推荐配合 <code>--password-stdin</code> 避免密码留在 shell 历史记录中。",
    capTitle: "为高频更换目标仓库而设计",
    capLead: "用单一确定性二进制与加固的 GitHub Actions 工作流，彻底告别脆弱的云厂商硬编码脚本。",
    cap1Title: "全平台 OCI v2 仓库通吃",
    cap1Body: "支持从任意公共或私有源拉取，推送到 Docker Hub、GHCR、Quay、Harbor、阿里云 ACR、华为云 SWR、腾讯云 TCR、AWS ECR 与 GCP GAR。",
    cap2Title: "自适应多架构探测",
    cap2Body: "拉取前预探测上游 Manifest，多架构通过 <code>manifest create --amend</code> 幂等合并，遇到仅单架构的上游镜像自动优雅直推不崩溃。",
    cap3Title: "免改网页 Secret 加密换仓",
    cap3Body: "一条终端命令完成本地预检、<code>gh secret set</code> 客户端加密写入与远程 Actions 触发，公开仓库下同样安全。",
    cap4Title: "严格规范校验与简写复用",
    cap4Body: "严格校验域名、命名空间层级、仓库名与 Tag 规范；省略镜像名或 Tag 时自动继承源镜像对应属性。",
    cap5Title: "退避重试、批次隔离与磁盘回收",
    cap5Body: "网络抖动指数退避自动重试；单条失败不中断整批任务并输出完整汇总；推送完毕自动清理本地缓存防止 CI 爆盘。",
    cap6Title: "零外部依赖极速构建",
    cap6Body: "纯 Rust 2024 标准库实现，CI 全新节点编译仅需约 1 秒，零第三方供应链风险。",
    presetsTitle: "标准仓库域名与内置预设简写",
    presetsLead: "可直接填写任意 OCI Distribution v2 域名（含端口如 <code>harbor.example.com:8443</code>），也可使用内置简写并自动校验平台层级约束。",
    thPreset: "简写 / 输入值",
    thDomain: "展开后的标准域名",
    thHierarchy: "命名空间与路径约束",
    ruleDockerhub: "两级路径 <code>&lt;用户名&gt;/&lt;单层镜像名&gt;:&lt;tag&gt;</code>；推荐配合 <code>--naming leaf</code> 或 <code>flatten</code>。",
    ruleGhcr: "支持 <code>&lt;组织或用户&gt;/...</code> 下的单层或多级嵌套路径。",
    ruleQuay: "Red Hat Quay；校验 <code>&lt;命名空间&gt;</code> 下的单层仓库名约束。",
    ruleAcr: "阿里云 ACR 个人版，校验单层仓库名；企业版请直接填实例完整域名。",
    ruleSwr: "华为云 SWR；校验 <code>&lt;组织名&gt;</code> 下的单层仓库名约束。",
    ruleEcr: "AWS ECR 容器仓库；支持可选命名空间前缀与多级路径。",
    ruleGar: "Google Artifact Registry；映射为 <code>&lt;项目&gt;/&lt;仓库&gt;/&lt;镜像&gt;:&lt;tag&gt;</code>。",
    ruleTcr: "腾讯云容器镜像服务 TCR；校验 <code>&lt;命名空间&gt;</code> 下的单层仓库名。",
    ruleHarbor: "任意自建 Harbor、Nexus、Distribution v2 或私有实例。",
    shortTitle: "简写映射语法与多仓库凭据档案",
    shortLead: "省略目标字段即可自动继承全局参数或被复制源镜像属性；将常用仓库凭据按档案名保存一次，之后通过 <code>--profile</code> 秒级切换。",
    thRule: "规则表达式",
    thResolved: "解析结果（全局 <code>--registry swr:cn-east-3 --namespace ocisail</code>）",
    thInherited: "自动复用的属性",
    inh1: "完全复用域名、命名空间、源镜像名 <code>clickhouse</code> 与 Tag <code>26.9</code>。",
    inh2: "复用域名、命名空间与源 Tag <code>4.4.0</code>；仅覆盖镜像名为 <code>kafka</code>。",
    inh3: "复用域名、命名空间与展平源镜像名；仅将 Tag 改为 <code>4.4.0-prod</code>。",
    inh4: "末尾 <code>/</code> 表示临时切换目标域名与命名空间，并复用源镜像名与 Tag。",
    inh5: "无 Tag 的纯 Digest 引用自动派生确定性安全 Tag，防止误覆盖 <code>:latest</code>。",
    thProfile: "档案名 (--profile)",
    thUserSecret: "用户名 Secret",
    thPassSecret: "密码 / Token Secret",
    auditTitle: "模块化架构与安全保障",
    auditLead: "各模块严格遵循单一职责，通过 <code>CommandRunner</code> 特征解耦外部进程调用，配合 <code>clippy::pedantic</code> 与无守护进程单元测试全量验证。",
    aud1Title: "统一全平台多仓库引擎",
    aud1Body: "消除云厂商硬编码分支与变量失配缺陷，单一二进制 <code>ocisail</code> 与单一工作流 <code>sync.yml</code> 覆盖全部仓库，并兼容旧版 <code>HUAWEI_*</code> / <code>SWR_*</code> / <code>ALIYUN_*</code> 变量。",
    aud2Title: "零步骤头泄露的凭据安全",
    aud2Body: "手动触发输入的密码绝不进入 YAML <code>env:</code> 表达式；改为内存直读 <code>$GITHUB_EVENT_PATH</code>、即时遮罩并擦除落盘文件，全程走 <code>--password-stdin</code>。",
    aud3Title: "幂等多架构 Manifest 合并",
    aud3Body: "同步前探测 <code>docker manifest inspect --verbose</code>，解决单架构镜像硬拉 arm64 崩溃的问题；使用 <code>manifest create --amend</code> 确保重复运行幂等。",
    aud4Title: "清晰的模块职责边界",
    aud4Body: "<code>reference.rs</code>（引用与预设）、<code>manifest.rs</code>（平台解析）、<code>runner.rs</code>（依赖倒置）、<code>sync.rs</code>（重试与清理）、<code>gh.rs</code>（加密触发）、<code>config.rs</code>（CLI 与环境变量）。",
    llmTitle: "AI 编程助手上下文提示词（llm.txt）",
    llmLead: "交给 Claude、ChatGPT、Gemini、Cursor 或 T3 Code，让 AI 立即精准生成 <code>ocisail</code> 长参数命令、简写映射与加密 <code>gh</code> 触发指令。",
    footerCopy: "MIT License · ocisail 开源项目",
    footerOrg: "GitHub 组织",
    copied: "已复制",
    copyFailed: "复制失败",
    presetsCol2: "展开域名",
    presetsCol3: "路径约束",
    shortCol2: "解析结果",
    shortCol3: "自动复用项",
    profilesCol2: "用户名 Secret",
    profilesCol3: "密码 / Token Secret",
    linesSuffix: "行",
  },
};

const QUICK_COMMANDS = {
  dispatch:
    "ocisail dispatch --github-repo ocisail/ocisail --registry acr:cn-shanghai --namespace online --naming leaf --profile ALIYUN --watch registry.k8s.io/kubectl:v1.32.0",
  plan:
    "ocisail plan --registry acr:cn-shanghai --namespace online --naming leaf registry.k8s.io/kubectl:v1.32.0 bitnami/kubectl:1.32.0",
  install: "cargo install --git https://github.com/ocisail/ocisail.git",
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

let llmLineCount = 0;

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
  const cleaned = (raw || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase();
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

  return { raw: trimmed, registry: registry || "docker.io", repoPath, effectiveTag };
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
      throw new Error(`${registry} requires a single-level image name (use leaf or auto/flatten instead of preserve)`);
    }
  }

  const fullTarget = namespace ? `${registry}/${namespace}/${repo}:${finalTag}` : `${registry}/${repo}:${finalTag}`;
  return { source: src.raw, sourceHost: src.registry, target: fullTarget, registry, namespace };
}

// --- 2. Adaptive Responsive Navbar (modern-web-guidance: navbar) ---
const header = document.getElementById("site-header");
const headerInner = header.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");
let lastHeaderWidth = 0;

function layoutNavbar(forceCheck = false) {
  const currentWidth = header.clientWidth;
  const currentlyWide = header.classList.contains("is-wide");
  if (!forceCheck && !currentlyWide && currentWidth <= lastHeaderWidth) {
    return;
  }
  lastHeaderWidth = currentWidth;

  const wasOpen = !currentlyWide && siteMenu.matches(":popover-open");
  header.classList.add("is-measuring", "is-wide");
  siteMenu.removeAttribute("popover");

  const fits = headerInner.scrollWidth <= headerInner.clientWidth + 1;
  if (!fits) {
    header.classList.remove("is-wide");
    siteMenu.setAttribute("popover", "auto");
    if (wasOpen) {
      try {
        siteMenu.showPopover();
      } catch {}
    }
  }

  requestAnimationFrame(() => {
    header.classList.remove("is-measuring");
  });
}

if ("ResizeObserver" in window) {
  const navObserver = new ResizeObserver(() => layoutNavbar(false));
  navObserver.observe(header);
  navObserver.observe(siteMenu);
}
window.addEventListener("load", () => layoutNavbar(true));

// Close collapsed popover when clicking an in-page anchor
for (const link of siteMenu.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", () => {
    if (!header.classList.contains("is-wide") && siteMenu.matches(":popover-open")) {
      try {
        siteMenu.hidePopover();
      } catch {}
    }
  });
}

// Scrollspy current section indicator (aria-current="location")
const sectionNavLinks = Array.from(document.querySelectorAll(".nav-link[data-nav]"));
const observedSections = sectionNavLinks
  .map((link) => document.getElementById(link.dataset.nav))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length > 0) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length === 0) return;
      const activeId = visible[0].target.id;
      for (const link of sectionNavLinks) {
        if (link.dataset.nav === activeId) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] },
  );
  for (const sec of observedSections) spyObserver.observe(sec);
}

// --- 3. Live Telemetry Pipeline & Studio Builder ---
const elRegistry = document.getElementById("in-registry");
const elNamespace = document.getElementById("in-namespace");
const elNaming = document.getElementById("in-naming");
const elProfile = document.getElementById("in-profile");
const elRepo = document.getElementById("in-repo");
const elTag = document.getElementById("in-tag");
const elUser = document.getElementById("in-user");
const elGhRepo = document.getElementById("in-gh-repo");
const elImages = document.getElementById("in-images");
const elLongFlags = document.getElementById("toggle-long-flags");

const elResList = document.getElementById("resolution-list");
const elPill = document.getElementById("validation-pill");
const elOutGh = document.getElementById("out-gh");
const elOutSh = document.getElementById("out-sh");
const elOutCli = document.getElementById("out-cli");
const elOutFile = document.getElementById("out-file");
const elOutUi = document.getElementById("out-ui");
const presetChips = Array.from(document.querySelectorAll(".preset-chip"));

// Pipeline nodes
const pipeSourceHost = document.getElementById("pipe-source-host");
const pipeSourceRef = document.getElementById("pipe-source-ref");
const pipeNamingBadge = document.getElementById("pipe-naming-badge");
const pipeProfileChip = document.getElementById("pipe-profile-chip");
const pipeTargetNode = document.getElementById("pipe-target-node");
const pipeStatusBadge = document.getElementById("pipe-status-badge");
const pipeTargetRef = document.getElementById("pipe-target-ref");
const pipeMetaLine = document.getElementById("pipe-meta-line");

function shellQuote(val) {
  if (/^[A-Za-z0-9_./:@-]+$/.test(val)) return val;
  return `'${val.replaceAll("'", "'\\''")}'`;
}

function updateStudio() {
  const defaults = {
    registry: elRegistry.value,
    namespace: elNamespace.value,
    naming: elNaming.value,
    profile: elProfile.value,
    repo: elRepo.value,
    tag: elTag.value,
  };
  const username = elUser.value.trim() || "your-registry-user";
  const ghRepo = elGhRepo.value.trim() || "ocisail/ocisail";
  const longFlags = elLongFlags.checked;
  const lines = elImages.value
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

  for (const chip of presetChips) {
    chip.setAttribute("aria-pressed", String(chip.dataset.preset === defaults.registry.trim()));
  }

  elResList.replaceChildren();
  let hasError = false;
  let firstResult = null;
  let firstError = null;

  if (lines.length > 1 && defaults.repo.trim()) {
    hasError = true;
    firstError = "Global Image Name Override applies one name to all rows.";
    const li = document.createElement("li");
    li.className = "resolution-error";
    li.textContent = "Global Image Name Override applies one name to all rows; leave it empty for multiple images or use inline 'source => name' per line.";
    elResList.append(li);
  } else if (lines.length === 0) {
    hasError = true;
    firstError = "Add at least one source image.";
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
        if (!firstResult) firstResult = res;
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
        if (!firstError) firstError = err.message;
        li.className = "resolution-error";
        li.textContent = `${line} — ${err.message}`;
      }
      elResList.append(li);
    }
  }

  const dict = I18N[currentLang];
  const pillText = hasError ? dict.pillInvalid : dict.pillValid;
  elPill.dataset.invalid = String(hasError);
  elPill.textContent = pillText;
  pipeStatusBadge.textContent = pillText;
  pipeTargetNode.dataset.invalid = String(hasError);
  pipeNamingBadge.textContent = `naming: ${defaults.naming}`;
  pipeProfileChip.textContent = `profile: ${defaults.profile}`;

  if (firstResult) {
    pipeSourceHost.textContent = firstResult.sourceHost;
    pipeSourceRef.textContent = firstResult.source;
    pipeTargetRef.textContent = firstResult.target;
    pipeMetaLine.textContent = `domain: ${firstResult.registry}${firstResult.namespace ? ` · ns: ${firstResult.namespace}` : ""}`;
  } else {
    pipeSourceHost.textContent = "input";
    pipeSourceRef.textContent = lines[0] || "(empty)";
    pipeTargetRef.textContent = firstError || dict.pillInvalid;
    pipeMetaLine.textContent = `check target domain / namespace / naming`;
  }

  const fRepo = longFlags ? "--github-repo" : "-R";
  const fReg = longFlags ? "--registry" : "-r";
  const fNs = longFlags ? "--namespace" : "-n";
  const fTag = longFlags ? "--tag" : "-t";
  const fUser = longFlags ? "--username" : "-u";

  const regArg = shellQuote(defaults.registry.trim() || "acr:cn-shanghai");
  const nsTrim = defaults.namespace.trim();
  const repoTrim = defaults.repo.trim();
  const tagTrim = defaults.tag.trim();
  const imgArgs = lines.map((l) => `  ${shellQuote(l)}`).join(" \\\n");

  const commonFlags = [
    `  ${fReg} ${regArg}`,
    nsTrim ? `  ${fNs} ${shellQuote(nsTrim)}` : null,
    repoTrim ? `  --repo ${shellQuote(repoTrim)}` : null,
    tagTrim ? `  ${fTag} ${shellQuote(tagTrim)}` : null,
    defaults.naming !== "auto" ? `  --naming ${defaults.naming}` : null,
  ].filter(Boolean);

  const profileLine = defaults.profile !== "DEFAULT" ? `  --profile ${defaults.profile} \\` : null;

  elOutGh.textContent = [
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail dispatch \\`,
    `  ${fRepo} ${shellQuote(ghRepo)} \\`,
    ...commonFlags.map((f) => `${f} \\`),
    profileLine,
    `  ${fUser} ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --watch${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  elOutSh.textContent = [
    `printf '%s' "$REGISTRY_PASSWORD" | ./scripts/gh-sync.sh \\`,
    `  ${fRepo} ${shellQuote(ghRepo)} \\`,
    ...commonFlags.map((f) => `${f} \\`),
    profileLine,
    `  ${fUser} ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --watch${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  elOutCli.textContent = [
    `printf '%s' "$REGISTRY_PASSWORD" | ocisail sync \\`,
    ...commonFlags.map((f) => `${f} \\`),
    `  ${fUser} ${shellQuote(username)} \\`,
    `  --password-stdin \\`,
    `  --cleanup${imgArgs ? ` \\\n${imgArgs}` : ""}`,
  ].join("\n");

  elOutFile.textContent = [
    `# images.txt (run with: ocisail ${fReg} ${regArg}${nsTrim ? ` ${fNs} ${shellQuote(nsTrim)}` : ""})`,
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
    `repository:     ${repoTrim || "(empty: reuses source image name)"}`,
    `tag:            ${tagTrim || "(empty: reuses source image tag)"}`,
    `naming:         ${defaults.naming}`,
    `platforms:      auto`,
    `secret_profile: ${defaults.profile}`,
  ].join("\n");
}

for (const el of [elRegistry, elNamespace, elNaming, elProfile, elRepo, elTag, elUser, elGhRepo, elImages, elLongFlags]) {
  el.addEventListener("input", updateStudio);
  el.addEventListener("change", updateStudio);
}

for (const chip of presetChips) {
  chip.addEventListener("click", () => {
    elRegistry.value = chip.dataset.preset;
    elNamespace.value = chip.dataset.ns;
    elNaming.value = chip.dataset.naming;
    elProfile.value = chip.dataset.profile;
    elImages.value = chip.dataset.images;
    updateStudio();
  });
}

// --- 4. Quick Command Strip ---
const quickTabs = Array.from(document.querySelectorAll(".quick-tab"));
const quickOut = document.getElementById("quick-cmd-out");

for (const btn of quickTabs) {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.quick;
    for (const tab of quickTabs) {
      tab.setAttribute("aria-pressed", String(tab === btn));
    }
    quickOut.textContent = QUICK_COMMANDS[mode] || QUICK_COMMANDS.dispatch;
  });
}

// --- 5. WCAG 2.2.2 Pause / Play Toggle for Persistent Pipeline Pulse ---
const telemetryConsole = document.querySelector(".telemetry-console");
const motionBtn = document.getElementById("motion-toggle");
const motionLabel = document.getElementById("motion-label");

motionBtn.addEventListener("click", () => {
  const paused = telemetryConsole.classList.toggle("is-paused");
  const dict = I18N[currentLang];
  motionLabel.textContent = paused ? dict.motionPlay : dict.motionPause;
  motionBtn.setAttribute(
    "aria-label",
    paused
      ? currentLang === "zh"
        ? "播放流水线动画"
        : "Play pipeline animation"
      : currentLang === "zh"
        ? "暂停流水线动画"
        : "Pause pipeline animation",
  );
});

// --- 6. Accessible Tabs (hidden="until-found" + beforematch + roving arrows) ---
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

// --- 7. Invoker Commands Copy Button + Fallback ---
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
    reportCopy(button, legacyCopy(text));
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

// --- 8. System-Respecting Light / Dark Theme Toggle ---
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

// --- 9. Bilingual EN / 简体中文 Switcher ---
const btnLang = document.getElementById("lang-toggle");
const presetsTable = document.getElementById("presets-table");
const shortTable = document.getElementById("short-table");
const profilesTable = document.getElementById("profiles-table");
const llmStats = document.getElementById("llm-stats");

function updateLlmMeta() {
  if (llmLineCount > 0) {
    llmStats.textContent = `${llmLineCount} ${I18N[currentLang].linesSuffix}`;
  }
}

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
  profilesTable.style.setProperty("--col-2", `"${dict.profilesCol2}"`);
  profilesTable.style.setProperty("--col-3", `"${dict.profilesCol3}"`);

  const paused = telemetryConsole.classList.contains("is-paused");
  motionLabel.textContent = paused ? dict.motionPlay : dict.motionPause;

  btnLang.textContent = lang === "zh" ? "EN" : "中文";
  btnLang.setAttribute("aria-label", lang === "zh" ? "Switch language to English" : "切换语言为简体中文");
  updateLlmMeta();
  updateStudio();
  layoutNavbar(true);
}

btnLang.addEventListener("click", () => {
  const next = currentLang === "zh" ? "en" : "zh";
  try {
    localStorage.setItem("ocisail-lang", next);
  } catch {}
  applyLanguage(next);
});

// --- 10. Load Live llm.txt ---
async function loadLlmTxt() {
  const codeEl = document.getElementById("llm-content");
  try {
    const resp = await fetch("./llm.txt");
    if (resp.ok) {
      const text = (await resp.text()).trim();
      codeEl.textContent = text;
      llmLineCount = text.split("\n").length;
      updateLlmMeta();
      return;
    }
  } catch {}
  codeEl.textContent = "# See /llm.txt in ocisail/ocisail or ocisail/ocisail.github.io";
}

applyLanguage(currentLang);
loadLlmTxt();
