import type { Metadata } from "next";
import Image from "next/image";
import { buildAlternates, BASE_URL } from "@/lib/seo";

const APP_URL = "https://apps.apple.com/us/app/migrainecast/id6754256278";
const JOURNAL_URL = "https://www.migrainecast.app/tools/pressure-journal";

const cities = [
  ["Boston", "2.9", "5.3", "9.4", "14.6", "22.2%", "98.3%"],
  ["Minneapolis", "2.7", "5.1", "9.0", "14.2", "20.9%", "97.8%"],
  ["Chicago", "2.7", "4.9", "8.7", "13.8", "19.6%", "98.3%"],
  ["New York", "2.7", "4.9", "8.4", "13.5", "18.1%", "98.5%"],
  ["Denver", "3.4", "5.5", "8.4", "13.1", "18.7%", "98.6%"],
  ["London", "2.1", "3.9", "7.0", "11.6", "15.0%", "98.2%"],
  ["Vancouver", "2.2", "4.0", "7.0", "10.9", "12.6%", "97.8%"],
  ["Amsterdam", "1.9", "3.5", "6.3", "10.7", "11.7%", "97.6%"],
  ["Seattle", "2.1", "3.8", "6.6", "10.3", "10.7%", "98.5%"],
  ["Brussels (Uccle)", "1.9", "3.5", "6.0", "10.1", "10.5%", "97.3%"],
  ["Dallas", "2.6", "4.3", "6.4", "10.1", "10.2%", "98.5%"],
  ["Madrid", "2.8", "4.8", "6.5", "6.9", "3.5%", "96.3%"],
  ["San Francisco", "1.6", "2.6", "3.6", "5.5", "2.0%", "98.5%"],
  ["Phoenix", "2.4", "3.9", "4.8", "5.1", "1.2%", "98.6%"],
  ["Los Angeles", "1.6", "2.5", "3.0", "4.2", "0.3%", "98.2%"],
  ["Miami", "1.8", "2.6", "2.3", "3.6", "0.1%", "98.6%"],
] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = "Air-pressure swings varied fourfold across 16 selected cities in 2025";
  const description = "A reproducible descriptive analysis of 2025 GHCNh v1 mean sea-level pressure changes across 16 selected North American and European weather stations.";
  return {
    title,
    description,
    alternates: buildAlternates("/research/air-pressure-2025", locale),
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${BASE_URL}/research/air-pressure-2025`,
      images: [{ url: "/research/MigraineCast-2025-Pressure-Comparison.png", width: 1600, height: 900, alt: title }],
    },
  };
}

function Chart() {
  return (
    <figure className="glass-card rounded-2xl p-4 md:p-6" aria-labelledby="chart-caption">
      <Image src="/research/MigraineCast-2025-Pressure-Comparison.png" alt="Horizontal bar chart of P90 absolute 24-hour pressure change: Boston 14.6 hPa, Minneapolis 14.2, Chicago 13.8, New York 13.5, Denver 13.1, London 11.6, Vancouver 10.9, Amsterdam 10.7, Seattle 10.3, Brussels 10.1, Dallas 10.1, Madrid 6.9, San Francisco 5.5, Phoenix 5.1, Los Angeles 4.2, and Miami 3.6." width={1600} height={900} className="w-full h-auto rounded-xl" />
      <figcaption id="chart-caption" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-text-muted">
        <span>P90 absolute change at a nominal 24-hour lag, in hPa.</span>
        <span className="flex flex-wrap gap-x-4 gap-y-2"><a href="/research/MigraineCast-2025-Pressure-Comparison.png" download className="text-accent-soft hover:text-accent underline underline-offset-4">Download PNG</a><a href="/research/air-pressure-2025.svg" download className="text-accent-soft hover:text-accent underline underline-offset-4">Download accessible SVG</a><a href="/research/MigraineCast-Air-Pressure-Research-Bundle.zip" download className="text-accent-soft hover:text-accent underline underline-offset-4">Download reproduction ZIP</a></span>
      </figcaption>
    </figure>
  );
}

export default function AirPressureResearchPage() {
  const datasetSchema = { "@context": "https://schema.org", "@type": "Dataset", name: "2025 air-pressure swings across 16 selected cities", description: "GHCNh v1 mean sea-level pressure comparison for 16 selected weather stations in 2025 UTC.", url: `${BASE_URL}/research/air-pressure-2025`, temporalCoverage: "2025-01-01/2025-12-31", spatialCoverage: "North America and Europe", variableMeasured: "Absolute change in mean sea-level pressure (hPa)", distribution: [{ "@type": "DataDownload", encodingFormat: "image/svg+xml", contentUrl: `${BASE_URL}/research/air-pressure-2025.svg` }, { "@type": "DataDownload", encodingFormat: "application/zip", contentUrl: `${BASE_URL}/research/MigraineCast-Air-Pressure-Research-Bundle.zip` }], isBasedOn: "https://doi.org/10.25921/jp3d-3v19" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      <article className="min-h-screen pt-32 pb-24">
        <div className="max-w-[1120px] mx-auto px-6">
          <header className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent mb-5">MigraineCast research</p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.08] mb-6">Air-pressure swings varied fourfold across 16 selected cities in 2025</h1>
            <p className="text-xl text-text-muted leading-relaxed">A descriptive weather-data analysis of 2025 mean sea-level pressure at one station per selected North American and European city. It uses no patient data and makes no health or causation claim.</p>
          </header>

          <div className="grid md:grid-cols-3 gap-4 mb-14" aria-label="Key findings">
            {[ ["14.6 hPa", "Boston P90 at 24 hours"], ["3.6 hPa", "Miami P90 at 24 hours"], ["4.1×", "Boston versus Miami, selected stations only"] ].map(([value, label]) => (
              <div key={label} className="glass-card rounded-2xl p-6"><p className="font-display text-3xl text-accent-soft">{value}</p><p className="mt-2 text-sm text-text-muted">{label}</p></div>
            ))}
          </div>

          <Chart />

          <section className="mt-16" aria-labelledby="table-heading">
            <div className="mb-5"><h2 id="table-heading" className="font-display text-3xl mb-3">The comparison</h2><p className="text-text-muted max-w-3xl">P90 means 90% of valid rolling windows had an absolute change at or below the value. The shared 24-hour percentage is the share of common valid windows at or above 10 hPa.</p></div>
            <div className="overflow-x-auto glass-card rounded-2xl"><table className="w-full min-w-[780px] text-left text-sm"><caption className="sr-only">Pressure change percentiles and station coverage for 16 selected cities in 2025</caption><thead className="bg-accent/10 text-text"><tr><th scope="col" className="px-4 py-4 font-semibold">City</th><th scope="col" className="px-4 py-4 font-semibold">P90 3h<br /><span className="font-normal text-text-muted">hPa</span></th><th scope="col" className="px-4 py-4 font-semibold">P90 6h<br /><span className="font-normal text-text-muted">hPa</span></th><th scope="col" className="px-4 py-4 font-semibold">P90 12h<br /><span className="font-normal text-text-muted">hPa</span></th><th scope="col" className="px-4 py-4 font-semibold">P90 24h<br /><span className="font-normal text-text-muted">hPa</span></th><th scope="col" className="px-4 py-4 font-semibold">24h ≥10 hPa</th><th scope="col" className="px-4 py-4 font-semibold">Hourly coverage</th></tr></thead><tbody className="divide-y divide-white/10">{cities.map(([city, h3, h6, h12, h24, over10, coverage]) => <tr key={city} className="hover:bg-accent/5"><th scope="row" className="px-4 py-3 font-medium text-text">{city}</th><td className="px-4 py-3 text-text-muted">{h3}</td><td className="px-4 py-3 text-text-muted">{h6}</td><td className="px-4 py-3 text-text-muted">{h12}</td><td className="px-4 py-3 text-text-muted">{h24}</td><td className="px-4 py-3 text-text-muted">{over10}</td><td className="px-4 py-3 text-text-muted">{coverage}</td></tr>)}</tbody></table></div>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 mt-16">
            <section aria-labelledby="method-heading" className="glass-card rounded-2xl p-7"><h2 id="method-heading" className="font-display text-2xl mb-5">Method</h2><div className="prose prose-invert prose-sm max-w-none text-text-muted"><p>We compared 1 January–31 December 2025 UTC GHCNh v1 mean sea-level pressure, using one station per city and requiring at least 90% accepted hourly coverage. We retained documented good legacy QC codes from sources 220/223 and 343 (code 1, or 1 and 5 respectively), excluded missing values, other flags, and readings outside 850–1100 hPa.</p><p>Endpoints were matched to the nearest hour within 15 minutes, retaining the nearest value without interpolation. Elapsed time can therefore differ by up to 30 minutes. Absolute changes are between available endpoints at nominal lags; they are not maximum variation within a day.</p><p>There were 7,478 common valid 24-hour windows of 8,736 eligible windows; 3-hour: 7,615/8,757; 6-hour: 7,581/8,754; 12-hour: 7,527/8,748. Pairwise P90 values were within 0.3 hPa of the common-window comparison.</p></div></section>
            <section aria-labelledby="limits-heading" className="glass-card rounded-2xl p-7"><h2 id="limits-heading" className="font-display text-2xl mb-5">How to read this</h2><div className="prose prose-invert prose-sm max-w-none text-text-muted"><p>This is a one-year, selected-station comparison—not a global ranking. Overlapping windows are not discrete events or days. The 10 hPa threshold is illustrative weather context, not a medical threshold.</p><p>Values are station proxies and elevation-adjusted sea-level measures; Denver’s elevation is a notable caveat. The analysis does not rank migraine risk, show that weather causes attacks, or estimate an effect on people with migraine.</p><p>Source: <a className="text-accent-soft underline" href="https://doi.org/10.25921/jp3d-3v19" target="_blank" rel="noreferrer">NOAA NCEI GHCNh v1</a>, public-domain CC0 metadata <a className="text-accent-soft underline" href="https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C01688" target="_blank" rel="noreferrer">C01688</a>. Accessed 25 December 2026. No NOAA endorsement.</p></div></section>
          </div>

          <section className="mt-16 border-t border-white/10 pt-10" aria-labelledby="next-heading"><h2 id="next-heading" className="font-display text-2xl mb-3">Track your own local weather context</h2><p className="text-text-muted max-w-2xl mb-6">Use the free pressure journal to record what you notice alongside local conditions. It is a tracking resource, not a medical diagnosis or treatment.</p><div className="flex flex-wrap items-center gap-5"><a href={JOURNAL_URL} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-text text-bg font-semibold hover:-translate-y-0.5 transition-transform">Open the free pressure journal <span aria-hidden="true">→</span></a><a href={APP_URL} target="_blank" rel="noreferrer" className="text-sm font-semibold text-accent-soft hover:text-accent underline underline-offset-4">Get MigraineCast on the App Store</a></div></section>
        </div>
      </article>
    </>
  );
}
