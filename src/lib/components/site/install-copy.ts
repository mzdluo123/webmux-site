// Copy for the install generator. Commands and facts follow README "快速开始" and
// docs/deployment/install-and-upgrade.md / windows-wsl.md in mzdluo123/webmux.
export type InstallLang = "zh-cn" | "en";

export const installCopy = {
  "zh-cn": {
    tabsLabel: "安装方式",
    tabs: {
      linux: "Linux / macOS",
      windows: "Windows",
      packages: "deb / rpm",
      source: "从源码构建",
    },
    copy: "复制命令",
    copied: "已复制",
    copyFailed: "无法自动复制，请手动选中下方命令",
    sep: "、",
    end: "。",
    linux: {
      s1: "1. 安装。",
      s1d: "自动识别 Linux / macOS 与架构；优先用 minisign 或支持 Ed25519 的 OpenSSL 验证发布清单签名，再按清单校验二进制的 SHA-256。通过后安装到 ~/.local/bin，无需 sudo。",
      s2: "2. 运行。",
      s2d: "在运行 WebMux 的电脑上打开 http://localhost:7681。新安装可设访问密码、创建 Passkey 或选择仅本机使用。进入工作台后点「新建会话」。远程首次设置需一次性认领码。",
      s3: "3. 下一步：",
      services: "让服务常驻后台",
      remote: "从手机访问",
      attach: "在常用终端里启动 agent",
    },
    options: {
      title: "更多选项：国内镜像、开发版、固定版本、安装目录",
      mirror: "从 ghfast.top 镜像获取安装脚本",
      mirrorNote:
        "这会直接执行镜像返回的脚本；签名不能保护已被替换的验签脚本。优先从 GitHub 获取脚本，或先用独立可信的摘要核对脚本本身。",
      dev: "安装开发版（预发布 Release dev 中的当前开发版）",
      devNote:
        "只影响本次安装，不写配置；想让 webmux update check 也跟随开发版，再执行 sudo webmux update channel dev。",
      version: "固定版本（留空为最新；v0.11.0 以前需另行提供可信的 WEBMUX_SHA256）",
      dir: "安装目录（留空为 ~/.local/bin）",
    },
    windows: {
      s1: "1. 选择架构。",
      s1d: "Windows 10 22H2 及以上或 Windows 11 可直接运行，无需 WSL。下方为 amd64 安装包；ARM 设备请在 Windows 下载页选择 arm64。",
      s2: "2. 下载并运行",
      s2d: "。仅为当前用户安装。若遇到 SmartScreen 提示，请先核对发布清单签名和安装包的 SHA-256。",
      s2fallback: "适用于你的架构的 Windows 托盘程序",
      s2tray: "（托盘程序，无需安装）。",
      s3: "3. 从托盘打开 WebMux。",
      s3d: "在本机浏览器完成首次设置。需要 Linux 工具时再安装 WSL 2 和发行版，通过托盘启用 WSL 主机。",
      more: "Windows 全部下载、双环境设置与故障诊断",
    },
    packages: {
      archNote:
        "以下示例需先安装 minisign 0.11 或以上版本。arm64 设备请把 file 换成下载表中对应的软件包。",
      enable: "开机自启。",
      enableNote:
        "软件包不会为任何用户启用服务；启动后到浏览器完成首次设置。包内另带自动更新的 systemd 定时器，第一次装上带定时器的版本时启用。",
      none: (v?: string) =>
        `${v ? `v${v}` : "当前版本"} 未附带 deb / rpm 包，请使用 Linux / macOS 一键脚本。`,
      doc: "安装包说明",
    },
    source: {
      intro: "只想自己编译、不参与开发时，装好 Go 1.26+、Node.js、pnpm 与 GNU Make 后执行：",
      more: "开发环境与构建要求",
    },
  },
  en: {
    tabsLabel: "Install method",
    tabs: {
      linux: "Linux / macOS",
      windows: "Windows",
      packages: "deb / rpm",
      source: "Build from source",
    },
    copy: "Copy command",
    copied: "Copied",
    copyFailed: "Copy failed; select the command below manually",
    sep: ", ",
    end: ".",
    linux: {
      s1: "1. Install.",
      s1d: "Detects Linux / macOS and your architecture. With minisign or Ed25519-capable OpenSSL, it verifies the release manifest signature, then checks the binary’s SHA-256 before installing to ~/.local/bin. No sudo needed.",
      s2: "2. Run.",
      s2d: "Open http://localhost:7681 on the host. On a fresh install, set a password, create a Passkey or choose local-only mode. Then click “New session”. Remote setup requires a one-time code.",
      s3: "3. Next:",
      services: "keep it running in the background",
      remote: "reach it from your phone",
      attach: "start agents from your usual terminal",
    },
    options: {
      title: "More options: mirror, dev build, pinned version, install directory",
      mirror: "Fetch the installer script from the ghfast.top mirror",
      mirrorNote:
        "This executes the script returned by a third party. A replaced script could skip verification. Prefer GitHub for the script itself, or check the script against a digest from an independent trusted source first.",
      dev: "Install the development build (current build from the pre-release “dev” Release)",
      devNote:
        "Applies to this install only and saves nothing; to make webmux update check follow the dev channel too, run sudo webmux update channel dev afterwards.",
      version:
        "Pin a version (empty = latest; before v0.11.0 supply a trusted WEBMUX_SHA256 separately)",
      dir: "Install directory (empty = ~/.local/bin)",
    },
    windows: {
      s1: "1. Choose your architecture.",
      s1d: "Windows 10 22H2+ or Windows 11 runs WebMux without WSL. The installer below is for amd64. On ARM, choose arm64 on the Windows downloads page.",
      s2: "2. Download and run",
      s2d: ". It installs for the current user only. If SmartScreen warns, verify the signed release manifest and the installer’s SHA-256 first.",
      s2fallback: "the Windows tray app for your architecture",
      s2tray: " (the tray app; no installer needed).",
      s3: "3. Open WebMux from the tray.",
      s3d: "Complete setup in the local browser. For Linux tools, install WSL 2 and a distribution, then enable the WSL host in the tray.",
      more: "All Windows downloads, dual-host setup and troubleshooting",
    },
    packages: {
      archNote:
        "Install minisign 0.11 or newer first. On arm64, set file to the matching package name from the download table.",
      enable: "Start at login.",
      enableNote:
        "Packages never enable the service for any user. After starting the service, finish setup in the browser. They also ship an auto-update systemd timer, enabled the first time you install a version that includes it.",
      none: (v?: string) =>
        `${v ? `v${v}` : "This release"} ships no deb / rpm packages; use the Linux / macOS script instead.`,
      doc: "About the packages",
    },
    source: {
      intro: "To compile it yourself, install Go 1.26+, Node.js, pnpm and GNU Make, then run:",
      more: "Development setup and build requirements",
    },
  },
} as const;
