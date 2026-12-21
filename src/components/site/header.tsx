"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Phone, MessageCircle, X } from "lucide-react";
import { YaaraLogo } from "./logo";
import { CONTACT, NAV_LINKS } from "@/lib/site";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from "@/components/ui/sheet";
export function SiteHeader(){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 const active=(href:string)=>href==="/" ? pathname==="/" : pathname.startsWith(href);
 return <header className="design-header"><div className="design-wrap header-inner"><Link href="/" aria-label="Yaara Consultancy Services — home"><YaaraLogo height={44}/></Link><nav className="desktop-navigation" aria-label="Primary">{NAV_LINKS.filter(l=>l.href!=="/").map(l=><Link key={l.href} href={l.href} className="nav-underline" aria-current={active(l.href)?"page":undefined}>{l.label}</Link>)}</nav><Link href="/book" className="header-book">Let’s talk <ArrowUpRight size={16}/></Link><Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><button type="button" className="mobile-menu-trigger" aria-label="Open menu"><Menu size={23}/></button></SheetTrigger><SheetContent side="right" className="design-mobile-menu w-[90vw] max-w-sm bg-paper p-0" showCloseButton={false}><SheetTitle className="sr-only">Site navigation</SheetTitle><SheetDescription className="sr-only">Explore the practice and contact Yaara.</SheetDescription><div className="mobile-menu-top"><YaaraLogo height={42}/><SheetClose asChild><button aria-label="Close menu"><X size={22}/></button></SheetClose></div><span className="design-kicker px-7 mt-7">THE PRACTICE / YAARA</span><nav aria-label="Mobile">{NAV_LINKS.map((l,i)=><SheetClose asChild key={l.href}><Link href={l.href} aria-current={active(l.href)?"page":undefined}><span>{String(i+1).padStart(2,"0")}</span>{l.label}<ArrowUpRight size={19}/></Link></SheetClose>)}</nav><div className="mobile-menu-contact"><SheetClose asChild><Link className="design-button" href="/book">Book a free consultation <ArrowUpRight size={16}/></Link></SheetClose><a href={CONTACT.phoneHref}><Phone size={16}/>{CONTACT.phone}</a><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/>Say hello on WhatsApp</a></div></SheetContent></Sheet></div></header>;
}
