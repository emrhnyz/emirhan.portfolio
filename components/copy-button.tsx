"use client";

import { useState } from "react";

type CopyButtonProps = {
  text: string;
  label: string;
  doneLabel: string;
  className?: string;
};

export function CopyButton({ text, label, doneLabel, className = "" }: CopyButtonProps) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      // clipboard blocked: the text itself stays selectable on the page
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </button>
  );
}
