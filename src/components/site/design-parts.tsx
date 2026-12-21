import Link from "next/link";
import { ArrowUpRight, Check, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { TiltSurface } from "./finance-scene";

export function EditorialSection({ index, title, intro, children, dark = false, id }: { index: string; title: React.ReactNode; intro?: string; children: React.ReactNode; dark?: boolean; id?: string }) {
  return <section id={id} className={`editorial-section ${dark ? "editorial-dark" : ""}`}><div className="design-wrap"><Reveal><div className="editorial-heading"><div><span className="design-kicker">{index}</span><h2>{title}</h2></div>{intro && <p>{intro}</p>}</div></Reveal>{children}</div></section>;
}
export function FeatureCard({ index, icon: Icon, title, text, href }: { index: string; icon: LucideIcon; title: string; text: string; href?: string }) {
  const content = <><div className="feature-top"><Icon size={28} strokeWidth={1.3} /><span>{index}</span></div><h3>{title}</h3><p>{text}</p>{href && <span className="feature-link">Explore <ArrowUpRight size={18} /></span>}</>;
  return <Reveal className="feature-reveal"><TiltSurface>{href ? <Link className="design-feature" href={href}>{content}</Link> : <div className="design-feature">{content}</div>}</TiltSurface></Reveal>;
}
export function CheckList({ items }: { items: string[] }) { return <ul className="design-checklist">{items.map((item) => <li key={item}><Check size={17} /><span>{item}</span></li>)}</ul>; }
export function QuestionList({ items }: { items: { q: string; a: string }[] }) { return <div className="design-questions">{items.map((item, i) => <details key={item.q}><summary><span className="question-index">{String(i + 1).padStart(2, "0")}</span>{item.q}<span className="question-plus" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div>; }
