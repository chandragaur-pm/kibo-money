"use client";
import { useState } from "react";

export default function InviteLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const wa = "https://wa.me/?text=" + encodeURIComponent(`Join me on Kibo Partners: one form, many lenders. ${url}`);
  return (
    <div className="invitebox">
      <code>{url}</code>
      <button type="button" className="btn small" onClick={async () => { await navigator.clipboard.writeText(url); setCopied(true); }}>
        {copied ? "Copied" : "Copy link"}
      </button>
      <a className="btn small ghost" href={wa} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
    </div>
  );
}
