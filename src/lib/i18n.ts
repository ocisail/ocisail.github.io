// 多语言国际化字典与浏览器语言自动探测（默认简体中文，支持 8 种世界主流语言，切换零重排）

export type LangCode =
  | "zh-CN"
  | "zh-TW"
  | "en"
  | "ja"
  | "ko"
  | "es"
  | "fr"
  | "de";

export interface LanguageOption {
  code: LangCode;
  nativeName: string;
  badge: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "zh-CN", nativeName: "简体中文", badge: "ZH" },
  { code: "zh-TW", nativeName: "繁體中文", badge: "TW" },
  { code: "en", nativeName: "English", badge: "EN" },
  { code: "ja", nativeName: "日本語", badge: "JA" },
  { code: "ko", nativeName: "한국어", badge: "KO" },
  { code: "es", nativeName: "Español", badge: "ES" },
  { code: "fr", nativeName: "Français", badge: "FR" },
  { code: "de", nativeName: "Deutsch", badge: "DE" },
];

export interface TranslationDict {
  skipLink: string;
  navStudio: string;
  navFeatures: string;
  navSpecs: string;
  navLlms: string;
  menuOpen: string;
  menuClose: string;
  langMenuLabel: string;
  themeToggleLabel: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroLead: string;
  ctaStudio: string;
  ctaGithub: string;
  ctaLlms: string;
  quickDispatch: string;
  quickPlan: string;
  quickInstall: string;
  metric1Label: string;
  metric1Value: string;
  metric2Label: string;
  metric2Value: string;
  metric3Label: string;
  metric3Value: string;
  termTitle: string;
  termStep1: string;
  termStep2: string;
  termStep3: string;
  termReady: string;
  ecosystemLabel: string;
  studioTitle: string;
  studioLead: string;
  statusValid: string;
  statusInvalid: string;
  longFlagsLabel: string;
  lblRegistry: string;
  lblNamespace: string;
  lblNaming: string;
  lblProfile: string;
  lblRepo: string;
  lblTag: string;
  lblUser: string;
  lblGhRepo: string;
  lblImages: string;
  phReuseRepo: string;
  phReuseTag: string;
  phGhRepo: string;
  previewHeader: string;
  tabGh: string;
  tabSh: string;
  tabCli: string;
  tabFile: string;
  tabUi: string;
  securityHint: string;
  bentoTitle: string;
  bentoLead: string;
  bento1Title: string;
  bento1Body: string;
  bento2Title: string;
  bento2Body: string;
  bento3Title: string;
  bento3Body: string;
  bento4Title: string;
  bento4Body: string;
  bento5Title: string;
  bento5Body: string;
  specsTitle: string;
  specsLead: string;
  specTabPresets: string;
  specTabShorthands: string;
  specTabProfiles: string;
  thPreset: string;
  thDomain: string;
  thHierarchy: string;
  loadInStudio: string;
  ruleDockerhub: string;
  ruleGhcr: string;
  ruleQuay: string;
  ruleAcr: string;
  ruleSwr: string;
  ruleEcr: string;
  ruleGar: string;
  ruleTcr: string;
  ruleHarbor: string;
  thRule: string;
  thResolved: string;
  thInherited: string;
  inh1: string;
  inh2: string;
  inh3: string;
  inh4: string;
  inh5: string;
  thProfile: string;
  thUserSecret: string;
  thPassSecret: string;
  llmsTitle: string;
  llmsLead: string;
  llmsOpenRaw: string;
  linesUnit: string;
  copyLabel: string;
  copied: string;
  copyFailed: string;
  footerTagline: string;
  footerColProduct: string;
  footerColResources: string;
  footerColCommunity: string;
  footerOrg: string;
  footerActions: string;
  footerCopyright: string;
}

