import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  MapPin,
  MessageCircle,
  Phone,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { FinanceScene, TiltSurface } from "@/components/site/finance-scene";
import { Reveal } from "@/components/site/reveal";
import { ServiceDesk } from "@/components/site/service-desk";
import { CONTACT, SITE } from "@/lib/site";
import "./home.css";

const practices = [
  {
    n: "01",
    icon: BookOpen,
    title: "Books that make sense.",
    text: "Bookkeeping, bank reconciliation and financial statements. A clearer picture of where your business stands.",
    href: "bookkeeping-accounting",
    tags: "ACCOUNTING / REPORTING",
  },
  {
    n: "02",
    icon: Receipt,
    title: "Tax, taken care of.",
    text: "GST registration and returns, income tax and TDS filings. Practical support from preparation to acknowledgement.",
    href: "gst-registration-filing",
    tags: "GST / INCOME TAX / TDS",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "A proper beginning.",
    text: "Company, LLP and partnership registration. The registrations and licences to put your business on its feet.",
    href: "business-registration",
    tags: "INCORPORATION / REGISTRATIONS",
  },
];

export default function Home() {
  return (
    <div className="yaara-home">
      <section className="home-hero">
        <div className="home-wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="small-rule" /> YOUR BUSINESS. OUR PERSONAL
              ATTENTION.
            </p>
            <h1>
              Good business
              <br />
              starts with
              <br />
              <em>clear numbers.</em>
            </h1>
            <p className="hero-description">
              From your first registration to your next chapter.
              <br className="hidden sm:block" /> Accounting, tax and compliance,
              with a partner
              <br className="hidden sm:block" /> who knows your business by
              name.
            </p>
            <div className="hero-actions">
              <Link href="/book" className="home-button">
                Let’s talk business <ArrowUpRight size={18} />
              </Link>
              <a href="#services" className="home-text-link">
                Explore our services <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-note">
              <span className="status-dot" /> Free initial consultation{" "}
              <span className="note-divider">/</span> Based in Hyderabad
            </div>
          </div>
          <FinanceScene kind="growth" />
        </div>
        <div className="hero-bottom home-wrap">
          <span>YOUR AMBITION. A SOUND FOUNDATION.</span>
          <a href="#services">
            A closer look <ArrowDown size={14} />
          </a>
        </div>
      </section>
      <div className="practice-strip" aria-label="Our practice areas">
        <div className="home-wrap">
          {[
            "Business setup",
            "Accounting",
            "Tax & GST",
            "Payroll compliance",
          ].map((s) => (
            <span key={s}>
              <span className="strip-star" aria-hidden="true">
                ✳
              </span>
              {s}
            </span>
          ))}
        </div>
      </div>
      <section id="services" className="home-section home-wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / WHAT WE DO</p>
              <h2>
                Behind every ambition,
                <br />a few things need to <em>add up.</em>
              </h2>
            </div>
            <p>
              You focus on the business you’re building.{" "}
              <br />
              We help bring order to the numbers,{" "}
              <br />
              paperwork and next steps behind it.
            </p>
          </div>
        </Reveal>
        <div className="practice-grid">
          {practices.map(({ n, icon: Icon, title, text, href, tags }, i) => (
            <Reveal key={n} delay={i * 0.08}>
              <TiltSurface><Link href={`/services/${href}`} className="practice-card">
                <div className="practice-card-top">
                  <Icon size={30} strokeWidth={1.2} />
                  <span>{n}</span>
                </div>
                <p className="practice-tags">{tags}</p>
                <h3>{title}</h3>
                <p className="practice-description">{text}</p>
                <span className="practice-link">
                  Find out more <ArrowUpRight size={19} />
                </span>
              </Link></TiltSurface>
            </Reveal>
          ))}
        </div>
        <div className="services-foot">
          <span>
            Also here for EPFO, ESIC, professional tax, licences and more.
          </span>
          <Link href="/services" className="home-text-link">
            View all services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="desk-section">
        <div className="home-wrap">
          <Reveal>
            <p className="eyebrow">02 / FIND YOUR STARTING POINT</p>
            <h2>
              Where are you
              <br />
              <em>in your business journey?</em>
            </h2>
          </Reveal>
          <ServiceDesk />
        </div>
      </section>
      <section className="home-section home-wrap partner-section">
        <Reveal className="partner-card">
          <div className="partner-card-top">
            <Image
              src="/brand/logo-original.png"
              alt="Yaara Consultancy Services shield"
              width={74}
              height={74}
            />
            <span>
              YOUR PARTNER
              <br />
              IN THE DETAILS.
            </span>
          </div>
          <div className="partner-card-name">
            <p>
              ANAKALI
              <br />
              PAVAN KALYAN
            </p>
            <span>Managing Partner</span>
            <div className="partner-rule" />
            <p className="partner-specialty">
              Startup Advisor &<br />
              Business Setup Specialist
            </p>
          </div>
          <a href={CONTACT.phoneHref}>
            <Phone size={16} /> {CONTACT.phone} <ArrowUpRight size={16} />
          </a>
        </Reveal>
        <Reveal className="partner-copy">
          <p className="eyebrow">03 / THE PERSON BEHIND THE NUMBERS</p>
          <h2>
            Business is personal.
            <br />
            <em>So is our approach.</em>
          </h2>
          <p>
            A new venture. A growing team. A desk full of invoices. Wherever you
            are today, a conversation is a good place to start.
          </p>
          <p>
            At Yaara, you can speak directly with {SITE.founder} about your
            business setup, accounts and compliance needs. We’ll help you
            understand the work involved and agree on a clear way forward.
          </p>
          <Link href="/about" className="home-text-link">
            Get to know Yaara <ArrowUpRight size={17} />
          </Link>
          <div className="partner-location">
            <MapPin size={17} />
            <span>{CONTACT.businessCardAddress}</span>
          </div>
        </Reveal>
      </section>
      <section className="process-section">
        <div className="home-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / SIMPLE FROM THE START</p>
              <h2>
                Less back-and-forth.
                <br />
                <em>More moving forward.</em>
              </h2>
            </div>
            <Link href="/book" className="home-text-link">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="process-grid">
            {[
              {
                title: "Let’s understand.",
                text: "Tell us about your business, what you need and what’s pending.",
              },
              {
                title: "Make a clear plan.",
                text: "We agree on the scope, documents and fees before the work begins.",
              },
              {
                title: "Bring it together.",
                text: "We prepare the work and review the details with you before submission.",
              },
              {
                title: "Know what’s next.",
                text: "Get your records, acknowledgements and a clear view of the next steps.",
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <span className="process-number">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="home-section home-wrap faq-section">
        <div>
          <p className="eyebrow">A FEW THINGS YOU MAY BE WONDERING</p>
          <h2>
            Let’s clear
            <br />
            <em>things up.</em>
          </h2>
          <Link href="/resources/faqs" className="home-text-link">
            More questions, answered <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="home-faqs">
          {[
            {
              q: "I’m starting a business. Where do I begin?",
              a: "Start with a conversation about your business activity, ownership and plans. We can then discuss the business structure, registrations and accounting support relevant to your situation.",
            },
            {
              q: "Can you help with both accounts and filings?",
              a: "Yes. Our services include bookkeeping, reconciliation, GST, income tax, TDS and payroll compliance. We’ll agree on the services you need and the scope of work before starting.",
            },
            {
              q: "What should I bring to the first conversation?",
              a: "A short description of your business and what you need help with is enough to begin. If you already have registrations or pending filings, let us know. We’ll provide a document checklist after understanding your requirements.",
            },
            {
              q: "How much will it cost?",
              a: "Fees depend on your business, the volume of work and the services required. Your initial consultation is free; we’ll discuss the scope and share a quote before beginning any paid work.",
            },
          ].map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing-section">
        <div className="home-wrap closing-inner">
          <div>
            <p className="eyebrow">GOOD THINGS START WITH A CONVERSATION.</p>
            <h2>
              Your next chapter.
              <br />
              <em>Let’s get it right.</em>
            </h2>
          </div>
          <div className="closing-actions">
            <Link href="/book" className="home-button">
              Book a free consultation <ArrowUpRight size={19} />
            </Link>
            <a
              href={CONTACT.whatsappHref}
              className="home-text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Or say hello on WhatsApp{" "}
              <ArrowUpRight size={15} />
            </a>
            <span>No obligation. Just a useful conversation.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
