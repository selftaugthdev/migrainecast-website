import { Background } from "@/components/Background";
import { buildAlternates } from "@/lib/seo";

const lessons = [
  {
    "title": "Start with a note, not a conclusion",
    "paras": [
      "Maybe a few difficult days have lined up with big weather changes. It’s a reasonable pattern to look into. Weather studies don't all agree, though, and even an association across many people can’t tell you what caused an individual attack.",
      "For now, skip the detective work. If symptoms start, jot down the date, approximate local time, and where you were. If you're up for it, note which symptom you noticed first. “Around 4 p.m.” is fine. If you feel well, a quick “no symptoms” is useful too.",
      "Today's exercise: make a note you can fill in quickly. Try “Date | time | place | symptoms or none.” If writing is hard during an attack, add the details later. Missing information can stay blank."
    ]
  },
  {
    "title": "Read an air-pressure trend",
    "paras": [
      "Open an hourly pressure chart. Most charts label air pressure in hPa or inHg. Stick to one source and the same units when comparing your notes.",
      "The first number is the pressure at that time. The slope shows what happened next. In an imaginary example, a reading goes from 1016 to 1009 hPa between 9 a.m. and 3 p.m. That’s a 7 hPa drop over six hours. Those numbers describe the weather, not a threshold for migraine.",
      "If an entry says symptoms started around 2 p.m., write down where that falls on the graph. Use past observations when available; label forecast values as forecasts if that’s all you have.",
      "Today’s exercise: add “rising / falling / steady / unknown” and the approximate times to one diary entry. Don't treat one overlap as proof. A <a href=\"https://pubmed.ncbi.nlm.nih.gov/41245912/\">systematic review of pressure and migraine</a> found mixed results across studies."
    ]
  },
  {
    "title": "Unpack a stormy day",
    "paras": [
      "It’s tempting to write “storm” in a diary, then leave it there. But a front may change pressure and temperature at different times, and the rain or lightning may come later.",
      "Try giving each observation its own time. Here's a fictional example: “Pressure started falling around noon. Symptoms around 3 p.m. Rain began around 7 p.m.” That tells you more than “migraine on a stormy day.” It still doesn't tell you what caused the symptoms.",
      "Today’s exercise: choose one event from your diary and write what happened before and after it. If you can’t confirm the weather timing, leave it as unknown rather than guessing."
    ]
  },
  {
    "title": "Look beyond air pressure",
    "paras": [
      "Air pressure isn’t the only thing that changes. Temperature, humidity, wind and your plans can all shift on the same day. Research on weather factors has found associations for some measures, but the findings vary. <a href=\"https://pubmed.ncbi.nlm.nih.gov/40246758/\">Here’s one review of the evidence</a>.",
      "For your own notes, choose just one weather detail and one other thing you noticed. For example: “Warmer than yesterday; slept less than usual.” These are observations. You don’t need to decide which one mattered.",
      "Today’s exercise: add those two short fields to a day with symptoms and a day without. Use the same format for both so you have something useful to compare. If the context was ordinary, write that too.",
      "Pick a level of detail you can keep up on an ordinary busy day."
    ]
  },
  {
    "title": "Make a simple backup plan",
    "paras": [
      "A pressure forecast tells you what the weather model expects. It can’t tell you whether you’ll get a migraine on Tuesday.",
      "If having a backup plan is useful to you, pick something that helps even if the forecast changes: make a nonessential errand flexible, agree on a fallback for a busy day, or let someone know you may need help.",
      "Today’s exercise: write one sentence you can reuse: “If symptoms make today difficult, I’ll ___.” Make it about what you need, not a pressure number. Then check your notes later, rather than watching the chart all day.",
      "Keep following any care plan you’ve made with your clinician. Don’t use weather information to change medicines or treatment on your own."
    ]
  },
  {
    "title": "Compare days with and without symptoms",
    "paras": [
      "Try putting three kinds of days side by side: a pressure change with symptoms, a similar change without symptoms, and symptoms on a day when pressure stayed steady. These are examples to look for, not categories you have to fill.",
      "Today’s exercise: compare two days using the same chart, units and approximate time window. Note what lined up and what didn’t. If almost all your notes come from difficult days, collect a few ordinary days before trying to draw a conclusion."
    ]
  },
  {
    "title": "Turn your notes into useful questions",
    "paras": [
      "Today's exercise: write three lines: “What repeated?”, “What didn’t fit?”, and “What do I want to ask?” It’s fine if the first line says “no clear pattern yet.”",
      "If you’re discussing this with a clinician, bring the dates and a short summary of how symptoms affected your day. Keep the full log available in case you want to look at a specific entry together.",
      "If you keep logging, stick with the simplest format that works for you. This course is educational and doesn’t replace individual medical care."
    ]
  }
];