export const TRANSLATIONS: Record<LangCode, TranslationDict> = {
  "zh-CN": {
    skipLink: "跳转到主要内容",
    navStudio: "命令工作台",
    navFeatures: "核心架构",
    navSpecs: "仓库与简写",
    navLlms: "llms.txt",
    menuOpen: "打开导航菜单",
    menuClose: "关闭菜单",
    langMenuLabel: "选择界面语言",
    themeToggleLabel: "切换深浅色主题",
    heroTitleLine1: "本机无需 Docker，极速驱动",
    heroTitleLine2: "Actions 云端与单二进制镜像迁移",
    heroLead:
      "专为「本机未装 Docker 或海外拉取受限」而生：既可通过单文件二进制 ocisail dispatch（或零安装纯 gh）一键调度 GitHub Actions 云端高速同步，也完整保留 ocisail sync 二进制在服务器与内网直连搬运多架构镜像的能力。",
    ctaStudio: "打开双栖命令工作台",
    ctaGithub: "GitHub · v0.3.0",
    ctaLlms: "AI 规范 (llms.txt)",
    quickDispatch: "Actions 云端 (免 Docker)",
    quickPlan: "纯 gh 零安装",
    quickInstall: "二进制直连",
    metric1Label: "无 Docker 机器",
    metric1Value: "自动 Fork 驱动云端 Actions",
    metric2Label: "有 Docker / 内网",
    metric2Value: "单文件二进制直连拉推",
    metric3Label: "多架构与安全",
    metric3Value: "amd64+arm64 · 公钥加密",
    termTitle: "ocisail v0.3.0 · 双栖多架构执行拓扑",
    termStep1: "OCI 四元组毫秒级预检与上游多架构 Manifest 探测",
    termStep2: "自动云端 Fork 激活 Actions + LibSodium 加密凭据",
    termStep3: "幂等合并 amd64 / arm64 Manifest List 推送至目标仓",
    termReady: "拓扑就绪",
    ecosystemLabel: "点击任意目标云仓库预设，实时联动下方双栖工作台：",
    studioTitle: "双栖目标仓库与命令工作台",
    studioLead:
      "同一套规范化参数同时生成 5 种执行形态：本机无 Docker 时用 ocisail dispatch 或纯 gh 驱动云端 Actions；有 Docker 或在内网跳板机时切至 ocisail sync 直接搬运。",
    statusValid: "OCI 规范校验通过",
    statusInvalid: "存在规范冲突",
    longFlagsLabel: "语义化长参数",
    lblRegistry: "目标域名 / 预设简写",
    lblNamespace: "命名空间 / 组织名",
    lblNaming: "路径命名策略",
    lblProfile: "GitHub 凭据档案",
    lblRepo: "覆盖镜像名（可选）",
    lblTag: "覆盖 Tag（可选）",
    lblUser: "仓库登录用户名",
    lblGhRepo: "GitHub 工作流仓库",
    lblImages: "源镜像列表或行内简写规则（每行一条）",
    phReuseRepo: "留空自动复用源镜像名",
    phReuseTag: "留空自动复用源镜像 Tag",
    phGhRepo: "留空自动 Fork 并定位你的仓库",
    previewHeader: "实时规范化映射预览 (Source => Target)",
    tabSh: "二进制 → Actions (免 Docker)",
    tabGh: "纯 gh (0 安装)",
    tabCli: "二进制本机直推",
    tabFile: "images.txt",
    tabUi: "Actions 网页表单",
    securityHint:
      "本机无需安装 Docker：ocisail dispatch 首次运行会自动零克隆云端 Fork 到你自己账号下并开启 Actions，凭据经本机 gh secret set 公钥加密存入你自己的仓库；内网有 Docker 环境直接切到「二进制本机直推」。",
    bentoTitle: "云端 Actions 加速与单文件二进制直连，一体两翼",
    bentoLead:
      "同一个零第三方依赖的 Rust 内核：既能在笔记本无 Docker 时秒级调度云端流水线，也能直接拷进内网服务器独立完成多架构同步。",
    bento1Title: "双栖执行引擎：无 Docker 走云端，有 Docker 可直连",
    bento1Body:
      "本机没装 Docker Desktop 时，ocisail dispatch 自动完成本地规范预检、零克隆云端 Fork、加密写 Secret 与远程日志流追踪；在内网 Harbor 跳板机或自建节点上，同一个二进制直接执行 ocisail sync 本地多架构拉推。",
    bento2Title: "自适应多架构 Manifest 引擎",
    bento2Body:
      "拉取前自动探测 docker manifest inspect --verbose，多架构镜像通过 --amend 幂等合并；遇到仅发布单架构的上游镜像自动优雅降级直推，绝不崩溃。",
    bento3Title: "智能简写继承 (=>)",
    bento3Body:
      "省略镜像名或 Tag 时自动复用被复制的源镜像属性；纯 Digest 引用自动派生安全哈希标签，杜绝误覆盖生产 latest。",
    bento4Title: "零外部依赖极速构建",
    bento4Body:
      "100% 纯 Rust 2024 标准库实现，全新 CI 节点编译仅需约 1 秒，零第三方供应链攻击面。",
    bento5Title: "退避重试、批次隔离与磁盘回收",
    bento5Body:
      "网络抖动指数退避重试，单条失败不中断整批任务并输出汇总报表；推送完毕自动清理本地层缓存防止 CI 爆盘。",
    specsTitle: "仓库预设、简写规则与凭据档案参考",
    specsLead:
      "支持任意自定义 OCI Distribution v2 域名（含端口）及 9 类主流云厂商简写，内置平台路径层级校验。",
    specTabPresets: "仓库域名预设 (9)",
    specTabShorthands: "行内简写语法 (5)",
    specTabProfiles: "凭据档案 (7)",
    thPreset: "预设简写 / 输入",
    thDomain: "展开后的标准域名",
    thHierarchy: "命名空间与层级规则",
    loadInStudio: "载入工作台",
    ruleDockerhub: "两级结构 <用户名>/<单层镜像名>:<tag>，推荐配合 --naming leaf 或 auto。",
    ruleGhcr: "支持 <组织或用户>/... 下的单层或多级嵌套仓库路径。",
    ruleQuay: "Red Hat Quay，强制校验 <命名空间> 下的单层镜像仓库名。",
    ruleAcr: "阿里云 ACR 个人版校验单层仓库名；企业版实例直接填写完整域名即可。",
    ruleSwr: "华为云 SWR，强制校验 <组织名> 下的单层镜像仓库名。",
    ruleEcr: "AWS ECR 容器仓库，支持可选命名空间前缀与多级嵌套路径。",
    ruleGar: "Google Artifact Registry，映射为 <项目>/<仓库>/<镜像>:<tag>。",
    ruleTcr: "腾讯云 TCR 容器镜像服务，校验 <命名空间> 下的单层镜像名。",
    ruleHarbor: "任意自建 Harbor、Nexus、Distribution v2 或私有镜像端点。",
    thRule: "简写表达式",
    thResolved: "规范化目标地址 (swr:cn-east-3 / ocisail)",
    thInherited: "自动继承的字段",
    inh1: "完全复用目标域名、命名空间、源镜像名 clickhouse 与 Tag 26.9。",
    inh2: "复用域名、命名空间与源 Tag 4.4.0，仅覆盖镜像名为 kafka。",
    inh3: "复用域名、命名空间与展平源镜像名，仅覆盖 Tag 为 4.4.0-prod。",
    inh4: "末尾 / 临时切换目标域名与命名空间，同时复用源镜像名与源 Tag。",
    inh5: "无 Tag 的纯 Digest 引用自动派生确定性哈希 Tag，防止覆盖 :latest。",
    thProfile: "档案名称 (--profile)",
    thUserSecret: "用户名 Secret",
    thPassSecret: "密码 / Token Secret",
    llmsTitle: "AI 编程助手上下文规范 (llms.txt)",
    llmsLead:
      "专为 Claude、ChatGPT、Gemini、Cursor 与 T3 Code 编写的标准 llms.txt 提示词文件，让 AI 精准生成长参数同步命令与映射规则。",
    llmsOpenRaw: "打开 /llms.txt",
    linesUnit: "行",
    copyLabel: "复制",
    copied: "已复制",
    copyFailed: "复制失败",
    footerTagline:
      "零外部依赖的 Rust 多架构 OCI 容器镜像同步 CLI 与加固型 GitHub Actions 引擎。",
    footerColProduct: "快速导航",
    footerColResources: "文档与规范",
    footerColCommunity: "开源社区",
    footerOrg: "ocisail 组织主页",
    footerActions: "GitHub Actions 工作流",
    footerCopyright: "基于 MIT 协议开源 · ocisail 项目",
  },
  "zh-TW": {
    skipLink: "跳至主要內容",
    navStudio: "命令工作台",
    navFeatures: "核心架構",
    navSpecs: "倉庫與簡寫",
    navLlms: "llms.txt",
    menuOpen: "開啟導覽選單",
    menuClose: "關閉選單",
    langMenuLabel: "選擇介面語言",
    themeToggleLabel: "切換深淺色主題",
    heroTitleLine1: "本機無需 Docker，極速驅動",
    heroTitleLine2: "Actions 雲端與單執行檔映像遷移",
    heroLead:
      "專為「本機未裝 Docker 或海外拉取受限」打造：既可透過單一執行檔 ocisail dispatch（或零安裝純 gh）一鍵調度 GitHub Actions 雲端高速同步，亦完整保留 ocisail sync 在伺服器與內網直連搬運多架構映像的能力。",
    ctaStudio: "開啟雙棲命令工作台",
    ctaGithub: "GitHub · v0.3.0",
    ctaLlms: "AI 規範 (llms.txt)",
    quickDispatch: "Actions 雲端 (免 Docker)",
    quickPlan: "純 gh 零安裝",
    quickInstall: "執行檔直連",
    metric1Label: "無 Docker 機器",
    metric1Value: "自動 Fork 驅動雲端 Actions",
    metric2Label: "有 Docker / 內網",
    metric2Value: "單一執行檔直連拉推",
    metric3Label: "多架構與安全",
    metric3Value: "amd64+arm64 · 公鑰加密",
    termTitle: "ocisail v0.3.0 · 雙棲多架構執行拓撲",
    termStep1: "OCI 四元組毫秒級預檢與上游多架構 Manifest 探測",
    termStep2: "自動雲端 Fork 啟用 Actions + LibSodium 加密憑證",
    termStep3: "冪等合併 amd64 / arm64 Manifest List 推送至目標倉",
    termReady: "拓撲就緒",
    ecosystemLabel: "點擊任一目標雲端預設，即時連動下方雙棲工作台：",
    studioTitle: "雙棲目標倉庫與命令工作台",
    studioLead:
      "同一套規範化參數同時產生 5 種執行形態：本機無 Docker 時用 ocisail dispatch 或純 gh 驅動雲端 Actions；有 Docker 或在內網跳板機時切至 ocisail sync 直接搬運。",
    statusValid: "OCI 規範驗證通過",
    statusInvalid: "存在規範衝突",
    longFlagsLabel: "語意化長參數",
    lblRegistry: "目標網域 / 預設簡寫",
    lblNamespace: "命名空間 / 組織名",
    lblNaming: "路徑命名策略",
    lblProfile: "GitHub 憑證檔案",
    lblRepo: "覆寫映像名（選填）",
    lblTag: "覆寫 Tag（選填）",
    lblUser: "倉庫登入使用者名稱",
    lblGhRepo: "GitHub 工作流儲存庫",
    lblImages: "來源映像清單或行內簡寫規則（每行一條）",
    phReuseRepo: "留空自動沿用來源映像名",
    phReuseTag: "留空自動沿用來源映像 Tag",
    phGhRepo: "留空自動 Fork 並定位你的儲存庫",
    previewHeader: "即時規範化映射預覽 (Source => Target)",
    tabSh: "執行檔 → Actions (免 Docker)",
    tabGh: "純 gh (0 安裝)",
    tabCli: "執行檔本機直推",
    tabFile: "images.txt",
    tabUi: "Actions 網頁表單",
    securityHint:
      "本機無需安裝 Docker：ocisail dispatch 首次執行會自動零複製雲端 Fork 到你自己帳號下並啟用 Actions，憑證經本機 gh secret set 公鑰加密存入你自己的儲存庫；內網有 Docker 環境直接切至「執行檔本機直推」。",
    bentoTitle: "雲端 Actions 加速與單一執行檔直連，一體兩翼",
    bentoLead:
      "同一個零外部依賴的 Rust 核心：既能在筆電無 Docker 時秒級調度雲端流水線，也能直接放進內網伺服器獨立完成多架構同步。",
    bento1Title: "雙棲執行引擎：無 Docker 走雲端，有 Docker 可直連",
    bento1Body:
      "本機未裝 Docker 時，ocisail dispatch 自動完成規範預檢、零複製雲端 Fork、加密寫 Secret 與遠端日誌追蹤；在內網 Harbor 或自架節點上，同一執行檔直接執行 ocisail sync 多架構拉推。",
    bento2Title: "自適應多架構 Manifest 引擎",
    bento2Body:
      "拉取前預先探測 docker manifest inspect --verbose，多架構映像以 --amend 冪等合併；單架構上游映像自動優雅直推不中斷。",
    bento3Title: "智慧簡寫繼承 (=>)",
    bento3Body:
      "省略映像名或 Tag 時自動繼承來源映像屬性；純 Digest 引用自動派生安全雜湊標籤，避免誤覆蓋正式環境 latest。",
    bento4Title: "零外部依賴極速編譯",
    bento4Body:
      "100% 純 Rust 2024 標準函式庫實作，全新 CI 節點編譯僅需約 1 秒，零第三方供應鏈風險。",
    bento5Title: "退避重試、批次隔離與磁碟回收",
    bento5Body:
      "網路抖動指數退避重試，單筆失敗不中斷整批任務並輸出完整摘要；推送後自動清理本機快取防止 CI 磁碟爆滿。",
    specsTitle: "倉庫預設、簡寫規則與憑證檔案參考",
    specsLead:
      "支援任意自訂 OCI Distribution v2 網域與 9 類主流雲端簡寫，內建平台路徑層級驗證。",
    specTabPresets: "倉庫網域預設 (9)",
    specTabShorthands: "行內簡寫語法 (5)",
    specTabProfiles: "憑證檔案 (7)",
    thPreset: "預設簡寫 / 輸入",
    thDomain: "展開後的標準網域",
    thHierarchy: "命名空間與層級規則",
    loadInStudio: "載入工作台",
    ruleDockerhub: "兩層結構 <使用者>/<單層映像名>:<tag>，建議搭配 --naming leaf 或 auto。",
    ruleGhcr: "支援 <組織或使用者>/... 下的單層或多層巢狀路徑。",
    ruleQuay: "Red Hat Quay，強制驗證 <命名空間> 下的單層映像名稱。",
    ruleAcr: "阿里雲 ACR 個人版驗證單層映像名；企業版實例請直接填寫完整網域。",
    ruleSwr: "華為雲 SWR，強制驗證 <組織名> 下的單層映像名稱。",
    ruleEcr: "AWS ECR 容器倉庫，支援選填命名空間前綴與多層路徑。",
    ruleGar: "Google Artifact Registry，映射為 <專案>/<倉庫>/<映像>:<tag>。",
    ruleTcr: "騰訊雲 TCR 容器映像服務，驗證 <命名空間> 下的單層映像名。",
    ruleHarbor: "任意自架 Harbor、Nexus、Distribution v2 或私有端點。",
    thRule: "簡寫運算式",
    thResolved: "規範化目標位址 (swr:cn-east-3 / ocisail)",
    thInherited: "自動繼承欄位",
    inh1: "完全沿用目標網域、命名空間、來源映像名 clickhouse 與 Tag 26.9。",
    inh2: "沿用網域、命名空間與來源 Tag 4.4.0，僅覆寫映像名為 kafka。",
    inh3: "沿用網域、命名空間與展平來源映像名，僅覆寫 Tag 為 4.4.0-prod。",
    inh4: "結尾 / 臨時切換目標網域與命名空間，同時沿用來源映像名與 Tag。",
    inh5: "無 Tag 的純 Digest 引用自動派生確定性雜湊 Tag，防止覆蓋 :latest。",
    thProfile: "檔案名稱 (--profile)",
    thUserSecret: "使用者名稱 Secret",
    thPassSecret: "密碼 / Token Secret",
    llmsTitle: "AI 程式助手上下文規範 (llms.txt)",
    llmsLead:
      "專為 Claude、ChatGPT、Gemini、Cursor 與 T3 Code 編寫的標準 llms.txt 提示詞檔案，讓 AI 精準產生長參數同步指令與映射規則。",
    llmsOpenRaw: "開啟 /llms.txt",
    linesUnit: "行",
    copyLabel: "複製",
    copied: "已複製",
    copyFailed: "複製失敗",
    footerTagline:
      "零外部依賴的 Rust 多架構 OCI 容器映像同步 CLI 與強化版 GitHub Actions 引擎。",
    footerColProduct: "快速導覽",
    footerColResources: "文件與規範",
    footerColCommunity: "開源社群",
    footerOrg: "ocisail 組織首頁",
    footerActions: "GitHub Actions 工作流",
    footerCopyright: "採用 MIT 授權開源 · ocisail 專案",
  },
  en: {
    skipLink: "Skip to main content",
    navStudio: "Command Studio",
    navFeatures: "Architecture",
    navSpecs: "Registries",
    navLlms: "llms.txt",
    menuOpen: "Open navigation menu",
    menuClose: "Close menu",
    langMenuLabel: "Select language",
    themeToggleLabel: "Toggle color theme",
    heroTitleLine1: "No local Docker required — sail",
    heroTitleLine2: "OCI images via Actions or single binary",
    heroLead:
      "Built for laptops without local Docker and restricted networks: dispatch multi-arch syncs to GitHub Actions in one command via ocisail dispatch (or zero-install pure gh), while keeping direct single-binary transfers (ocisail sync) for servers and intranet hosts.",
    ctaStudio: "Open Dual-Engine Studio",
    ctaGithub: "GitHub · v0.3.0",
    ctaLlms: "AI Spec (llms.txt)",
    quickDispatch: "Cloud Actions",
    quickPlan: "Pure gh (0-Install)",
    quickInstall: "Direct Binary",
    metric1Label: "Without Local Docker",
    metric1Value: "Auto-fork GitHub Actions cloud",
    metric2Label: "With Docker / Intranet",
    metric2Value: "Standalone single-binary sync",
    metric3Label: "Multi-Arch & Security",
    metric3Value: "amd64+arm64 · LibSodium secrets",
    termTitle: "ocisail v0.3.0 · dual-engine execution topology",
    termStep1: "Sub-ms OCI 4-tuple check & upstream multi-arch manifest probe",
    termStep2: "Auto cloud-fork Actions activation + encrypted secret upload",
    termStep3: "Idempotent amd64 / arm64 manifest list push to target",
    termReady: "TOPOLOGY READY",
    ecosystemLabel: "Select any target registry preset to update the live workbench below:",
    studioTitle: "Dual-Engine Target & Command Studio",
    studioLead:
      "One normalized configuration outputs all 5 workflows: run remotely on GitHub Actions without local Docker (ocisail dispatch or pure gh), or transfer directly with ocisail sync when Docker is present.",
    statusValid: "OCI Validated",
    statusInvalid: "Validation Issue",
    longFlagsLabel: "Readable long flags",
    lblRegistry: "Registry Domain / Preset",
    lblNamespace: "Namespace / Org",
    lblNaming: "Path Naming Strategy",
    lblProfile: "GitHub Secret Profile",
    lblRepo: "Image Name Override (Optional)",
    lblTag: "Tag Override (Optional)",
    lblUser: "Registry Username",
    lblGhRepo: "GitHub Workflow Repo",
    lblImages: "Source Images or Inline Shorthands (one per line)",
    phReuseRepo: "Empty = reuse source image",
    phReuseTag: "Empty = reuse source tag",
    phGhRepo: "Empty = auto-fork & use your repo",
    previewHeader: "Live Normalized Mapping Preview (Source => Target)",
    tabSh: "Binary → Actions (No Docker)",
    tabGh: "Pure gh (0-Install)",
    tabCli: "Binary Direct Sync",
    tabFile: "images.txt",
    tabUi: "Actions Web UI",
    securityHint:
      "No local Docker needed: ocisail dispatch automatically cloud-forks <you>/ocisail on first run, enables Actions, and encrypts secrets into your own repo via gh secret set. On servers with Docker, switch to Binary Direct Sync.",
    bentoTitle: "Cloud Actions Speed Meets Single-Binary Portability",
    bentoLead:
      "One zero-dependency Rust core that dispatches remote GitHub Actions jobs from Docker-free laptops and runs direct multi-arch transfers on private intranet servers.",
    bento1Title: "Dual-Engine Execution: Cloud Without Docker, Direct With Docker",
    bento1Body:
      "When local Docker is absent, ocisail dispatch pre-validates rules, zero-clone forks your cloud runner, encrypts Secrets, and streams logs. On Docker hosts or air-gapped Harbor bastions, ocisail sync transfers images directly.",
    bento2Title: "Adaptive Multi-Arch Manifest Engine",
    bento2Body:
      "Probes docker manifest inspect --verbose before pulling. Merges multi-arch lists idempotently via --amend and falls back cleanly on single-arch upstream images.",
    bento3Title: "Smart Shorthand Inheritance (=>)",
    bento3Body:
      "Omit target repo or tag to inherit source values automatically. Digest-only sources derive deterministic hash tags so :latest is never overwritten by accident.",
    bento4Title: "Zero External Crates",
    bento4Body:
      "100% pure Rust 2024 standard library implementation. Compiles in ~1 second on fresh CI runners with zero third-party supply-chain surface.",
    bento5Title: "Retries, Fault Isolation & Disk Cleanup",
    bento5Body:
      "Exponential backoff on transient network errors, per-image batch isolation with summary reports, and automatic post-push image cleanup for CI runners.",
    specsTitle: "Registry Presets, Shorthand Grammar & Secret Profiles",
    specsLead:
      "Pass any custom OCI Distribution v2 endpoint or built-in cloud preset with automatic hierarchy constraint checks.",
    specTabPresets: "Registry Presets (9)",
    specTabShorthands: "Shorthand Rules (5)",
    specTabProfiles: "Secret Profiles (7)",
    thPreset: "Preset / Input",
    thDomain: "Canonical Domain",
    thHierarchy: "Namespace & Hierarchy Rule",
    loadInStudio: "Load Preset",
    ruleDockerhub: "Two-level <user>/<single-repo>:<tag>; pairs cleanly with --naming leaf or auto.",
    ruleGhcr: "Supports single-level and nested multi-segment paths under <owner>/...",
    ruleQuay: "Red Hat Quay; enforces single-level repository names under <namespace>.",
    ruleAcr: "Alibaba Cloud ACR personal edition single-level repo; pass full domain for enterprise instances.",
    ruleSwr: "Huawei Cloud SWR; enforces single-level repository names under <organization>.",
    ruleEcr: "AWS Elastic Container Registry; optional namespace prefix with multi-segment paths.",
    ruleGar: "Google Artifact Registry; maps <project>/<repo>/<image>:<tag>.",
    ruleTcr: "Tencent Cloud TCR; enforces single-level repository names under <namespace>.",
    ruleHarbor: "Any self-hosted Harbor, Nexus, Distribution v2, or private registry endpoint.",
    thRule: "Shorthand Expression",
    thResolved: "Normalized Target (swr:cn-east-3 / ocisail)",
    thInherited: "Inherited Automatically",
    inh1: "Inherits registry, namespace, source image name clickhouse, and tag 26.9.",
    inh2: "Inherits registry, namespace, and tag 4.4.0; overrides image name to kafka.",
    inh3: "Inherits registry, namespace, and flattened name; overrides tag to 4.4.0-prod.",
    inh4: "Trailing / switches registry and namespace while reusing source image name and tag.",
    inh5: "Derives a deterministic digest tag instead of overwriting :latest.",
    thProfile: "Profile (--profile)",
    thUserSecret: "Username Secret",
    thPassSecret: "Password / Token Secret",
    llmsTitle: "AI Assistant Context Specification (llms.txt)",
    llmsLead:
      "Standard llms.txt reference giving Claude, ChatGPT, Gemini, Cursor, and T3 Code instant mastery over ocisail long flags, presets, and encrypted gh dispatch recipes.",
    llmsOpenRaw: "Open /llms.txt",
    linesUnit: "lines",
    copyLabel: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    footerTagline:
      "Zero-dependency Rust multi-arch OCI container image synchronizer and hardened GitHub Actions engine.",
    footerColProduct: "Navigation",
    footerColResources: "Specifications",
    footerColCommunity: "Open Source",
    footerOrg: "ocisail Organization",
    footerActions: "GitHub Actions Workflow",
    footerCopyright: "Released under the MIT License · ocisail",
  },
  ja: {
    skipLink: "メインコンテンツへ移動",
    navStudio: "コマンド生成",
    navFeatures: "アーキテクチャ",
    navSpecs: "レジストリ仕様",
    navLlms: "llms.txt",
    menuOpen: "メニューを開く",
    menuClose: "メニューを閉じる",
    langMenuLabel: "表示言語を選択",
    themeToggleLabel: "テーマを切り替え",
    heroTitleLine1: "ワンコマンドでマルチアーキ",
    heroTitleLine2: "OCI イメージを任意のレジストリへ",
    heroLead:
      "外部依存ゼロの Rust CLI と GitHub Actions 同期エンジン。Docker Hub、GHCR、Quay、Harbor、Alibaba ACR、Huawei SWR、AWS ECR、プライベートレジストリに対応し、暗号化 gh ディスパッチで安全に転送先を切り替えられます。",
    ctaStudio: "コマンドスタジオを開く",
    ctaGithub: "GitHub リポジトリ",
    ctaLlms: "AI 仕様 (llms.txt)",
    quickDispatch: "Actions クラウド",
    quickPlan: "純粋な gh",
    quickInstall: "バイナリ直接",
    metric1Label: "ローカル環境",
    metric1Value: "DL不要 · 公式 gh のみ",
    metric2Label: "マルチアーキ",
    metric2Value: "amd64 + arm64 自動検出・統合",
    metric3Label: "認証情報保護",
    metric3Value: "gh secret set 暗号化",
    termTitle: "GitHub Actions · クラウド同期テレメトリ",
    termStep1: "ローカル OCI 参照検証と上流 Manifest プローブ",
    termStep2: "クライアント暗号化による GitHub Secret 更新",
    termStep3: "リモート取得と冪等なマルチアーキ Manifest 結合",
    termReady: "同期準備完了",
    ecosystemLabel: "プリセットをクリックして下のコマンドスタジオに読み込みます：",
    studioTitle: "インタラクティブ転送先 & コマンドスタジオ",
    studioLead:
      "src/reference.rs と同一の OCI パーサーを搭載。プリセット選択や => 短縮記法をリアルタイム検証し、読みやすいロングフラグのコマンドを生成します。",
    statusValid: "OCI 検証OK",
    statusInvalid: "検証エラー",
    longFlagsLabel: "可読ロングフラグ",
    lblRegistry: "レジストリドメイン / プリセット",
    lblNamespace: "ネームスペース / 組織",
    lblNaming: "パス命名戦略",
    lblProfile: "GitHub Secret プロファイル",
    lblRepo: "イメージ名上書き（任意）",
    lblTag: "タグ上書き（任意）",
    lblUser: "レジストリユーザー名",
    lblGhRepo: "GitHub リポジトリ",
    lblImages: "元イメージまたはインライン短縮ルール（1行に1件）",
    phReuseRepo: "空欄 = 元のイメージ名を継承",
    phReuseTag: "空欄 = 元のタグを継承",
    phGhRepo: "空欄 = 自分の Fork ($(gh api user)/ocisail)",
    previewHeader: "正規化マッピングプレビュー (Source => Target)",
    tabSh: "バイナリ → Actions",
    tabGh: "純粋な gh (DL不要)",
    tabCli: "バイナリ直接同期",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityHint:
      "パスワードはローカルの gh secret set で LibSodium 暗号化されてから送信されるため公開リポジトリでも安全です。履歴に残らない --password-stdin を推奨します。",
    bentoTitle: "頻繁なレジストリ切り替えのための設計",
    bentoLead:
      "クラウド固定の脆いシェルスクリプトを、単一の決定論的 Rust バイナリと堅牢な GitHub Actions へ置き換えます。",
    bento1Title: "Web 画面不要の暗号化 gh ディスパッチ",
    bento1Body:
      "1つのコマンドでローカル検証、gh secret set による暗号化アップロード、gh workflow run トリガーまで完結します。",
    bento2Title: "適応型マルチアーキ Manifest エンジン",
    bento2Body:
      "取得前に manifest inspect --verbose を実行し、マルチアーキは --amend で冪等結合、単一アーキはエラーなく直接プッシュします。",
    bento3Title: "スマート短縮継承 (=>)",
    bento3Body:
      "省略されたイメージ名やタグは元イメージから自動継承。Digest 指定時は安全なハッシュタグを派生し :latest 上書きを防ぎます。",
    bento4Title: "外部依存ゼロ・約1秒ビルド",
    bento4Body:
      "Rust 2024 標準ライブラリのみで実装。CI ランナー上で約1秒でコンパイルでき、サプライチェーンリスクを排除します。",
    bento5Title: "自動リトライ・障害分離・容量回収",
    bento5Body:
      "指数バックオフ再試行、イメージ単位の障害分離と集計レポート、プッシュ後の自動キャッシュ削除で CI ディスク枯渇を防ぎます。",
    specsTitle: "レジストリプリセット・短縮記法・Secret プロファイル",
    specsLead:
      "任意の OCI Distribution v2 エンドポイントまたは9種類のクラウドプリセットに対応し、階層制約を自動検証します。",
    specTabPresets: "プリセット一覧 (9)",
    specTabShorthands: "短縮記法ルール (5)",
    specTabProfiles: "Secret プロファイル (7)",
    thPreset: "プリセット / 入力",
    thDomain: "正規化ドメイン",
    thHierarchy: "ネームスペースと階層ルール",
    loadInStudio: "読み込む",
    ruleDockerhub: "2階層 <user>/<single-repo>:<tag>。--naming leaf または auto と好相性。",
    ruleGhcr: "<owner>/... 配下で単一階層および多階層パスをサポート。",
    ruleQuay: "Red Hat Quay。<namespace> 配下の単一階層リポジトリ名を検証。",
    ruleAcr: "Alibaba Cloud ACR 個人版は単一階層。Enterprise 版は完全ドメインを指定。",
    ruleSwr: "Huawei Cloud SWR。<organization> 配下の単一階層リポジトリ名を検証。",
    ruleEcr: "AWS ECR。任意のプレフィックスと多階層パスをサポート。",
    ruleGar: "Google Artifact Registry。<project>/<repo>/<image>:<tag> にマッピング。",
    ruleTcr: "Tencent Cloud TCR。<namespace> 配下の単一階層リポジトリ名を検証。",
    ruleHarbor: "セルフホスト Harbor、Nexus、Distribution v2、プライベートエンドポイント。",
    thRule: "ルール記述",
    thResolved: "解決後のターゲット (swr:cn-east-3 / ocisail)",
    thInherited: "自動継承される項目",
    inh1: "レジストリ、ネームスペース、イメージ名 clickhouse、タグ 26.9 をすべて継承。",
    inh2: "レジストリ、ネームスペース、元タグ 4.4.0 を継承し、名前のみ kafka に変更。",
    inh3: "レジストリ、ネームスペース、フラット化名を継承し、タグのみ 4.4.0-prod に変更。",
    inh4: "末尾の / で転送先レジストリとネームスペースを切り替えつつ名前とタグを継承。",
    inh5: ":latest を上書きせず、Digest から決定論的タグを自動生成。",
    thProfile: "プロファイル (--profile)",
    thUserSecret: "ユーザー名 Secret",
    thPassSecret: "パスワード / Token Secret",
    llmsTitle: "AI コーディング支援仕様 (llms.txt)",
    llmsLead:
      "Claude、ChatGPT、Gemini、Cursor、T3 Code 向けの標準 llms.txt。正確なロングフラグと暗号化 gh コマンドを即座に生成させます。",
    llmsOpenRaw: "/llms.txt を開く",
    linesUnit: "行",
    copyLabel: "コピー",
    copied: "コピー完了",
    copyFailed: "失敗",
    footerTagline:
      "外部依存ゼロの Rust マルチアーキ OCI イメージ同期 CLI & GitHub Actions エンジン。",
    footerColProduct: "ナビゲーション",
    footerColResources: "ドキュメント",
    footerColCommunity: "オープンソース",
    footerOrg: "ocisail 組織ページ",
    footerActions: "GitHub Actions ワークフロー",
    footerCopyright: "MIT License · ocisail オープンソース",
  },
  ko: {
    skipLink: "본문으로 건너뛰기",
    navStudio: "명령어 스튜디오",
    navFeatures: "아키텍처",
    navSpecs: "레지스트리 규격",
    navLlms: "llms.txt",
    menuOpen: "메뉴 열기",
    menuClose: "메뉴 닫기",
    langMenuLabel: "언어 선택",
    themeToggleLabel: "테마 전환",
    heroTitleLine1: "단 하나의 명령으로 멀티 아키텍처",
    heroTitleLine2: "OCI 이미지를 모든 레지스트리로",
    heroLead:
      "외부 의존성 제로의 Rust CLI 및 GitHub Actions 동기화 엔진. Docker Hub, GHCR, Quay, Harbor, Alibaba ACR, Huawei SWR, AWS ECR 및 프라이빗 레지스트리를 지원하며 암호화된 gh 디스패치로 즉시 대상 레지스트리를 전환합니다.",
    ctaStudio: "명령어 스튜디오 열기",
    ctaGithub: "GitHub 저장소",
    ctaLlms: "AI 명세 (llms.txt)",
    quickDispatch: "Actions 클라우드",
    quickPlan: "순수 gh",
    quickInstall: "바이너리 직접",
    metric1Label: "로컬 설치",
    metric1Value: "다운로드 0 · 순수 gh CLI",
    metric2Label: "매니페스트 엔진",
    metric2Value: "amd64 + arm64 적응형 병합",
    metric3Label: "자격 증명 보안",
    metric3Value: "gh secret set 암호화",
    termTitle: "GitHub Actions · 클라우드 멀티 아키텍처 텔레메트리",
    termStep1: "로컬 OCI 참조 검증 및 업스트림 Manifest 프로브",
    termStep2: "클라이언트 암호화 GitHub Actions Secret 업로드",
    termStep3: "원격 풀 및 멱등적 멀티 아키텍처 Manifest 병합",
    termReady: "동기화 준비됨",
    ecosystemLabel: "대상 레지스트리 프리셋을 클릭하면 아래 스튜디오에 즉시 로드됩니다:",
    studioTitle: "인터랙티브 대상 레지스트리 & 명령어 스튜디오",
    studioLead:
      "src/reference.rs 와 동일한 OCI 파서를 내장했습니다. 프리셋과 인라인 => 축약 규칙을 실시간 검증하고 가독성 높은 롱 플래그 명령어를 복사하세요.",
    statusValid: "OCI 검증 통과",
    statusInvalid: "규격 오류",
    longFlagsLabel: "가독성 롱 플래그",
    lblRegistry: "레지스트리 도메인 / 프리셋",
    lblNamespace: "네임스페이스 / 조직",
    lblNaming: "경로 명명 전략",
    lblProfile: "GitHub Secret 프로필",
    lblRepo: "이미지 이름 재정의 (선택)",
    lblTag: "태그 재정의 (선택)",
    lblUser: "레지스트리 사용자명",
    lblGhRepo: "GitHub 워크플로 저장소",
    lblImages: "원본 이미지 또는 인라인 축약 규칙 (줄당 1개)",
    phReuseRepo: "비워두면 원본 이미지 이름 재사용",
    phReuseTag: "비워두면 원본 태그 재사용",
    phGhRepo: "비워두면 내 Fork ($(gh api user)/ocisail)",
    previewHeader: "실시간 정규화 매핑 미리보기 (Source => Target)",
    tabSh: "바이너리 → Actions",
    tabGh: "순수 gh (무설치)",
    tabCli: "바이너리 직접 동기화",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityHint:
      "비밀번호는 로컬 gh secret set 에서 LibSodium 으로 암호화된 후 업로드되므로 공개 저장소에서도 안전합니다. 셸 기록 보호를 위해 --password-stdin 을 권장합니다.",
    bentoTitle: "빈번한 레지스트리 전환을 위한 엔지니어링",
    bentoLead:
      "클라우드별 하드코딩 셸 스크립트를 단일 결정론적 Rust 바이너리와 강화된 GitHub Actions 워크플로로 대체합니다.",
    bento1Title: "웹 UI 없이 암호화된 gh 디스패치",
    bento1Body:
      "터미널 명령 하나로 로컬 OCI 검증, gh secret set 클라이언트 암호화 업로드, gh workflow run 실행까지 한 번에 처리합니다.",
    bento2Title: "적응형 멀티 아키텍처 Manifest 엔진",
    bento2Body:
      "풀 전에 manifest inspect --verbose 를 프로브하여 멀티 아키텍처는 --amend 로 병합하고 단일 아키텍처 이미지는 오류 없이 직접 푸시합니다.",
    bento3Title: "스마트 축약 상속 (=>)",
    bento3Body:
      "생략된 이미지 이름과 태그는 원본에서 자동 상속되며, Digest 전용 참조는 안전한 해시 태그를 생성해 :latest 덮어쓰기를 방지합니다.",
    bento4Title: "외부 의존성 제로 · 1초 빌드",
    bento4Body:
      "100% 순수 Rust 2024 표준 라이브러리 구현으로 CI 러너에서 약 1초 만에 컴파일되며 공급망 위험이 없습니다.",
    bento5Title: "자동 재시도, 배치 격리 및 디스크 정리",
    bento5Body:
      "네트워크 오류 시 지수 백오프 재시도, 개별 이미지 실패 격리 및 요약 리포트, 푸시 후 로컬 캐시 정리로 CI 디스크 고갈을 막습니다.",
    specsTitle: "레지스트리 프리셋, 축약 문법 및 Secret 프로필",
    specsLead:
      "사용자 지정 OCI Distribution v2 도메인과 9가지 클라우드 프리셋을 지원하며 계층 제약을 자동 검증합니다.",
    specTabPresets: "레지스트리 프리셋 (9)",
    specTabShorthands: "축약 규칙 (5)",
    specTabProfiles: "Secret 프로필 (7)",
    thPreset: "프리셋 / 입력",
    thDomain: "정규화 도메인",
    thHierarchy: "네임스페이스 및 계층 규칙",
    loadInStudio: "불러오기",
    ruleDockerhub: "2단계 <user>/<single-repo>:<tag> 구조; --naming leaf 또는 auto 권장.",
    ruleGhcr: "<owner>/... 아래 단일 및 다중 중첩 경로 지원.",
    ruleQuay: "Red Hat Quay; <namespace> 아래 단일 계층 저장소 이름 강제.",
    ruleAcr: "Alibaba Cloud ACR 개인판 단일 계층; 엔터프라이즈는 전체 도메인 직접 입력.",
    ruleSwr: "Huawei Cloud SWR; <organization> 아래 단일 계층 저장소 이름 강제.",
    ruleEcr: "AWS ECR; 선택적 네임스페이스 접두사와 다중 경로 지원.",
    ruleGar: "Google Artifact Registry; <project>/<repo>/<image>:<tag> 매핑.",
    ruleTcr: "Tencent Cloud TCR; <namespace> 아래 단일 계층 저장소 이름 검증.",
    ruleHarbor: "자체 호스팅 Harbor, Nexus, Distribution v2 또는 프라이빗 엔드포인트.",
    thRule: "규칙 표현식",
    thResolved: "정규화 대상 주소 (swr:cn-east-3 / ocisail)",
    thInherited: "자동 상속 항목",
    inh1: "레지스트리, 네임스페이스, 이미지 이름 clickhouse 및 태그 26.9 전체 상속.",
    inh2: "레지스트리, 네임스페이스, 원본 태그 4.4.0 상속; 이름만 kafka 로 변경.",
    inh3: "레지스트리, 네임스페이스, 평탄화 이름 상속; 태그만 4.4.0-prod 로 변경.",
    inh4: "끝의 / 로 대상 레지스트리와 네임스페이스를 전환하며 원본 이름과 태그 재사용.",
    inh5: ":latest 덮어쓰기 대신 결정론적 Digest 태그를 자동 생성.",
    thProfile: "프로필 (--profile)",
    thUserSecret: "사용자명 Secret",
    thPassSecret: "비밀번호 / Token Secret",
    llmsTitle: "AI 코딩 어시스턴트 명세 (llms.txt)",
    llmsLead:
      "Claude, ChatGPT, Gemini, Cursor, T3 Code 가 ocisail 롱 플래그와 암호화 gh 명령을 즉시 생성할 수 있도록 표준 llms.txt 를 제공합니다.",
    llmsOpenRaw: "/llms.txt 열기",
    linesUnit: "줄",
    copyLabel: "복사",
    copied: "복사됨",
    copyFailed: "복사 실패",
    footerTagline:
      "외부 의존성 제로의 Rust 멀티 아키텍처 OCI 컨테이너 이미지 동기화 CLI 및 GitHub Actions 엔진.",
    footerColProduct: "바로가기",
    footerColResources: "명세 및 문서",
    footerColCommunity: "오픈소스",
    footerOrg: "ocisail 조직",
    footerActions: "GitHub Actions 워크플로",
    footerCopyright: "MIT 라이선스 · ocisail 오픈소스 프로젝트",
  },
  es: {
    skipLink: "Saltar al contenido principal",
    navStudio: "Estudio CLI",
    navFeatures: "Arquitectura",
    navSpecs: "Registros",
    navLlms: "llms.txt",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    langMenuLabel: "Seleccionar idioma",
    themeToggleLabel: "Cambiar tema de color",
    heroTitleLine1: "Sincroniza imágenes OCI multi-arquitectura",
    heroTitleLine2: "a cualquier registro con un comando",
    heroLead:
      "Motor CLI en Rust sin dependencias externas y flujo de GitHub Actions para Docker Hub, GHCR, Quay, Harbor, Alibaba ACR, Huawei SWR, AWS ECR y registros privados. Cambia de destino mediante gh cifrado y reutiliza nombres y tags automáticamente.",
    ctaStudio: "Abrir Estudio de Comandos",
    ctaGithub: "Ver en GitHub",
    ctaLlms: "Prompt IA (llms.txt)",
    quickDispatch: "Cloud Actions",
    quickPlan: "Pure gh (0-Install)",
    quickInstall: "Direct Binary",
    metric1Label: "Instalación Local",
    metric1Value: "0 descargas · gh nativo",
    metric2Label: "Motor Manifest",
    metric2Value: "Fusión adaptativa amd64 + arm64",
    metric3Label: "Transporte Seguro",
    metric3Value: "gh secret set LibSodium",
    termTitle: "GitHub Actions · telemetría multi-arch en la nube",
    termStep1: "Validación OCI local y sondeo de manifiesto origen",
    termStep2: "Carga de secreto en GitHub Actions cifrada en cliente",
    termStep3: "Descarga remota y fusión idempotente multi-arquitectura",
    termReady: "LISTO",
    ecosystemLabel: "Haz clic en cualquier registro predefinido para cargarlo en el estudio:",
    studioTitle: "Estudio Interactivo de Destino y Comandos",
    studioLead:
      "Replica exactamente el analizador OCI de src/reference.rs. Elige un preset, ajusta namespaces o abreviaturas =>, valida reglas en vivo y copia comandos con flags largos legibles.",
    statusValid: "OCI Validado",
    statusInvalid: "Error de Regla",
    longFlagsLabel: "Flags largos legibles",
    lblRegistry: "Dominio / Preset de Registro",
    lblNamespace: "Namespace / Organización",
    lblNaming: "Estrategia de Nombres",
    lblProfile: "Perfil de Secreto GitHub",
    lblRepo: "Nombre de Imagen (Opcional)",
    lblTag: "Tag Destino (Opcional)",
    lblUser: "Usuario del Registro",
    lblGhRepo: "Repositorio GitHub",
    lblImages: "Imágenes Origen o Reglas Abreviadas (una por línea)",
    phReuseRepo: "Vacío = heredar nombre origen",
    phReuseTag: "Vacío = heredar tag origen",
    phGhRepo: "Vacío = tu fork ($(gh api user)/ocisail)",
    previewHeader: "Vista Previa Normalizada (Source => Target)",
    tabSh: "Binario → Actions",
    tabGh: "gh Puro (0 Descargas)",
    tabCli: "Binario Directo",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityHint:
      "Las contraseñas enviadas con dispatch se cifran localmente con LibSodium mediante gh secret set, seguro incluso en repositorios públicos. Usa --password-stdin para proteger tu historial.",
    bentoTitle: "Diseñado para Cambiar de Registro sin Fricción",
    bentoLead:
      "Sustituye scripts frágiles atados a un proveedor por un binario Rust determinista y un flujo GitHub Actions endurecido.",
    bento1Title: "Despacho gh Cifrado sin Tocar la Web",
    bento1Body:
      "Un solo comando valida referencias localmente, cifra credenciales con gh secret set y lanza gh workflow run sin abrir páginas de configuración.",
    bento2Title: "Motor Multi-Arquitectura Adaptativo",
    bento2Body:
      "Inspecciona manifest inspect --verbose antes de descargar; fusiona listas multi-arch con --amend y degrada con elegancia en imágenes de una sola arquitectura.",
    bento3Title: "Herencia Inteligente (=>)",
    bento3Body:
      "Omite repositorio o tag para heredarlos del origen. Las referencias por digest generan un tag hash determinista sin sobrescribir :latest.",
    bento4Title: "Cero Dependencias Externas",
    bento4Body:
      "Implementado 100% con la biblioteca estándar de Rust 2024. Compila en ~1 segundo en CI sin superficie de cadena de suministro.",
    bento5Title: "Reintentos, Aislamiento y Limpieza",
    bento5Body:
      "Retroceso exponencial ante fallos de red, aislamiento por imagen con resumen final y limpieza automática de capas en disco.",
    specsTitle: "Presets de Registro, Sintaxis Abreviada y Perfiles",
    specsLead:
      "Admite cualquier endpoint OCI Distribution v2 o 9 presets en la nube con validación automática de jerarquía.",
    specTabPresets: "Presets de Registro (9)",
    specTabShorthands: "Reglas Abreviadas (5)",
    specTabProfiles: "Perfiles Secret (7)",
    thPreset: "Preset / Entrada",
    thDomain: "Dominio Canónico",
    thHierarchy: "Regla de Jerarquía",
    loadInStudio: "Cargar",
    ruleDockerhub: "Dos niveles <usuario>/<repo-simple>:<tag>; ideal con --naming leaf o auto.",
    ruleGhcr: "Admite rutas simples y multinivel bajo <propietario>/...",
    ruleQuay: "Red Hat Quay; exige nombres de repositorio de un solo nivel.",
    ruleAcr: "Alibaba Cloud ACR personal de un nivel; usa dominio completo para Enterprise.",
    ruleSwr: "Huawei Cloud SWR; exige nombres de un solo nivel bajo <organización>.",
    ruleEcr: "AWS ECR; prefijo opcional con rutas de múltiples segmentos.",
    ruleGar: "Google Artifact Registry; mapea <proyecto>/<repo>/<imagen>:<tag>.",
    ruleTcr: "Tencent Cloud TCR; repositorio de un nivel bajo <namespace>.",
    ruleHarbor: "Cualquier instancia Harbor, Nexus o registro privado OCI v2.",
    thRule: "Expresión",
    thResolved: "Destino Resuelto (swr:cn-east-3 / ocisail)",
    thInherited: "Campos Heredados",
    inh1: "Hereda registro, namespace, nombre clickhouse y tag 26.9.",
    inh2: "Hereda registro, namespace y tag 4.4.0; cambia solo el nombre a kafka.",
    inh3: "Hereda registro, namespace y nombre aplanado; cambia solo el tag.",
    inh4: "La barra final / cambia registro y namespace reutilizando nombre y tag.",
    inh5: "Deriva un tag determinista del digest sin pisar :latest.",
    thProfile: "Perfil (--profile)",
    thUserSecret: "Secreto Usuario",
    thPassSecret: "Secreto Contraseña / Token",
    llmsTitle: "Especificación para Asistentes IA (llms.txt)",
    llmsLead:
      "Archivo estándar llms.txt para que Claude, ChatGPT, Gemini, Cursor y T3 Code generen comandos ocisail validados al instante.",
    llmsOpenRaw: "Abrir /llms.txt",
    linesUnit: "líneas",
    copyLabel: "Copiar",
    copied: "Copiado",
    copyFailed: "Error",
    footerTagline:
      "Sincronizador multi-arch de imágenes OCI en Rust sin dependencias y motor seguro para GitHub Actions.",
    footerColProduct: "Navegación",
    footerColResources: "Documentación",
    footerColCommunity: "Comunidad",
    footerOrg: "Organización ocisail",
    footerActions: "Flujo GitHub Actions",
    footerCopyright: "Licencia MIT · Proyecto Open Source ocisail",
  },
  fr: {
    skipLink: "Aller au contenu principal",
    navStudio: "Studio CLI",
    navFeatures: "Architecture",
    navSpecs: "Registres",
    navLlms: "llms.txt",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    langMenuLabel: "Choisir la langue",
    themeToggleLabel: "Basculer le thème",
    heroTitleLine1: "Synchronisez vos images OCI multi-arch",
    heroTitleLine2: "vers tout registre en une commande",
    heroLead:
      "CLI Rust sans dépendance externe et moteur GitHub Actions pour Docker Hub, GHCR, Quay, Harbor, Alibaba ACR, Huawei SWR, AWS ECR et registres privés. Changez de cible via gh chiffré et héritez automatiquement des noms et tags.",
    ctaStudio: "Ouvrir le Studio CLI",
    ctaGithub: "Voir sur GitHub",
    ctaLlms: "Spéc IA (llms.txt)",
    quickDispatch: "Cloud Actions",
    quickPlan: "Pure gh (0-Install)",
    quickInstall: "Direct Binary",
    metric1Label: "Empreinte Locale",
    metric1Value: "0 téléchargement · gh pur",
    metric2Label: "Moteur Manifest",
    metric2Value: "Fusion adaptative amd64 + arm64",
    metric3Label: "Secrets Chiffrés",
    metric3Value: "gh secret set LibSodium",
    termTitle: "GitHub Actions · télémétrie multi-arch cloud",
    termStep1: "Validation OCI locale et inspection du manifeste amont",
    termStep2: "Chiffrement client du secret GitHub Actions",
    termStep3: "Tirage distant et fusion idempotente multi-architecture",
    termReady: "PRÊT",
    ecosystemLabel: "Cliquez sur un préréglage de registre pour le charger dans le studio :",
    studioTitle: "Studio Interactif de Cible & Commandes",
    studioLead:
      "Fidèle au parseur OCI de src/reference.rs. Sélectionnez un registre, ajustez le namespace ou les raccourcis =>, vérifiez la validité en direct et copiez des commandes à options longues.",
    statusValid: "OCI Validé",
    statusInvalid: "Conflit OCI",
    longFlagsLabel: "Options longues lisibles",
    lblRegistry: "Domaine / Préréglage Registre",
    lblNamespace: "Namespace / Organisation",
    lblNaming: "Stratégie de Nommage",
    lblProfile: "Profil Secret GitHub",
    lblRepo: "Nom d'image forcé (Optionnel)",
    lblTag: "Tag forcé (Optionnel)",
    lblUser: "Utilisateur du Registre",
    lblGhRepo: "Dépôt GitHub",
    lblImages: "Images Sources ou Raccourcis => (un par ligne)",
    phReuseRepo: "Vide = réutiliser le nom source",
    phReuseTag: "Vide = réutiliser le tag source",
    phGhRepo: "Vide = votre fork ($(gh api user)/ocisail)",
    previewHeader: "Aperçu Normalisé en Direct (Source => Target)",
    tabSh: "Binaire → Actions",
    tabGh: "gh Pur (0 Téléch.)",
    tabCli: "Binaire Direct",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityHint:
      "Les mots de passe transmis via dispatch sont chiffrés localement (LibSodium) par gh secret set avant envoi. Préférez --password-stdin pour éviter l'historique shell.",
    bentoTitle: "Conçu pour Changer de Registre à Haute Fréquence",
    bentoLead:
      "Remplacez les scripts figés par fournisseur par un binaire Rust déterministe et un workflow GitHub Actions durci.",
    bento1Title: "Déclenchement gh Chiffré Zéro-UI",
    bento1Body:
      "Une seule commande valide les références localement, chiffre les identifiants via gh secret set et lance gh workflow run en toute sécurité.",
    bento2Title: "Moteur Multi-Architecture Adaptatif",
    bento2Body:
      "Sonde manifest inspect --verbose avant téléchargement, fusionne en mode idempotent via --amend et gère sans erreur les images mono-architecture.",
    bento3Title: "Héritage par Raccourci (=>)",
    bento3Body:
      "Omettez nom ou tag pour hériter de la source. Les références par digest dérivent un tag déterministe sans écraser :latest.",
    bento4Title: "Zéro Dépendance Externe",
    bento4Body:
      "100 % bibliothèque standard Rust 2024. Compilation en ~1 seconde sur CI sans risque de chaîne d'approvisionnement.",
    bento5Title: "Tentatives, Isolation et Nettoyage Disque",
    bento5Body:
      "Backoff exponentiel réseau, isolation des erreurs par image avec bilan complet et purge automatique du cache disque CI.",
    specsTitle: "Préréglages, Grammaire de Raccourcis & Profils Secrets",
    specsLead:
      "Compatible avec tout registre OCI Distribution v2 ou 9 préréglages cloud avec vérification hiérarchique intégrée.",
    specTabPresets: "Préréglages (9)",
    specTabShorthands: "Raccourcis (5)",
    specTabProfiles: "Profils Secrets (7)",
    thPreset: "Préréglage / Entrée",
    thDomain: "Domaine Canonique",
    thHierarchy: "Règle Hiérarchique",
    loadInStudio: "Charger",
    ruleDockerhub: "Deux niveaux <user>/<single-repo>:<tag> ; idéal avec --naming leaf ou auto.",
    ruleGhcr: "Chemins simples ou imbriqués sous <owner>/...",
    ruleQuay: "Red Hat Quay ; impose un dépôt à un seul niveau sous <namespace>.",
    ruleAcr: "Alibaba Cloud ACR personnel à un niveau ; domaine complet pour Enterprise.",
    ruleSwr: "Huawei Cloud SWR ; impose un dépôt à un seul niveau sous <organization>.",
    ruleEcr: "AWS ECR ; préfixe optionnel et chemins multi-segments.",
    ruleGar: "Google Artifact Registry ; format <project>/<repo>/<image>:<tag>.",
    ruleTcr: "Tencent Cloud TCR ; dépôt à un seul niveau sous <namespace>.",
    ruleHarbor: "Tout serveur Harbor, Nexus, Distribution v2 ou registre privé.",
    thRule: "Expression",
    thResolved: "Cible Résolue (swr:cn-east-3 / ocisail)",
    thInherited: "Champs Hérités",
    inh1: "Hérite du registre, du namespace, du nom clickhouse et du tag 26.9.",
    inh2: "Hérite du registre, du namespace et du tag 4.4.0 ; renomme en kafka.",
    inh3: "Hérite du registre, du namespace et du nom aplati ; remplace le tag.",
    inh4: "Le / final change registre et namespace tout en gardant nom et tag.",
    inh5: "Dérive un tag de digest déterministe au lieu d'écraser :latest.",
    thProfile: "Profil (--profile)",
    thUserSecret: "Secret Utilisateur",
    thPassSecret: "Secret Mot de passe / Token",
    llmsTitle: "Spécification pour Assistants IA (llms.txt)",
    llmsLead:
      "Référence standard llms.txt permettant à Claude, ChatGPT, Gemini, Cursor et T3 Code de générer des commandes ocisail exactes.",
    llmsOpenRaw: "Ouvrir /llms.txt",
    linesUnit: "lignes",
    copyLabel: "Copier",
    copied: "Copié",
    copyFailed: "Échec",
    footerTagline:
      "Synchroniseur d'images OCI multi-arch en Rust sans dépendance et moteur GitHub Actions sécurisé.",
    footerColProduct: "Navigation",
    footerColResources: "Spécifications",
    footerColCommunity: "Open Source",
    footerOrg: "Organisation ocisail",
    footerActions: "Workflow GitHub Actions",
    footerCopyright: "Licence MIT · Projet Open Source ocisail",
  },
  de: {
    skipLink: "Zum Hauptinhalt springen",
    navStudio: "Befehls-Studio",
    navFeatures: "Architektur",
    navSpecs: "Registries",
    navLlms: "llms.txt",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    langMenuLabel: "Sprache wählen",
    themeToggleLabel: "Farbschema wechseln",
    heroTitleLine1: "Multi-Arch OCI-Images mit einem",
    heroTitleLine2: "Befehl in jede Registry synchronisieren",
    heroLead:
      "Abhängigkeitsfreie Rust-CLI und GitHub-Actions-Engine für Docker Hub, GHCR, Quay, Harbor, Alibaba ACR, Huawei SWR, AWS ECR und private Registries. Zielwechsel per verschlüsseltem gh-Dispatch mit automatischer Namens- und Tag-Vererbung.",
    ctaStudio: "Befehls-Studio öffnen",
    ctaGithub: "Auf GitHub ansehen",
    ctaLlms: "KI-Spezifikation (llms.txt)",
    quickDispatch: "Cloud Actions",
    quickPlan: "Pure gh (0-Install)",
    quickInstall: "Direct Binary",
    metric1Label: "Lokale Installation",
    metric1Value: "0 Downloads · reines gh",
    metric2Label: "Manifest-Engine",
    metric2Value: "Adaptiver amd64 + arm64 Merge",
    metric3Label: "Secret-Schutz",
    metric3Value: "gh secret set LibSodium",
    termTitle: "GitHub Actions · Cloud-Multi-Arch-Telemetrie",
    termStep1: "Lokale OCI-Prüfung und Upstream-Manifest-Analyse",
    termStep2: "Clientseitig verschlüsselter GitHub-Secret-Upload",
    termStep3: "Remote-Pull und idempotenter Multi-Arch-Manifest-Merge",
    termReady: "BEREIT",
    ecosystemLabel: "Klicken Sie auf ein Registry-Preset, um es direkt im Studio zu laden:",
    studioTitle: "Interaktives Ziel- & Befehls-Studio",
    studioLead:
      "Exakte Abbildung des OCI-Parsers aus src/reference.rs. Wählen Sie ein Preset, passen Sie Namespace oder =>-Kurzschreibweisen an und kopieren Sie lesbare Long-Flag-Befehle.",
    statusValid: "OCI Gültig",
    statusInvalid: "Regelkonflikt",
    longFlagsLabel: "Lesbare Long-Flags",
    lblRegistry: "Registry-Domain / Preset",
    lblNamespace: "Namespace / Organisation",
    lblNaming: "Pfad-Namensstrategie",
    lblProfile: "GitHub-Secret-Profil",
    lblRepo: "Image-Name überschreiben (Optional)",
    lblTag: "Tag überschreiben (Optional)",
    lblUser: "Registry-Benutzername",
    lblGhRepo: "GitHub-Repository",
    lblImages: "Quell-Images oder Kurzregeln (eine pro Zeile)",
    phReuseRepo: "Leer = Quell-Image-Namen übernehmen",
    phReuseTag: "Leer = Quell-Tag übernehmen",
    phGhRepo: "Leer = eigener Fork ($(gh api user)/ocisail)",
    previewHeader: "Normalisierte Live-Vorschau (Source => Target)",
    tabSh: "Binary → Actions",
    tabGh: "Reines gh (0-Download)",
    tabCli: "Binary Direkt-Sync",
    tabFile: "images.txt",
    tabUi: "Actions UI",
    securityHint:
      "Über dispatch übergebene Passwörter werden lokal via gh secret set mit LibSodium verschlüsselt. Nutzen Sie --password-stdin zum Schutz Ihrer Shell-Historie.",
    bentoTitle: "Entwickelt für häufige Ziel-Registry-Wechsel",
    bentoLead:
      "Ersetzt fragile Cloud-Skripte durch ein deterministisches Rust-Binary und einen gehärteten GitHub-Actions-Workflow.",
    bento1Title: "Verschlüsselter Zero-UI gh-Dispatch",
    bento1Body:
      "Ein Befehl prüft Zuordnungen lokal, verschlüsselt Zugangsdaten per gh secret set und startet gh workflow run sicher auch in öffentlichen Repos.",
    bento2Title: "Adaptive Multi-Arch-Manifest-Engine",
    bento2Body:
      "Prüft vorab manifest inspect --verbose, führt Multi-Arch-Listen idempotent per --amend zusammen und verarbeitet Single-Arch-Images fehlerfrei.",
    bento3Title: "Intelligente Kurzform-Vererbung (=>)",
    bento3Body:
      "Ausgelassene Namen oder Tags werden automatisch übernommen; reine Digest-Quellen erzeugen sichere Hash-Tags statt :latest zu überschreiben.",
    bento4Title: "Null externe Abhängigkeiten",
    bento4Body:
      "100 % Rust-2024-Standardbibliothek. Kompiliert in rund 1 Sekunde auf frischen CI-Runnern ohne Supply-Chain-Risiko.",
    bento5Title: "Retries, Fehlerisolierung & Speicherbereinigung",
    bento5Body:
      "Exponentieller Backoff, Einzelbild-Fehlerisolierung mit Gesamtbericht und automatisches Löschen lokaler Layer gegen volle CI-Disks.",
    specsTitle: "Registry-Presets, Kurzsyntax & Secret-Profile",
    specsLead:
      "Unterstützt jeden OCI-Distribution-v2-Endpunkt sowie 9 Cloud-Presets inklusive Hierarchieprüfung.",
    specTabPresets: "Registry-Presets (9)",
    specTabShorthands: "Kurzsyntax (5)",
    specTabProfiles: "Secret-Profile (7)",
    thPreset: "Preset / Eingabe",
    thDomain: "Kanonische Domain",
    thHierarchy: "Hierarchie- & Pfadregel",
    loadInStudio: "Laden",
    ruleDockerhub: "Zweistufig <user>/<single-repo>:<tag>; ideal mit --naming leaf oder auto.",
    ruleGhcr: "Unterstützt einfache und verschachtelte Pfade unter <owner>/...",
    ruleQuay: "Red Hat Quay; erzwingt einstufige Repository-Namen unter <namespace>.",
    ruleAcr: "Alibaba Cloud ACR Personal einstufig; für Enterprise volle Domain angeben.",
    ruleSwr: "Huawei Cloud SWR; erzwingt einstufige Namen unter <organization>.",
    ruleEcr: "AWS ECR; optionaler Präfix mit mehrstufigen Pfaden.",
    ruleGar: "Google Artifact Registry; Schema <project>/<repo>/<image>:<tag>.",
    ruleTcr: "Tencent Cloud TCR; einstufiges Repository unter <namespace>.",
    ruleHarbor: "Beliebige Harbor-, Nexus-, Distribution-v2- oder private Registry.",
    thRule: "Ausdruck",
    thResolved: "Aufgelöstes Ziel (swr:cn-east-3 / ocisail)",
    thInherited: "Automatisch übernommen",
    inh1: "Übernimmt Registry, Namespace, Image-Name clickhouse und Tag 26.9.",
    inh2: "Übernimmt Registry, Namespace und Tag 4.4.0; setzt Name auf kafka.",
    inh3: "Übernimmt Registry, Namespace und flachen Namen; setzt Tag auf 4.4.0-prod.",
    inh4: "Abschließendes / wechselt Registry und Namespace bei gleichem Namen & Tag.",
    inh5: "Leitet deterministischen Digest-Tag ab, ohne :latest zu überschreiben.",
    thProfile: "Profil (--profile)",
    thUserSecret: "Benutzer-Secret",
    thPassSecret: "Passwort- / Token-Secret",
    llmsTitle: "KI-Assistenten-Spezifikation (llms.txt)",
    llmsLead:
      "Standardisierte llms.txt-Referenz für Claude, ChatGPT, Gemini, Cursor und T3 Code zur präzisen Generierung von ocisail-Befehlen.",
    llmsOpenRaw: "/llms.txt öffnen",
    linesUnit: "Zeilen",
    copyLabel: "Kopieren",
    copied: "Kopiert",
    copyFailed: "Fehler",
    footerTagline:
      "Abhängigkeitsfreie Rust-CLI zur Multi-Arch-OCI-Synchronisation und gehärtete GitHub-Actions-Engine.",
    footerColProduct: "Navigation",
    footerColResources: "Spezifikationen",
    footerColCommunity: "Open Source",
    footerOrg: "ocisail Organisation",
    footerActions: "GitHub-Actions-Workflow",
    footerCopyright: "MIT-Lizenz · Open-Source-Projekt ocisail",
  },
};

