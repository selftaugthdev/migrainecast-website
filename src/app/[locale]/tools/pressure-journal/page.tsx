import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";
import { DownloadButton } from "@/components/DownloadButton";
import PressureJournal from "./PressureJournal";

const path = "/tools/pressure-journal";
export const metadata: Metadata = {
  title: "Barometric Pressure & Migraine Journal Comparison | MigraineCast",
  description: "Compare local barometric pressure changes on migraine and symptom-free days with a free, private worksheet and worked example.",
  alternates: buildAlternates(path, "en"),
};

export default function PressureJournalPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8">
      <header className="mb-9 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Free tracking tool</p>
        <h1 className="font-display text-4xl leading-tight text-text sm:text-5xl">Compare air pressure with your migraine journal</h1>
        <p className="mt-4 text-lg leading-relaxed text-text-muted">Did the pressure change before an attack? Check whether it changed on days you felt fine, too. Start with the fictional example below or enter your own readings.</p>
      </header>
      <PressureJournal />
      <section className="mt-12 max-w-2xl space-y-4 text-text-muted" aria-labelledby="how-to-compare">
        <h2 id="how-to-compare" className="font-display text-2xl text-text">How to compare your own days</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li>Write down when symptoms started, in local time. If you noticed them on waking, note that the true start time is unknown.</li>
          <li>Find two <strong>historical</strong> pressure readings in hPa for the same location and source: one near the start time and one 12 hours earlier. Use the same pressure measurement throughout, such as sea-level pressure. If you can’t find a reading, leave it blank rather than guessing.</li>
          <li>Pick a symptom-free day in the same location and use the same local clock times. Repeat across several days. If you have no symptom-free day to compare, don’t force one.</li>
          <li>Keep other context in your journal: sleep, missed meals, stress, or anything else that stood out. Look for days that don’t fit your hunch as well as days that do.</li>
        </ol>
        <p>A match doesn’t establish what caused an attack or tell you when the next one will happen. This worksheet is for tracking, not diagnosis.</p>
        <DownloadButton href="https://apps.apple.com/us/app/migrainecast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82" className="inline-flex rounded-lg bg-accent px-5 py-3 font-semibold text-slate-950" location="pressure_journal" eventName="ios_download_click" eventParams={{ location: "pressure_journal" }}>Track weather and migraine together on iPhone</DownloadButton>
      </section>
    </main>
  );
}
