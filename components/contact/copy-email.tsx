"use client";

import { useState } from "react";

const CONFIRMATION_MS = 2000;

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard access was refused. The address is on the page to select by hand.
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), CONFIRMATION_MS);
  }

  return (
    <button type="button" onClick={copy} className="link py-2 text-small">
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
