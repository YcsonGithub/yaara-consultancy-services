"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Flag, BookOpen, Users } from "lucide-react";

const journeys = [
  {
    label: "Starting something new",
    icon: Flag,
    title: "Give your idea a solid foundation.",
    description:
      "Work through the setup, registrations and first accounting decisions with someone who understands the details.",
    links: [
      {
        title: "Company, LLP & partnership setup",
        slug: "business-registration",
      },
      { title: "Udyam (MSME) registration", slug: "udyam-msme-registration" },
      { title: "GST registration & filings", slug: "gst-registration-filing" },
    ],
    note: "FROM AN IDEA TO OPEN FOR BUSINESS",
    number: "01",
  },
  {
    label: "Getting my books in order",
    icon: BookOpen,
    title: "Get a clearer view of your business.",
    description:
      "Bring your transactions, bank records and reporting together, so your next decision starts with organised information.",
    links: [
      { title: "Bookkeeping & accounting", slug: "bookkeeping-accounting" },
      { title: "Bank reconciliation", slug: "bank-reconciliation" },
      {
        title: "Financial statement preparation",
        slug: "financial-statement-preparation",
      },
    ],
    note: "FROM LOOSE ENDS TO A CLEARER PICTURE",
    number: "02",
  },
  {
    label: "Growing my team & business",
    icon: Users,
    title: "Build the support for your next stage.",
    description:
      "Keep the everyday details in step with your growth, from payroll and employee registrations to business reporting.",
    links: [
      { title: "Payroll services", slug: "payroll-services" },
      { title: "EPFO registration & support", slug: "epfo-registration" },
      { title: "ESIC registration", slug: "esic-registration" },
    ],
    note: "FROM A BUSY BUSINESS TO AN ORGANISED ONE",
    number: "03",
  },
];

export function ServiceDesk() {
  const [selected, setSelected] = useState(0);
  const journey = journeys[selected];
  return (
    <div className="service-desk">
      <div
        className="desk-options"
        role="tablist"
        aria-label="Your business stage"
        aria-orientation="vertical"
      >
        {journeys.map(({ label, icon: Icon }, i) => (
          <button
            type="button"
            key={label}
            role="tab"
            aria-selected={selected === i}
            aria-controls="journey-panel"
            id={`journey-tab-${i}`}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowDown" || e.key === "ArrowRight")
                next = (i + 1) % journeys.length;
              else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
                next = (i + journeys.length - 1) % journeys.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = journeys.length - 1;
              else return;
              e.preventDefault();
              setSelected(next);
              document.getElementById(`journey-tab-${next}`)?.focus();
            }}
          >
            <Icon size={21} strokeWidth={1.5} />
            <span>{label}</span>
            <ArrowUpRight size={18} />
          </button>
        ))}
        <p>
          Not sure where you fit?
          <br />
          <Link href="/book">
            Let’s work it out together <ArrowUpRight size={13} />
          </Link>
        </p>
      </div>
      <div
        className="desk-panel"
        role="tabpanel"
        id="journey-panel"
        aria-labelledby={`journey-tab-${selected}`}
        tabIndex={0}
      >
        <div className="desk-panel-content" key={selected}>
          <span className="eyebrow">{journey.note}</span>
          <h3>{journey.title}</h3>
          <p>{journey.description}</p>
          <div className="desk-links">
            {journey.links.map((l) => (
              <Link key={l.slug} href={`/services/${l.slug}`}>
                <Check size={15} />
                <span>{l.title}</span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
        <span className="desk-watermark" aria-hidden="true">
          {journey.number}
        </span>
      </div>
    </div>
  );
}
