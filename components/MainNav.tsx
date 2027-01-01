"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; hint: string };

export default function MainNav({ live, showLenders }: { live: boolean; showLenders: boolean }) {
  const [open, setOpen] = useState<string | null>(null); // desktop dropdown
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();

  const groups: { id: string; label: string; items: Item[] }[] = [
    {
      id: "borrowers", label: "Borrowers",
      items: [
        { href: "/how-it-works", label: "How it works", hint: "Steps to apply for a loan" },
        { href: "/tools/loan-cost", label: "Loan EMI calculator", hint: "EMI, APR and total cost" },
        { href: "/tools/credit-score", label: "Credit score guide", hint: "How to check it for free" },
        { href: "/glossary", label: "Loan glossary", hint: "Meaning of EMI, APR, FOIR and more" },
        { href: "/stay-safe", label: "Loan fraud alert", hint: "How to identify fake loan offers" },
        ...(showLenders ? [{ href: "/lenders", label: "Our lenders", hint: "Who actually lends" }] : []),
      ],
    },
    {
      id: "partners", label: "Partners",
      items: [
        { href: "/partners", label: "DSA partners", hint: "For DSAs and loan agents" },
        { href: "/lend", label: "Lending partners", hint: "For banks and NBFCs" },
      ],
    },
  ];

  const close = () => { setOpen(null); setMobile(false); };
  useEffect(() => { close(); }, [path]);
  useEffect(() => {
    const out = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const btn = ref.current?.querySelector<HTMLButtonElement>("button[aria-expanded=true]");
      close();
      btn?.focus();
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", esc); };
  }, []);

  const cur = (href: string) => (path === href || (href === "/blog" && path.startsWith("/blog/")) ? "page" as const : undefined);

  return (
    <nav className="mnav" ref={ref} aria-label="Main">
      <div className={`mnav-panel${mobile ? " show" : ""}`} id="mnav-panel">
        {groups.map((g) => (
          <div className="mnav-group" key={g.id}>
            <button
              type="button" className="mnav-top" aria-expanded={open === g.id} aria-controls={`mnav-${g.id}`}
              onClick={() => setOpen(open === g.id ? null : g.id)}
            >
              {g.label}<span className="mnav-caret" aria-hidden="true" />
            </button>
            <p className="mnav-head">{g.label}</p>
            <div className={`mnav-drop${open === g.id ? " show" : ""}`} id={`mnav-${g.id}`}>
              {g.items.map((i) => (
                <Link key={i.href} href={i.href} onClick={close} aria-current={cur(i.href)}>
                  <b>{i.label}</b><span>{i.hint}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <Link className="mnav-link" href="/blog" onClick={close} aria-current={cur("/blog")}>Blog</Link>
        <Link className="mnav-link" href="/login" onClick={close} aria-current={cur("/login")}>Sign in</Link>
      </div>
      <Link href={live ? "/apply" : "/waitlist"} className="btn small navcta" onClick={close}>{live ? "Get a loan" : "Join waitlist"}</Link>
      <button type="button" className="mnav-burger" aria-expanded={mobile} aria-controls="mnav-panel" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => setMobile(!mobile)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}
