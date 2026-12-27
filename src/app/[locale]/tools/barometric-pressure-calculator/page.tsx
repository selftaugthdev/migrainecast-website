import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL, buildAlternates } from "@/lib/seo";
import PressureCalculator from "./PressureCalculator";
const path = "/tools/barometric-pressure-calculator";
const title = "Free Barometric Pressure Calculator & Change Graph";
const description = "Convert hPa, mbar and inHg, calculate pressure changes and hourly rates, and plot your own barometric readings. Free, no signup or weather API.";
export const metadata: Metadata = {
  title,
  description,
  alternates: buildAlternates(path, "en"),
  openGraph: {title,description,url:BASE_URL+path,type:"website",locale:"en_US"},
};
export default function BarometricPressurePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    description,
    url: BASE_URL+path,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web browser",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: {"@type":"Offer",price:"0",priceCurrency:"USD"},
    publisher: {"@type":"Organization",name:"MigraineCast",url:BASE_URL},
  };
  return <article className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-text-muted"><Link className="hover:underline" href="/tools">Free tools</Link> / Barometric pressure calculator</nav>
    <header className="mb-8 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Free weather utility</p>
      <h1 className="font-display text-4xl leading-tight text-text sm:text-5xl">Barometric pressure calculator</h1>
      <p className="mt-4 text-lg text-text-muted leading-relaxed">Is air pressure rising or falling? Convert readings between hPa, mbar and inHg, graph the changes and calculate their rate. Enter your own weather readings or explore the worked example.</p>
    </header>
    <PressureCalculator/>
    <section className="mt-12 max-w-3xl space-y-4 text-text-muted" aria-labelledby="how-pressure">
      <h2 id="how-pressure" className="font-display text-2xl text-text">How to calculate barometric pressure change</h2>
      <p>Subtract the first pressure from the last pressure, after converting them into the same unit. A negative result means pressure fell; a positive result means it rose. If you have timestamps, divide the change by the actual elapsed hours for the average net rate. It does not show the fastest change between observations.</p>
      <p>For a 24-hour change, use a measured reading exactly 24 hours before the latest one. This tool does not extrapolate shorter intervals to a full day, interpolate missing readings, or forecast future conditions.</p>
      <p>Keep the same weather source and measurement type, such as sea-level pressure or station pressure, and use comparable locations and altitudes. Do not mix the two types. Enter all timestamps in UTC to avoid ambiguity across time zones or daylight-saving changes.</p>
      <h2 className="font-display text-2xl text-text">Pressure unit conversion</h2>
      <p>One hectopascal equals one millibar; one conventional inch of mercury equals 33.86389 hPa. Multiply inHg by 33.86389 to get hPa, or divide hPa by 33.86389 to get inHg. Source: <a className="underline" href="https://www.nist.gov/pml/owm/metric-si/unit-conversion/pressure-and-gas-flow-unit-conversions" rel="noreferrer noopener">NIST pressure unit conversions</a>.</p>
      <h2 className="font-display text-2xl text-text">What does pressure change mean for migraine?</h2>
      <p>Pressure is one observation about the weather. This calculator does not identify a trigger, estimate personal migraine risk, diagnose migraine or recommend treatment. No universal pressure-change cutoff is used. Compare observations over time rather than treating a reading as an individual prediction.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/tools/pressure-journal" className="glass-card rounded-xl p-4 hover:border-accent"><strong className="text-text">Pressure &amp; migraine journal</strong><p className="mt-2 text-sm">Compare readings on migraine and symptom-free days, without assuming cause.</p></Link>
        <Link href="/research/air-pressure-2025" className="glass-card rounded-xl p-4 hover:border-accent"><strong className="text-text">Air-pressure swings in 2025</strong><p className="mt-2 text-sm">Explore descriptive weather data across 16 cities and the research method.</p></Link>
      </div>
    </section>
  </article>;
}