function LessonParagraph({ paragraph }: { paragraph: string }) {
  // Static authored content, not subscriber or user input. Render only the
  // two known evidence URLs as links, never inject raw HTML.
  const link = paragraph.match(/^(.*?)<a href="(https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(?:41245912|40246758)\/)">(.*?)<\/a>(.*)$/);
  if (!link) return <p>{paragraph}</p>;
  return <p>{link[1]}<a href={link[2]} className="text-accent-soft underline underline-offset-2">{link[3]}</a>{link[4]}</p>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: "Weather and Migraine: Free 7-Lesson Course | MigraineCast",
    description: "Learn how to put air pressure, weather changes, and migraine notes side by side. Read seven free, practical lessons. No account or app needed.",
    alternates: buildAlternates("/weather-course", locale),
  };
}

export default function WeatherCoursePage() {
  return (
    <>
      <Background />
      <section className="relative z-10 pt-[130px] pb-14 md:pt-[150px]">
        <div className="mx-auto max-w-[780px] px-6 text-center">
          <span className="mb-6 inline-block rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Free 7-lesson course
          </span>
          <h1 className="mb-6 font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1.1]">
            Do weather changes line up with{" "}
            <span className="italic text-accent-soft">your migraines?</span>
          </h1>
          <p className="mx-auto mb-4 max-w-[625px] text-lg leading-relaxed text-text-muted">
            A forecast can’t tell you whether an attack will happen. These seven short lessons show how to put weather changes and migraine notes side by side, including what happened on days you felt fine.
          </p>
          <p className="mb-8 text-sm text-text-muted">Read at your own pace. No app, account, or email required.</p>
          <a href="#lessons" className="inline-flex rounded-xl bg-gradient-to-br from-accent to-[#8b5cf6] px-7 py-3.5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            Start lesson 1
          </a>
        </div>
      </section>

      <section id="lessons" aria-labelledby="lessons-title" className="relative z-10 scroll-mt-24 px-6 pb-16">
        <div className="mx-auto max-w-[780px]">
          <h2 id="lessons-title" className="mb-4 font-display text-3xl">The seven lessons</h2>
          <p className="mb-6 text-text-muted">Each has one small exercise you can do with a notebook or a notes app.</p>
          <div className="space-y-3">
            {lessons.map((lesson, index) => (
              <details key={lesson.title} open={index === 0} className="rounded-2xl border border-white/10 bg-white/[0.03]">
                <summary className="cursor-pointer rounded-2xl px-5 py-4 font-display text-lg focus-visible:outline-2 focus-visible:outline-accent md:px-6">
                  <span className="mr-3 font-sans text-xs font-semibold uppercase tracking-wider text-accent">Lesson {index + 1}</span>
                  {lesson.title}
                </summary>
                <div className="space-y-4 border-t border-white/10 px-5 py-5 leading-relaxed text-text-muted md:px-6">
                  {lesson.paras.map((paragraph) => <LessonParagraph key={paragraph} paragraph={paragraph} />)}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-text-muted">
            This course is educational. A diary can show what happened together, but it can’t diagnose causes, predict migraine attacks, or replace individual medical care.
          </p>
        </div>
      </section>

      <section aria-labelledby="email-course-title" className="relative z-10 px-6 pb-28">
        <div className="mx-auto max-w-[580px] rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-center md:p-8">
          <h2 id="email-course-title" className="mb-3 font-display text-2xl">Prefer to get the course by email?</h2>
          <p className="mb-6 text-sm leading-relaxed text-text-muted">
            Email delivery is currently paused. You can join the course list, or read every lesson above right now without sharing an email address.
          </p>
          <form action="https://app.kit.com/forms/9019007/subscriptions" method="post" className="space-y-4">
            <label htmlFor="weather-course-email" className="sr-only">Email address</label>
            <input id="weather-course-email" type="email" name="email_address" placeholder="Enter your email" autoComplete="email" required className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-text placeholder:text-text-subtle focus:outline-none focus:border-accent/50" />
            <button type="submit" className="w-full cursor-pointer rounded-xl border border-accent/40 px-8 py-3 font-semibold text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              Join the course list
            </button>
            <p className="text-xs text-text-subtle">Free to join. Unsubscribe anytime.</p>
          </form>
        </div>
      </section>
    </>
  );
}
