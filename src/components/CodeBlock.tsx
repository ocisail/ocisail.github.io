import type { ReactNode } from "react";

// 轻量无依赖的终端与配置文件语法着色器，确保输出块兼具可读性与纯文本精确复制能力
export function HighlightedCode({ code }: { code: string }) {
  const lines = code.split("\n");

  return (
    <>
      {lines.map((line, lineIdx) => (
        <span key={lineIdx}>
          {renderLine(line)}
          {lineIdx < lines.length - 1 ? "\n" : ""}
        </span>
      ))}
    </>
  );
}

function renderLine(line: string): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) {
    return <span className="text-slate-400">{line}</span>;
  }

  // YAML / GitHub Actions 键值表单视图
  const kvMatch = line.match(/^([a-z_]+:)(\s+)(.*)$/);
  if (kvMatch) {
    return (
      <>
        <span className="text-sky-300">{kvMatch[1]}</span>
        <span>{kvMatch[2]}</span>
        <span className="text-emerald-300">{kvMatch[3]}</span>
      </>
    );
  }

  // Shell / CLI 词法高亮
  const tokenRegex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|--[a-z0-9-]+(?:=[a-z]+)?|-[RrnputfbFX]\b|-[a-zA-Z]{2,6}\b|\b(?:curl|sh|gh|api|secret|set|workflow|enable|run|watch|repo|fork|printf|ocisail|cargo|dispatch|sync|plan|install)\b|&&|\|\s*|\\$|=>)/g;

  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (
      token.startsWith("--") ||
      /^-[RrnputfbFX]$/.test(token) ||
      /^-[a-zA-Z]{2,6}$/.test(token)
    ) {
      parts.push(
        <span key={k++} className="text-sky-300">
          {token}
        </span>,
      );
    } else if (token.startsWith("'") || token.startsWith('"')) {
      parts.push(
        <span key={k++} className="text-amber-300">
          {token}
        </span>,
      );
    } else if (
      /^(curl|sh|gh|api|secret|set|workflow|enable|run|watch|repo|fork|printf|ocisail|cargo|dispatch|sync|plan|install)$/.test(
        token,
      )
    ) {
      parts.push(
        <span key={k++} className="font-semibold text-emerald-300">
          {token}
        </span>,
      );
    } else if (token === "=>" || token === "\\") {
      parts.push(
        <span key={k++} className="text-slate-400">
          {token}
        </span>,
      );
    } else {
      parts.push(
        <span key={k++} className="text-sky-400">
          {token}
        </span>,
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}
