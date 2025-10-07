import { useState } from "react";
import { clsx } from "clsx";

type CopyButtonProps = {
  text: string;
  size?: "sm" | "md";
  className?: string;
};

export function CopyButton({ text, size = "md", className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch {}
  }

  return (
    <button
      className={clsx(
        "button-focus inline-flex items-center rounded-md border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium hover:bg-black/10 transition",
        size === "sm" && "px-2 py-0.5 text-[11px]",
        className,
      )}
      onClick={handleCopy}
      title="Copy"
      aria-label="Copy"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