// 将任意语言标签映射为受支持的语种代码
export function matchLanguageTag(raw: string | null | undefined): LangCode | null {
  if (!raw) return null;
  const tag = raw.trim().toLowerCase();
  if (!tag) return null;

  if (
    tag === "zh-tw" ||
    tag === "zh-hk" ||
    tag === "zh-mo" ||
    tag.includes("hant")
  ) {
    return "zh-TW";
  }
  if (tag === "zh" || tag.startsWith("zh-") || tag.includes("hans")) {
    return "zh-CN";
  }
  if (tag === "en" || tag.startsWith("en-")) return "en";
  if (tag === "ja" || tag.startsWith("ja-")) return "ja";
  if (tag === "ko" || tag.startsWith("ko-")) return "ko";
  if (tag === "es" || tag.startsWith("es-")) return "es";
  if (tag === "fr" || tag.startsWith("fr-")) return "fr";
  if (tag === "de" || tag.startsWith("de-")) return "de";

  return null;
}

// 探测初始语言：URL 参数 > 用户历史选择 > 浏览器语言列表 > 默认简体中文 (zh-CN)
export function detectInitialLanguage(): LangCode {
  if (typeof window === "undefined") return "zh-CN";

  try {
    const urlParam = new URLSearchParams(window.location.search).get("lang");
    const matchedUrl = matchLanguageTag(urlParam);
    if (matchedUrl) return matchedUrl;
  } catch {}

  try {
    const saved = localStorage.getItem("ocisail-lang");
    const matchedSaved = matchLanguageTag(saved);
    if (matchedSaved) return matchedSaved;
  } catch {}

  const candidates =
    typeof navigator !== "undefined" &&
    Array.isArray(navigator.languages) &&
    navigator.languages.length > 0
      ? navigator.languages
      : typeof navigator !== "undefined" && navigator.language
        ? [navigator.language]
        : [];

  for (const candidate of candidates) {
    const matched = matchLanguageTag(candidate);
    if (matched) return matched;
  }

  return "zh-CN";
}
