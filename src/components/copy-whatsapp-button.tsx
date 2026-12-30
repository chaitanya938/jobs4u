"use client";

import { useState } from "react";

/** Copies a ready-to-post WhatsApp channel message to the clipboard. */
export function CopyWhatsAppButton({ message, label = "Copy WhatsApp" }: { message: string; label?: string }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(message);
        } catch {
            const area = document.createElement("textarea");
            area.value = message;
            document.body.appendChild(area);
            area.select();
            document.execCommand("copy");
            area.remove();
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="rounded border border-green-600 px-3 py-1 text-xs font-semibold text-green-700 transition hover:bg-green-50"
        >
            {copied ? "Copied ✓" : label}
        </button>
    );
}
