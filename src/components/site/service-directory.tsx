"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
export type DirectoryService = { slug: string; title: string; category: string; summary: string; comingSoon?: boolean };
export function ServiceDirectory({ services, categories }: { services: DirectoryService[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All services");
  const filtered = services.filter(s => (category === "All services" || s.category === category) && `${s.title} ${s.summary} ${s.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <><div className="directory-toolbar"><label className="design-search"><Search size={18} /><span className="sr-only">Search services</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try GST, bookkeeping or registration" /></label><p className="design-note" role="status">{filtered.length} of {services.length} services</p></div><div className="directory-layout"><nav className="directory-filters" aria-label="Filter services by practice">{["All services", ...categories].map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}<span>{c === "All services" ? services.length : services.filter(s => s.category === c).length}</span></button>)}</nav><div className="directory-results">{filtered.map((s, i) => <Link key={s.slug} className="service-row" href={`/services/${s.slug}`}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{s.title}</h3><p>{s.summary}</p><small>{s.category}{s.comingSoon ? " / COMING SOON" : ""}</small></div><ArrowUpRight size={19} /></Link>)}{filtered.length === 0 && <div className="empty-state"><h3>No services match that search.</h3><p>Try another term or browse the complete directory.</p><button onClick={() => { setQuery(""); setCategory("All services"); }}>Reset filters</button></div>}</div></div></>;
}
