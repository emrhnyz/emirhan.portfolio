"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

type CodeBlockProps = {
  code: string;
  copyLabel: string;
  copiedLabel: string;
};

export function CodeBlock({ code, copyLabel, copiedLabel }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all text-xs font-bold uppercase tracking-wider"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            {copiedLabel}
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            {copyLabel}
          </>
        )}
      </button>
      <motion.pre
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-6 md:p-8 rounded-2xl bg-zinc-950 border border-white/5 font-mono text-sm text-emerald-300/90 overflow-x-auto leading-relaxed"
      >
        <code>{code}</code>
      </motion.pre>
    </div>
  );
}
