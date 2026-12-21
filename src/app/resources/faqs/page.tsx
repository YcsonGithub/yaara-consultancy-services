import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand } from "@/components/site/section";
import { FaqSearch } from "@/components/site/faq-search";
import { FAQS, SITE, CONTACT } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { faqPageSchema } from "@/lib/schema";
export const metadata={title:"Frequently asked questions",description:"Find answers about getting started, documents, fees and working with Yaara Consultancy Services.",alternates:{canonical:`${SITE.url}/resources/faqs`}};
export default function FaqsPage(){return <><JsonLd data={faqPageSchema()}/><PageHero eyebrow="THE BUSINESS DESK / QUESTIONS" title={<>Good questions.<br /><em>Straightforward answers.</em></>} intro="A place to clear up the details before we begin. Search the questions below or speak to us about your own situation." scene="people"/><section className="editorial-section"><div className="design-wrap faq-layout"><aside className="faq-aside"><span className="design-kicker">A LITTLE MORE PERSONAL?</span><h2>Your question<br />might be different.</h2><p>Every business has its own context. If these answers don’t cover yours, we’re happy to talk it through.</p><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="design-link">Ask us on WhatsApp <ArrowUpRight size={16}/></a><br/><Link href="/book" className="design-link">Arrange a conversation <ArrowUpRight size={16}/></Link></aside><FaqSearch items={FAQS}/></div></section><CtaBand/></>;}

