"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { withBasePath } from "@/lib/utils";

interface ShareButtonsProps {
  title: string;
  path: string;
}

export function ShareButtons({ title, path }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getFullUrl = () => {
    const resolvedPath = withBasePath(path);
    if (typeof window !== "undefined") {
      return `${window.location.origin}${resolvedPath}`;
    }
    return resolvedPath;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getFullUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleWhatsAppShare = () => {
    const url = getFullUrl();
    const text = `${title}\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const handleXShare = () => {
    const url = getFullUrl();
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
        <Share2 className="h-3.5 w-3.5" />
        Bagikan:
      </span>
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={handleXShare}
        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
      >
        X / Twitter
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Tersalin" : "Salin Tautan"}
      </button>
    </div>
  );
}
