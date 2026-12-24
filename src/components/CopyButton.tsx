import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  targetId: string;
  label: string;
  copiedText: string;
  failedText: string;
  ariaLabel: string;
}

// 跨按钮追踪最近一次无障碍播报文本，重复复制时追加不换行空格确保读屏器可靠复播
let lastLiveAnnouncement = "";

function fallbackExecCopy(text: string): boolean {
  const prev = document.activeElement as HTMLElement | null;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(area);
  area.select();
  try {
    return document.execCommand("copy");
  } finally {
    area.remove();
    prev?.focus?.({ preventScroll: true });
  }
}

// 支持原生 Invoker Commands (command="--copy") 与渐进点击回退的复制按钮组件
export function CopyButton({
  targetId,
  label,
  copiedText,
  failedText,
  ariaLabel,
}: CopyButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMsg, setLiveMsg] = useState("");

  const triggerCopy = async () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const raw =
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
        ? target.value
        : target.innerText.trim();
    if (!raw) return;

    let ok = false;
    try {
      await navigator.clipboard.writeText(raw);
      ok = true;
    } catch {
      ok = fallbackExecCopy(raw);
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    let msg = ok ? copiedText : failedText;
    if (msg === lastLiveAnnouncement) {
      msg += "\u00A0";
    }
    lastLiveAnnouncement = msg;

    setLiveMsg("");
    setState(ok ? "copied" : "failed");
    requestAnimationFrame(() => {
      setLiveMsg(msg);
    });

    timerRef.current = window.setTimeout(() => {
      setState("idle");
      setLiveMsg("");
    }, 2000);
  };

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    if ("CommandEvent" in window) {
      const onCommand = (e: Event) => {
        const ce = e as Event & { command?: string; source?: Element | null };
        if (ce.command === "--copy" && ce.source === btn) {
          void triggerCopy();
        }
      };
      document.addEventListener("command", onCommand, true);
      return () => {
        document.removeEventListener("command", onCommand, true);
      };
    }
    return undefined;
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const invokerAttrs = {
    command: "--copy",
    commandfor: targetId,
  } as Record<string, string>;

  return (
    <span className="relative inline-flex shrink-0 items-center gap-2">
      <span
        role="status"
        data-visible={state !== "idle"}
        className="copy-status-bubble rounded-md border border-slate-600/80 bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-100"
      >
        {liveMsg}
      </span>
      <button
        ref={btnRef}
        type="button"
        aria-label={ariaLabel}
        {...invokerAttrs}
        onClick={() => {
          if (!("CommandEvent" in window)) {
            void triggerCopy();
          }
        }}
        className="inline-flex min-h-[30px] min-w-[30px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-700/90 bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:bg-slate-700/90 hover:text-white"
      >
        {state === "copied" ? (
          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
        )}
        <span>{state === "copied" ? copiedText : label}</span>
      </button>
    </span>
  );
}
