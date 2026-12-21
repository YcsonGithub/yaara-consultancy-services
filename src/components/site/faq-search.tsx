"use client";
import { useState } from "react";
import { Search } from "lucide-react";
export function FaqSearch({ items }: { items: { q: string; a: string }[] }) {
  const [query, setQuery] = useState("");
  const filtered = items.filter(f => `${f.q} ${f.a}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <div><label className="design-search"><Search size={18} /><span className="sr-only">Search questions</span><input type="search" placeholder="What would you like to know?" value={query} onChange={e => setQuery(e.target.value)} /></label><p className="design-note mt-5" role="status">{filtered.length} answers</p><div className="design-questions">{filtered.map((f,i) => <details key={f.q}><summary><span className="question-index">{String(i+1).padStart(2,"0")}</span>{f.q}<span className="question-plus" aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</div>{!filtered.length && <div className="empty-state"><p>No matching questions. Try “documents”, “fees” or “consultation”.</p><button onClick={() => setQuery("")}>Show all answers</button></div>}</div>;
}
