"use client";
import Link from "next/link";
import { useState } from "react";
import type { Group, Term } from "@/lib/glossary";

const label = (t: Term) => t.abbr ?? t.name;
const anchor = (t: Term) => label(t).toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Glossary({ terms }: { terms: Term[] }) {
  const [text, setText] = useState("");
  const [group, setGroup] = useState<Group | "All">("All");
  const groups = ["All", ...new Set(terms.map((t) => t.group))] as (Group | "All")[];
  const s = text.trim().toLowerCase();
  const list = terms
    .filter((t) => (group === "All" || t.group === group) && (!s || `${t.abbr ?? ""} ${t.name} ${t.text}`.toLowerCase().includes(s)))
    .sort((a, b) => {
      // Exact and starting matches first, then A to Z.
      const score = (t: Term) => (s && (label(t).toLowerCase().startsWith(s) || t.name.toLowerCase().startsWith(s)) ? 0 : 1);
      return score(a) - score(b) || label(a).localeCompare(label(b), "en", { sensitivity: "base" });
    });
  return (
    <>
      <div className="gl-tools">
        <label className="sr-only" htmlFor="gl-search">Search a loan term</label>
        <input id="gl-search" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search a term, for example FOIR" autoComplete="off" />
        <div className="tenures" role="group" aria-label="Filter by topic">
          {groups.map((g) => <button key={g} type="button" className={g === group ? "on" : ""} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
      </div>
      <p className="muted" role="status">{list.length} {list.length === 1 ? "term" : "terms"}</p>
      <dl className="gl-list">
        {list.map((t) => (
          <div className="card" id={anchor(t)} key={label(t) + t.name}>
            <dt>{t.abbr ?? t.name}{t.abbr && <span>{t.name}</span>}</dt>
            <dd>{t.text}{t.link && <> <Link href={t.link.href}>{t.link.label}</Link></>}</dd>
          </div>
        ))}
      </dl>
      {list.length === 0 && <p>No term found. Write to us at <a href="mailto:hello@kibomoney.in">hello@kibomoney.in</a> and we will add it.</p>}
    </>
  );
}
