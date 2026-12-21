import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "./reveal";
import { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";
import { FinanceScene, type SceneKind } from "./finance-scene";
import { CONTACT } from "@/lib/site";

export function SectionHeading({ index, eyebrow, title, intro, align = "left", className = "" }: { index?: string; eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; className?: string }) {
  return <Reveal className={`editorial-heading-block ${align === "center" ? "text-center mx-auto" : ""} ${className}`}><span className="design-kicker">{index && `${index} / `}{eyebrow}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</Reveal>;
}
export function PageHero({ eyebrow, title, intro, children, aside, breadcrumbs, scene = "growth" }: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode; breadcrumbs?: BreadcrumbItem[]; scene?: SceneKind }) {
  return <section className="design-hero"><div className="design-wrap design-hero-grid"><div className="design-hero-copy">{breadcrumbs && <Breadcrumbs items={breadcrumbs} />}<span className="design-kicker"><i />{eyebrow || "YAARA CONSULTANCY SERVICES"}</span><h1>{title}</h1>{intro && <p className="design-intro">{intro}</p>}{children ? <div className="design-hero-actions">{children}</div> : <div className="design-hero-actions"><Link className="design-button" href="/book">Let’s talk business <ArrowUpRight size={18} /></Link></div>}</div><div className="design-hero-art">{aside || <FinanceScene kind={scene} />}</div></div><div className="design-wrap design-hero-foot"><span>ACCOUNTING / TAX / BUSINESS SETUP</span><span>HYDERABAD · INDIA</span></div></section>;
}
export function CtaBand({ title = "The next step starts with a conversation.", desc = "Tell us where your business is today. We’ll help you work out what comes next." }: { title?: string; desc?: string }) {
  return <section className="design-cta"><div className="design-wrap"><Reveal><span className="design-kicker">YOUR AMBITION. OUR PERSONAL ATTENTION.</span><h2>{title}</h2><p>{desc}</p></Reveal><div className="design-cta-actions"><Link href="/book" className="design-button">Book a free consultation <ArrowUpRight size={18} /></Link><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="design-link"><MessageCircle size={17} /> Say hello on WhatsApp</a></div><span className="cta-monogram" aria-hidden="true">Y</span></div></section>;
}

