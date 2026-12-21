import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/section";
import { EditorialSection, FeatureCard } from "@/components/site/design-parts";
import { SERVICES } from "@/lib/services";
export const metadata={title:"Page not found",robots:{index:false,follow:true}};
export default function NotFound(){return <><PageHero eyebrow="404 / A SMALL DETOUR" title={<>This page isn’t<br /><em>on the books.</em></>} intro="The address may have changed, or the page may no longer exist. Let’s get you back to something useful." scene="books"><Link href="/" className="design-button">Back to home <ArrowUpRight size={17}/></Link><Link href="/services" className="design-link">Browse our services</Link></PageHero><EditorialSection index="A FEW USEFUL DIRECTIONS" title="Start here instead."><div className="feature-grid">{SERVICES.slice(0,3).map((s,i)=><FeatureCard key={s.slug} index={String(i+1).padStart(2,"0")} icon={s.icon} title={s.title} text={s.summary} href={`/services/${s.slug}`}/>)}</div></EditorialSection></>;}

