import { PageHero, CtaBand } from "@/components/site/section";
import { ComplianceCalendarFull } from "./calendar-full";
import { SITE } from "@/lib/site";
export const metadata={title:"Compliance planner — monthly filing reference",description:"Browse indicative GST, TDS, ITR, ROC and advance-tax dates by month. Confirm your applicable deadlines before relying on this planner.",alternates:{canonical:`${SITE.url}/resources/compliance-calendar`}};
export default function CalendarPage(){return <><PageHero eyebrow="THE BUSINESS DESK / COMPLIANCE PLANNER" title={<>A little planning.<br /><em>A lot less last-minute.</em></>} intro="A working reference for common filing dates. Browse by month and category to start the conversation about your business’s compliance schedule." scene="calendar"/><div className="calendar-workspace"><ComplianceCalendarFull/></div><CtaBand title="Build a calendar around your business." desc="Talk to us about the filings, records and dates relevant to your registrations and circumstances."/></>;}

