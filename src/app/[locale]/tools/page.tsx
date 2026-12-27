import type { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Free Migraine Tools | MigraineCast",
    description:
      "Free migraine tools to compare barometric pressure, weather patterns and your diary entries, explore possible associations, and prepare for conversations with your healthcare team.",
    alternates: buildAlternates("/tools", locale),
  };
}

const tools = [
  {
    href: "/tools/barometric-pressure-calculator",
    title: "Barometric Pressure Calculator & Graph",
    description: "Convert hPa, mbar and inHg, graph your own readings, and calculate pressure changes or rates using actual timestamps. No weather request or signup.",
    badge: "Free calculator",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true"><path d="M3 19V5M3 19h18M5 10l5 4 5-6 6 3"/><circle cx="15" cy="8" r="1.5"/></svg>,
  },
  {
    href: "/tools/pressure-journal",
    title: "Pressure & Migraine Journal",
    description: "Compare pressure readings on migraine and symptom-free days, using a worked example or your own private entries.",
    badge: "Free worksheet",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true"><path d="M3 5v14h18M5 10l5 4 5-6 6 3" /></svg>,
  },
  {
    href: "/tools/weather-trigger-checker",
    title: "Weather Trigger Checker",
    description:
      "Enter your location and up to 5 migraine dates to view historical barometric pressure readings in the 48 hours before each logged attack. Compare timing without assuming the weather caused the attack.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    href: "/tools/pressure-threshold-estimator",
    title: "Personal Pressure Threshold Estimator",
    description:
      "Explore possible associations between your logged attacks and different pressure changes (3–5 hPa or 10+ hPa, for example). An estimate does not establish a personal trigger or predict an attack.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <path d="M12 20V10M18 20V4M6 20v-4" />
      </svg>
    ),
  },
  {
    href: "/tools/migraine-season-calendar",
    title: "Migraine Season Calendar",
    description:
      "See which months historically have more storm activity and pressure variation in your city. Use these weather trends as context for your own diary, not as a measure of migraine risk.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    href: "/tools/trigger-pattern-analyzer",
    title: "Trigger Pattern Analyzer",
    description:
      "Log migraine days and factors such as sleep, stress, weather, or hormones to explore patterns in your entries. An association is not evidence that a factor caused an attack.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    href: "/tools/medication-effectiveness-calculator",
    title: "Medication Effectiveness Calculator",
    description:
      "Use the mTOQ-4 questionnaire to reflect on your acute migraine medication experience and review usage frequency for possible signs of medication overuse. Discuss the results with your healthcare professional.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <path d="M10.5 20.5L3.5 13.5a4.95 4.95 0 1 1 7-7l7 7a4.95 4.95 0 1 1-7 7z" />
        <line x1="7" y1="10" x2="14" y2="17" />
      </svg>
    ),
  },
  {
    href: "/tools/find-a-specialist",
    title: "Find a Migraine Specialist",
    description:
      "Search an interactive map to find headache specialists and neurologists near you — no signup required.",
    badge: "Available now",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[1.5]">
        <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function ToolsPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/25 bg-accent/10 text-accent text-xs font-semibold tracking-wide uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            Free Tools
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-text mb-5 leading-tight">
            Tools for migraine sufferers
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            Free, no-signup tools to help you compare your migraine diary with weather and daily context, explore possible patterns, and prepare questions for your healthcare team.
          </p>
          <p className="mt-3 text-sm text-text-muted leading-relaxed">
            These tools are for education and tracking, not diagnosis, treatment decisions, or certain migraine prediction.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
          {tools.map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className={`glass-card rounded-2xl p-7 flex flex-col gap-4 transition-all duration-200 group ${
                tool.href === "#"
                  ? "opacity-60 cursor-default pointer-events-none"
                  : "glass-card-hover hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  {tool.icon}
                </div>
                <span
                  className={`text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full border ${tool.badgeColor}`}
                >
                  {tool.badge}
                </span>
              </div>
              <div>
                <h2 className="text-base font-semibold text-text mb-2 group-hover:text-accent-soft transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">{tool.description}</p>
              </div>
              {tool.href !== "#" && (
                <div className="mt-auto pt-2">
                  <span className="text-sm font-medium text-accent inline-flex items-center gap-1.5">
                    Try it free
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current stroke-2">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-7 mb-20">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-accent mb-3">Research</p>
          <h2 className="font-display text-2xl text-text mb-2">Air-pressure swings across 16 cities in 2025</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4 max-w-2xl">See the method, full comparison table, source notes, and downloadable chart behind this descriptive weather-data analysis.</p>
          <Link href="/research/air-pressure-2025" className="text-sm font-medium text-accent-soft hover:text-accent">Read the research page →</Link>
        </div>

        {/* CTA */}
        <div className="glass-card rounded-2xl p-8 md:p-10 text-center">
          <h2 className="font-display text-2xl md:text-3xl text-text mb-4">
            Want weather forecasts and your migraine diary in one place?
          </h2>
          <p className="text-text-muted leading-relaxed mb-8 max-w-lg mx-auto">
            MigraineCast combines local weather forecasts, diary entries, personal risk estimates and optional pressure alerts. Weather changes and risk estimates cannot tell you whether an attack will happen.
          </p>
          <a
            href="https://apps.apple.com/us/app/migraine-cast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-text text-bg font-semibold text-sm rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(167,139,250,0.3)]"
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current shrink-0">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download MigraineCast Free
          </a>
        </div>
      </div>
    </div>
  );
}
