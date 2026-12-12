import type { APIRoute } from "astro";
import sidebar from "../data/docs-sidebar.json";
import { latest } from "../lib/releases";
import { INSTALL_URL, RELAY_CONSOLE_URL, REPO_URL, SITE_URL } from "../../site.config.mjs";

// Plain-text product summary for LLMs and agents (seo.md#面向-ai-搜索与-agent, features.md#9-llmstxt).
// Facts mirror the home page; the version comes from build-time release data.
const abs = (p: string) => new URL(p, SITE_URL).href;

export const GET: APIRoute = () => {
  const docs = sidebar.flatMap((g) => [
    `\n### ${g.label}\n`,
    ...g.items.map((i) => `- [${i.label}](${abs(i.link)})`),
  ]);
  const body = `# WebMux

> A terminal that keeps running in the browser, built for driving CLI agents such as Claude Code and Codex remotely. 在浏览器里持续运行的终端，为远程遥控 Claude Code、Codex 等 CLI agent 而生。

Sessions live on the server; browsers, phones and local terminals attach to them. Native server builds for Linux, macOS and Windows (amd64 / arm64). The Windows installer includes the tray and native server; WSL 2 is optional and can be added as a companion host. No root, tmux, database or Node runtime needed. MIT licensed.
${latest ? `\nLatest release: ${latest.tag} (${latest.publishedAt.slice(0, 10)}), ${latest.url}\n` : ""}
## Install

On Linux or macOS:

\`\`\`sh
curl -fsSL ${INSTALL_URL} | sh
webmux
\`\`\`

On Windows, run the matching \`webmux-setup-windows-<arch>.exe\` and choose “打开 WebMux” (Open WebMux) in the tray. For a native server without the tray, use \`webmux-server-windows-<arch>.exe\`; \`webmux-windows-<arch>.exe\` is a client for a server in WSL, not the native server. Windows guide: ${abs("/windows/")} (English: ${abs("/en/windows/")}).

Open http://localhost:7681 on the host. First-time setup offers an access password, a Passkey, or local-only use. Local-only mode keeps remote exposure disabled. Remote or proxied first-time setup requires the one-time claim code. After setup, click “New session”. Downloads and checksums: ${abs("/download/")}.

## Safety boundary

- WebMux exposes a shell to the network as the current user; it listens on 127.0.0.1:7681 only by default.
- For direct access from other devices use a trusted VPN (Tailscale / WireGuard) and restrict the listening interface with a firewall. Do not publish the ordinary HTTP port.
- Official Relay is off by default and requires a static WebMux Token of at least 43 characters; a browser password or Passkey alone is not enough. Pair the host with GitHub, explicitly enable public access, then select the online host in the console with the same account. Relay terminates TLS and can access forwarded credentials and terminal content. Console: ${RELAY_CONSOLE_URL}. Pairing guide (Chinese): ${abs("/docs/deployment/remote-access/#官方-relay")}
- Cloudflare Tunnel and Tailscale Funnel are separate public entry points; protect their login credentials.
- WebMux is not a process sandbox. With the default PTY sidecar backend on Linux, macOS and WSL 2, ordinary terminal processes can survive a WebMux service restart, not a host reboot or WSL shutdown. Native Windows terminal sessions do not survive a service restart. Supported hybrid agent conversations can reopen from saved history; that is not process survival.
- Security model: ${abs("/security/")}

## Links

- Home: ${abs("/")} (English: ${abs("/en/")})
- Features: ${abs("/features/")}
- Use cases (remote web development, agents from your phone, parallel worktrees…): ${abs("/use-cases/")}
- Comparison with tmux, ttyd, mosh, Zellij, sshx, Happy, Claude Code Remote Control, Codex cloud, VS Code Tunnels, code-server: ${abs("/compare/")}
- FAQ: ${abs("/faq/")}
- Supported agents: ${abs("/agents/")}
- Changelog: ${abs("/changelog/")}
- Source: ${REPO_URL}
- Full docs as one file: ${abs("/llms-full.txt")}

## Documentation (Chinese)
${docs.join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
