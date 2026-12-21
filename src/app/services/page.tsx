import { PageHero, CtaBand } from "@/components/site/section";
import { EditorialSection, FeatureCard } from "@/components/site/design-parts";
import { ServiceDirectory } from "@/components/site/service-directory";
import { SERVICES, CATEGORY_ORDER, SERVICE_COUNT } from "@/lib/services";
import { BookOpen, Building2, Receipt } from "lucide-react";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { serviceListSchema, breadcrumbSchema } from "@/lib/schema";
export const metadata = { title: "Accounting, tax & business services", description: "Explore Yaara’s accounting, GST, income tax, business registration and payroll services.", alternates: { canonical: `${SITE.url}/services` } };
export default function ServicesPage() {
 return <><JsonLd data={serviceListSchema()} /><JsonLd data={breadcrumbSchema([{name:"Home",path:"/"},{name:"Services",path:"/services"}])} /><PageHero eyebrow="01 / OUR PRACTICE" title={<>Good foundations.<br /><em>Clearer possibilities.</em></>} intro="The registrations that get you started. The books that keep you informed. The filings that keep things moving. Find the support your business needs." scene="books" /><EditorialSection index="A PARTNER FOR EVERY STAGE" title="Where would you like to begin?" intro="One point of contact across your business setup, everyday accounting and ongoing compliance."><div className="feature-grid"><FeatureCard index="01" icon={Building2} title="Start a business" text="Explore business structures, registrations and licences for your next venture." href="/services/business-registration" /><FeatureCard index="02" icon={BookOpen} title="Organise your accounts" text="Bring your books, reconciliation and reporting into a clear routine." href="/services/bookkeeping-accounting" /><FeatureCard index="03" icon={Receipt} title="Manage your filings" text="Find support for GST, income tax, TDS and employee compliance." href="/services/gst-registration-filing" /></div></EditorialSection><EditorialSection id="directory" index={`THE SERVICE DIRECTORY / ${SERVICE_COUNT} SERVICES`} title={<>A little less searching.<br /><em>A clearer next step.</em></>}><ServiceDirectory services={SERVICES.map(({slug,title,category,summary,comingSoon}) => ({slug,title,category,summary,comingSoon}))} categories={[...CATEGORY_ORDER]} /></EditorialSection><CtaBand /></>;
}
