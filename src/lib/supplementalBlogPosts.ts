import type { BlogPost } from "./blog";

type Topic = { title: string; category: string };

const topics: Topic[] = [
  { title: "Histamine Intolerance and Migraine: What the Evidence Actually Shows", category: "Food & Histamine" },
  { title: "Can a DAO Blood Test Explain Your Migraines? What the Result Can Tell You", category: "Food & Histamine" },
  { title: "Aged Cheese and Migraine: How Histamine and Tyramine Got Mixed Up", category: "Food & Histamine" },
  { title: "Do Leftovers Trigger Your Migraines? How to Check the Pattern in Your Food Diary", category: "Food & Histamine" },
  { title: "Can Antihistamines Help Migraine? What to Ask When You Also Have Allergies", category: "Food & Histamine" },
  { title: "What Histamine Infusion Studies Can Tell Us About Migraine and Food", category: "Food & Histamine" },
  { title: "Histamine Intolerance, Food Allergy, and Migraine: How Clinicians Approach Overlapping Symptoms", category: "Food & Histamine" },
  { title: "Before You Try a Low-Histamine Diet for Migraine: What to Review With a Dietitian", category: "Food & Histamine" },
  { title: "Why the Same Fermented Food Can Seem Fine One Day and Suspect the Next", category: "Food & Histamine" },
  { title: "How to Audit a Food-Trigger Diary for Delayed Symptoms and Coincidences", category: "Food & Histamine" },
  { title: "The First Day Back After a Migraine: A Low-Energy Plan for Work, Errands, and Rest", category: "Recovery" },
  { title: "How to Log When a Migraine Ends if the Pain and Fatigue Stop at Different Times", category: "Recovery" },
  { title: "Is This a New Migraine or the Same Attack Returning? What to Record", category: "Recovery" },
  { title: "Why a Shower, Grocery Run, or Conversation Can Feel Exhausting After a Migraine", category: "Recovery" },
  { title: "Migraine Recovery in a Shared Home: How to Ask for Quiet and Make It Work", category: "Recovery" },
  { title: "What to Put in a Migraine Work Handoff When You Can Barely Look at a Screen", category: "Recovery" },
  { title: "How to Plan a Return to Exercise After an Attack Wipes You Out", category: "Recovery" },
  { title: "When Fatigue Falls Between Migraine Attacks: What to Track Before an Appointment", category: "Recovery" },
  { title: "Is 70% Humidity a Migraine Threshold? How to Check Your Own Pattern", category: "Weather" },
  { title: "Your Forecast Was Wrong for Your Street: How to Match Migraine Logs to a Nearby Weather Station", category: "Weather" },
  { title: "Falling vs. Rising Pressure: How to Compare Your Symptoms on Both Sides of a Weather Front", category: "Weather" },
  { title: "Can Your Migraine Diary Separate Weather Sensitivity From Allergy Season?", category: "Weather" },
  { title: "Can Indoor and Outdoor Humidity Tell Different Stories? A Home Tracking Experiment", category: "Weather" },
  { title: "Overnight Heat and Migraine: How to Log Bedroom Temperature, Sleep, and Morning Symptoms", category: "Weather" },
  { title: "Hot Commutes and Migraine: How to Compare What Happens on the Way to Work and Home", category: "Weather" },
  { title: "Thunderstorm Days With and Without Migraine: What a Side-by-Side Diary Can Reveal", category: "Weather" },
  { title: "Why One Hourly Forecast Shows a Pressure Drop and Another Barely Moves", category: "Weather" },
  { title: "How to Review a Heat Wave in Your Migraine Diary Without Blaming Every Hot Day", category: "Weather" },
  { title: "When Migraine Pain Travels From Your Neck to Behind Your Eye: How to Map It", category: "Pain & Sensitivity" },
  { title: "Does Migraine Pain Switch Sides? What to Record When the Pattern Changes", category: "Pain & Sensitivity" },
  { title: "How to Wash and Brush Your Hair on a Scalp-Sensitive Migraine Day", category: "Pain & Sensitivity" },
  { title: "Why Your Pillow Can Hurt During a Migraine: How to Describe Pressure Sensitivity", category: "Pain & Sensitivity" },
  { title: "Scalp Burning, Tingling, or Tenderness: How to Describe Each Sensation in a Migraine Diary", category: "Pain & Sensitivity" },
  { title: "When Neck Pain Lingers Between Attacks: What to Bring to a Physical Therapy or Headache Appointment", category: "Pain & Sensitivity" },
  { title: "Why Glasses, Earbuds, and Mask Straps Can Feel Painful During an Attack", category: "Pain & Sensitivity" },
  { title: "Tender on One Side or All Over? How to Map Touch Sensitivity Across Migraine Attacks", category: "Pain & Sensitivity" },
  { title: "How to Document a Visual Aura: A Printable Timeline With Example Sketches", category: "Aura & Sensory Symptoms" },
  { title: "Visual Snow vs. Visual Aura: How to Describe the Difference at an Eye or Neurology Visit", category: "Aura & Sensory Symptoms" },
  { title: "When Lines of Text Seem to Disappear: How to Record Visual Symptoms While Reading", category: "Aura & Sensory Symptoms" },
  { title: "Migraine and Supermarket Dizziness: Why Busy Aisles Are Worth Logging", category: "Aura & Sensory Symptoms" },
  { title: "Dizziness on Escalators, in Elevators, and in Moving Cars: How to Describe the Differences", category: "Aura & Sensory Symptoms" },
  { title: "When Your Own Voice Sounds Too Loud: How to Track Changes in Sound Perception During Migraine", category: "Aura & Sensory Symptoms" },
  { title: "Smell Sensitivity Between Attacks: How to Tell When Your Baseline Has Changed", category: "Aura & Sensory Symptoms" },
  { title: "What to Log When Aura, Head Pain, and Nausea Arrive in a Different Order", category: "Aura & Sensory Symptoms" },
  { title: "Bad Sleep or Early Migraine? How to Track Which Came First", category: "Sleep & Cycle" },
  { title: "How to Compare Migraine Patterns on Early, Late, and Overnight Shifts", category: "Sleep & Cycle" },
  { title: "What a Sleep Tracker Can Tell You About Migraine When You Were Awake but Lying Still", category: "Sleep & Cycle" },
  { title: "Waking Up With Migraine After Sleeping In: How to Compare Bedtime, Wake Time, and Breakfast", category: "Sleep & Cycle" },
  { title: "Tracking Possible Menstrual Migraine When Your Periods Are Irregular", category: "Sleep & Cycle" },
  { title: "How to Compare Migraine Attacks Around Your Period With Attacks Mid-Cycle", category: "Sleep & Cycle" },
  { title: "How to Log Spotting and Bleeding Without Guessing Your Cycle Phase", category: "Sleep & Cycle" },
  { title: "Poor Sleep, a Missed Lunch, and a Storm on the Same Day: How to Review Overlapping Migraine Triggers", category: "Sleep & Cycle" },
  { title: "What to Track When Your Migraine Medication Helps but the Pain Comes Back", category: "Tracking & Treatment" },
  { title: "How to Log a Migraine When Nausea Makes It Hard to Take or Keep Down Medication", category: "Tracking & Treatment" },
  { title: "Counting Migraine Days vs. Attacks: A Plain-English Walkthrough With a Sample Month", category: "Tracking & Treatment" },
  { title: "How to Turn a Month of Migraine Notes Into a One-Page Summary for Your Clinician", category: "Tracking & Treatment" },
  { title: "How to Compare Two Months of Migraine Records When You Missed Some Check-Ins", category: "Tracking & Treatment" },
  { title: "What Counts as an Ordinary Day in a Migraine Diary? Examples for People With Frequent Symptoms", category: "Tracking & Treatment" },
  { title: "How to Review a New Preventive Treatment When Your Migraine Pattern Already Varies Month to Month", category: "Tracking & Treatment" },
  { title: "How to Record Partial Relief When Pain Improves but Light Sensitivity or Nausea Sticks Around", category: "Tracking & Treatment" },
];

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// The existing archive currently ends on October 15, 2026. Spread these posts
// evenly from the following day through today's requested endpoint.
const firstPublication = Date.UTC(2026, 9, 16);
const lastPublication = Date.UTC(2026, 11, 6);
const publicationDate = (index: number) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(firstPublication + ((lastPublication - firstPublication) * index) / (topics.length - 1)));

const imageForCategory: Record<string, { src: string; alt: string }> = {
  "Food & Histamine": { src: "/hero-bg.jpg", alt: "Soft atmospheric sky above a calm landscape" },
  Recovery: { src: "/migrainecast-forecast-iphone-17-pro-max.png", alt: "MigraineCast forecast screen showing a personal risk outlook" },
  Weather: { src: "/migraine-weather-front-v2.png", alt: "Weather front illustration for migraine forecasting" },
  "Pain & Sensitivity": { src: "/hero-bg.jpg", alt: "Soft atmospheric sky above a calm landscape" },
  "Aura & Sensory Symptoms": { src: "/hero-bg.jpg", alt: "Soft atmospheric sky above a calm landscape" },
  "Sleep & Cycle": { src: "/hero-bg.jpg", alt: "Soft atmospheric sky above a calm landscape" },
  "Tracking & Treatment": { src: "/migrainecast-forecast-iphone-17-pro-max.png", alt: "MigraineCast forecast screen showing a personal risk outlook" },
};

function bodyFor(topic: Topic): string {
  const { title, category } = topic;
  const evidence = title.startsWith("Histamine Intolerance")
    ? `<p>The short answer is that histamine is biologically plausible, but a diagnosis of “histamine intolerance” does not yet explain most migraines on its own. Human studies support histamine as one pathway that can activate or sensitize migraine biology; they do not justify treating every food reaction as proof of a histamine disorder.</p><p>That distinction matters. Allergy, intolerance, food storage, alcohol, sleep, weather, and migraine prodrome can produce overlapping symptoms. The useful question is not “is histamine the cause?” but “does a repeatable pattern survive careful tracking and clinical review?”</p>`
    : `<p>${title} is a question worth approaching as a pattern problem rather than a certainty test. A single attack can have several plausible contributors, and symptoms can also be part of the migraine itself. The goal is to collect enough detail to make the next decision clearer.</p><p>Evidence can usually answer what tends to happen, how often it happens, and what changed after an intervention. It usually cannot prove that one exposure caused one attack. That is why timing, comparison days, and your usual baseline matter.</p>`;

  const guidance: Record<string, string> = {
    "Food & Histamine": `<h2>Start with the distinction clinicians use</h2><p>Write down the exposure, amount, storage or preparation, symptom onset, and whether symptoms resembled your usual migraine. For suspected allergy, note hives, wheeze, swelling, vomiting, or rapid onset and seek appropriate medical evaluation. For suspected intolerance, a dietitian can help design a short, nutritionally complete review instead of an expanding list of forbidden foods.</p><p>For context, compare this question with our guides to <a href="/blog/histamine-weather-migraines">weather shifts and histamine</a>, <a href="/blog/mast-cells-and-migraine">mast cells and migraine</a>, and <a href="/blog/foods-that-trigger-migraines">foods that commonly trigger migraine</a>.</p><h2>Use a comparison, not a guess</h2><p>Compare similar meals on days with different sleep, stress, weather, and cycle conditions. Keep the rest of the routine as stable as practical. A pattern that repeats across several occasions is more informative than a memorable episode, and a food that is tolerated repeatedly should not be labelled a trigger because of one coincidence.</p>`,
    "Recovery": `<h2>Make the recovery state visible</h2><p>Log pain separately from fatigue, concentration, nausea, light sensitivity, and ability to do ordinary tasks. A low-energy plan might include one essential task, one optional task, easy food and fluids, a quieter environment, and permission to stop before symptoms rebound.</p><p>Our guide to the <a href="/blog/postdrome-migraine-hangover">migraine postdrome</a> explains why recovery symptoms can outlast the pain.</p><h2>Know when the pattern needs review</h2><p>Persistent or worsening fatigue between attacks, a major change in your usual pattern, fainting, weakness, fever, or new neurological symptoms deserve medical attention. Bring a short timeline rather than trying to remember every detail at the appointment.</p>`,
    "Weather": `<h2>Track the exposure at the right time scale</h2><p>Record the local station or app, pressure trend, temperature, humidity, dew point, precipitation, and the hours between the change and symptoms. Use the same source when possible. Weather is an exposure, not a verdict: include non-migraine days so you can estimate how often the forecast occurs without an attack.</p><p>Start with our <a href="/blog/weather-apps-vs-migraine-forecasts">weather apps versus migraine forecasts</a> guide if you are unsure which numbers to save.</p><h2>Compare like with like</h2><p>Look at days with similar sleep, meals, allergy exposure, and workload. A two- to three-month window is usually more useful than a single storm. MigraineCast can help place attack logs beside local weather conditions, but your clinician should interpret symptoms and treatment decisions.</p>`,
    "Pain & Sensitivity": `<h2>Map the symptom instead of naming it broadly</h2><p>Use a simple body outline or describe the route: neck, temple, cheek, eye, scalp, or jaw. Add side, depth, quality, touch sensitivity, movement sensitivity, and whether the area changes before, during, or after head pain. “Tender to a light brush” is more useful than only writing “neck pain.”</p><p>See <a href="/blog/allodynia-migraine-scalp-pain">what allodynia means in migraine</a> for more on pain from normally gentle touch.</p><h2>Bring the map to the right appointment</h2><p>Persistent neck pain, a new one-sided pattern, weakness, fever, injury, or pain that is unlike your usual attacks warrants medical review. A physical therapist or headache clinician can use the timing and distribution to separate muscle, nerve, joint, and migraine features.</p>`,
    "Aura & Sensory Symptoms": `<h2>Time the change from the first sign</h2><p>Record what appeared first, how quickly it spread, how long it lasted, and whether it affected one eye or both fields of vision. Note reading, motion, sound, smell, and balance triggers in plain language. A quick sketch, voice memo, or dictated note can be more accurate than trying to write during an attack.</p><p>Compare your description with our guide to <a href="/blog/migraine-with-aura-symptoms">migraine with aura</a> and bring anything new to a clinician.</p><h2>Keep safety in the record</h2><p>New sudden neurological symptoms, persistent loss of vision, weakness, facial drooping, trouble speaking, severe imbalance, or a first or clearly different aura need urgent medical assessment. Do not drive during visual or balance symptoms.</p>`,
    "Sleep & Cycle": `<h2>Use timestamps, not labels</h2><p>Record bedtime, estimated sleep onset, awakenings, wake time, naps, shift timing, meals, caffeine, bleeding or spotting, and the first migraine symptom. “Bad sleep” can mean too little sleep, fragmented sleep, oversleeping, or a schedule shift; those are different exposures.</p><p>Our <a href="/blog/menstrual-migraine-guide">menstrual migraine guide</a> explains why timing around bleeding can matter without making every cycle symptom hormonal.</p><h2>Look for repeated windows</h2><p>Compare several cycles or several weeks of the same shift pattern. Hormonal timing can be relevant without being the only factor, and irregular cycles make dates especially important. Bring the raw timeline to a clinician instead of trying to infer a cycle phase from symptoms alone.</p>`,
    "Tracking & Treatment": `<h2>Capture what changed and when</h2><p>For each treatment, note the dose or action, time taken, pain before and after, nausea and light sensitivity, side effects, and whether relief held for 2, 12, and 24 hours. If vomiting or delayed absorption is possible, record that too. This distinguishes partial relief, recurrence, and a new attack.</p><p>Use our <a href="/blog/migraine-diary-app">migraine diary app guide</a> alongside your own clinician's advice.</p><h2>Turn notes into a decision-ready summary</h2><p>Count headache days, migraine-feature days, attack starts, medication days, and days with normal function. Include missing entries rather than silently treating them as normal. A clinician can then judge whether the treatment is helping, whether timing should change, and whether prevention needs review.</p>`,
  };

  return `${evidence}${guidance[category]}<h2>A small tracking template</h2><ul><li><strong>When:</strong> date, time, and what happened first.</li><li><strong>What:</strong> symptom description, severity, duration, and function.</li><li><strong>What else:</strong> sleep, food, medication, weather, cycle, stress, and sensory load.</li><li><strong>What changed:</strong> what helped, how quickly, and whether symptoms returned.</li></ul><p>Review the notes weekly or before an appointment. Look for repeated patterns and exceptions, not perfection. A diary is a tool for better conversations, not a test you can fail.</p><h2>When to ask for help</h2><p>Seek urgent care for a sudden severe headache, new weakness or numbness, confusion, fainting, a new persistent visual deficit, fever with a stiff neck, or symptoms that are dramatically different from your usual pattern. For recurring symptoms, ask a clinician or headache specialist how to evaluate the pattern safely.</p><h2>Frequently asked questions</h2><h3>Can this diary prove a trigger?</h3><p>No. It can show whether an exposure repeatedly precedes symptoms and help you decide what to discuss or test next.</p><h3>How long should I track?</h3><p>Track consistently for at least several weeks; three months is often more informative when attacks are variable.</p><h3>What should I bring to an appointment?</h3><p>Bring a one-page summary plus a few representative entries, medication details, and any clear red-flag or pattern changes.</p><h2>Build your own migraine record</h2><p>MigraineCast makes it easier to log attacks, symptoms, treatment response, and local weather in one place. <a href="https://apps.apple.com/us/app/migraine-cast/id6754256278?ppid=49039837-f866-4209-b1b3-4ee7ac306f82">Download MigraineCast on the App Store</a> and start building a record you can use between appointments.</p><p><em>This article is educational and is not a diagnosis or substitute for individualized medical advice.</em></p>`;
}

const missingDaysRevision: Partial<BlogPost> = {
  title: "Migraine Diary: Comparing Months With Missing Days",
  excerpt: "Missing migraine diary entries? Learn how to compare two months without treating blank days as headache-free, with a simple worked example.",
  image: "/images/blog/migraine-diary-missing-days.jpg",
  imageAlt: "Two paper calendar pages with differently marked and blank squares beside a pen.",
  editorial: {
    dateModified: "2026-12-24",
    exactTitle: true,
    cta: { heading: "Track migraine days and local weather in MigraineCast", description: "Keep both in one place.", label: "Download free for iPhone" },
  },
  content: `
    <p>If you missed days in your migraine diary, compare the number of migraine days you actually recorded alongside the number of days you were able to log. A blank day is not automatically a migraine-free day. Two months with different amounts of missing information can look very different even when your migraine pattern has not changed.</p>
    <p>There is no need to start your diary over. You can make the record you already have more useful by marking what you know, what you do not know, and what you want to discuss at your next appointment.</p>
    <h2>What does a blank day in a migraine diary mean?</h2>
    <p>A blank space can mean that you felt well, forgot to log, or were too unwell to write anything. It cannot tell you which of those happened. If you have frequent symptoms, a day without a severe attack may still include a headache or other symptoms. See <a href="/blog/what-counts-as-an-ordinary-day-in-a-migraine-diary-examples-for-people-with-frequent-symptoms">what counts as an ordinary day in a migraine diary</a> for examples of how to describe your personal baseline.</p>
    <p>Try three simple categories for calendar days: a day with migraine symptoms that match your usual pattern, a day without those symptoms, and an unknown day. If you're unsure how to classify a headache or a day with other symptoms, leave a note instead of guessing. Ask your clinician how they would like you to count days. <a href="https://migrainetrust.org/live-with-migraine/self-management/keeping-a-migraine-diary/">The Migraine Trust recommends</a> choosing consistent definitions for severity and keeping a record of other symptoms as well as headache.</p>
    <h2>How do you compare two incomplete months?</h2>
    <p>Count the calendar days, the days with an entry, and the days that remain unknown. Then count your recorded migraine days. The following two 30-day months are entirely fictional. They are an arithmetic example, not a medical study or actual patient data.</p>
    <div class="overflow-x-auto"><table><caption>Fictional 30-day migraine diary comparison</caption><thead><tr><th scope="col">Metric</th><th scope="col">Month A</th><th scope="col">Month B</th></tr></thead><tbody><tr><th scope="row">Calendar days</th><td>30</td><td>30</td></tr><tr><th scope="row">Days with known status</th><td>26</td><td>15</td></tr><tr><th scope="row">Recorded migraine days</th><td>10</td><td>6</td></tr><tr><th scope="row">Unknown days</th><td>4</td><td>15</td></tr></tbody></table></div>
    <p>At first glance, the second month looks better: six recorded migraine days instead of ten. But the first month has four unknown days, and the second has fifteen.</p>
    <p>If all days with a known status are considered, the recorded proportions are 10 out of 26 (about 38%) and 6 out of 15 (40%). That does not prove that the real frequency was the same. You might be more likely to miss entries on bad days, or you might only remember to log when you are in pain. The missing days could change the picture in either direction.</p>
    <p>Even a simple range illustrates the uncertainty. In Month A, between 10 and 14 days could have been migraine days, depending on the four unknown days. In Month B, the range is 6 to 21. Those are mathematical possibilities, not estimates of your true frequency. The useful takeaway is to show your clinician both the confirmed count and the amount of missing information.</p>
    <h2>Can you fill in missed migraine entries later?</h2>
    <p>Yes, if you're confident you remember what happened. Check your calendar or a note you made at the time, then label the entry as retrospective. If you know you missed a morning meeting because of symptoms but cannot remember when they started, record the missed meeting and leave the start time unknown. Don't fill in exact times or pain scores you cannot remember.</p>
    <p><a href="https://www.migrainedisorders.org/how-to-track-your-migraine-attacks/">The Association of Migraine Disorders suggests</a> noting what you can during an attack and adding details once you feel able. It also recommends using the same reference points over time. Short, honest entries are more useful than precise-looking guesses.</p>
    <h2>What is the simplest way to log on a difficult day?</h2>
    <p>On a day when writing feels impossible, just make the smallest note you can. A date, a rough symptom description, and whether your usual activities were interrupted are a useful quick starting point. Add medication taken and whether it helped when you can remember accurately. For a day you did not log, mark unknown rather than assuming it was a good day. If you need a more detailed record, use a <a href="/blog/migraine-diary-app">diary format you can keep up with</a>.</p>
    <p><a href="https://americanmigrainefoundation.org/resource-library/headache-journals/?exitCode=pfa">The American Migraine Foundation encourages</a> discussing simpler journaling with your doctor if the process feels overwhelming. You can agree together which information matters most right now, instead of trying to record everything indefinitely.</p>
    <p>If you prefer an app, MigraineCast's Quick Log keeps the essentials on one screen. Choose your pain intensity, record the timing you know, and switch on “Still ongoing?” if the attack has not ended. Save the entry and leave the extra details for when you feel able to add them.</p>
    <figure class="mx-auto w-full max-w-[300px]"><img src="/images/blog/migrainecast-quick-log-demo.png" alt="MigraineCast Quick Log screen with pain intensity, onset time, ongoing attack toggle and save buttons." width="728" height="1568" class="h-auto w-full" loading="lazy" decoding="async" /><figcaption>Quick Log in MigraineCast (demo data).</figcaption></figure>
    <h2>What should you take to your next appointment?</h2>
    <p>Bring the number of days recorded, number of migraine days recorded, the number of unknown days, and a few representative notes about symptoms and the impact on work or daily life. If treatment or routines changed between months, note the date of the change and let your clinician interpret the pattern. Include medication days separately from the number of migraine days. Use this <a href="/blog/how-to-turn-a-month-of-migraine-notes-into-a-one-page-summary-for-your-clinician">one-page migraine summary guide</a> if you want to organise those notes.</p>
    <p>A diary can show patterns and help a clinician review treatment, but it does not establish a diagnosis or prove that a particular exposure caused an attack. Seek emergency medical help for a sudden, extremely severe headache, new weakness or numbness, confusion, vision loss or fever with a stiff neck. Do not wait to finish a diary in those situations (<a href="https://www.nhs.uk/conditions/headaches/">NHS headache guidance</a>).</p>
    <p>This article is for general education and is not a substitute for personalised medical advice.</p>
    <p>Sources: The Migraine Trust, Keeping a migraine diary; Association of Migraine Disorders, How to track your migraine attacks; American Migraine Foundation, Headache journals; NHS, Headaches.</p>
  `,
};

// Editorial overrides preserve the original topic slug, index-based publication date,
// category, and image. Only these explicitly selected articles are replaced.
type DiaryRevision = Pick<BlogPost, "title" | "excerpt" | "editorial" | "content">;
const diaryRevisions: Partial<Record<string, DiaryRevision>> = {
  "what-counts-as-an-ordinary-day-in-a-migraine-diary-examples-for-people-with-frequent-symptoms": {
    title: "Migraine Diary: What to Log on Ordinary Days",
    excerpt: "An ordinary day does not have to be a perfect day. Use a simple daily check-in to distinguish familiar baseline symptoms, new attacks and missing entries.",
    editorial: {
      dateModified: "2027-01-01",
      exactTitle: true,
      metaDescription: "Not every ordinary day is symptom-free. Learn what to log on no-attack days, mild-headache days and missing days, with clear examples for your migraine diary.",
      safetyNotice: ["A diary cannot rule out a medical emergency. Seek emergency care for a sudden, extremely severe headache, new weakness, speech difficulty, loss of vision, confusion or a seizure. Do not drive yourself."],
      author: { name: "MigraineCast", type: "Organization", url: "https://www.migrainecast.app" },
      cta: {"heading":"Compare your migraine days with your ordinary days.","description":"Keep attack and daily check-in observations together in MigraineCast.","label":"Download MigraineCast free for iPhone"},
    },
    content: `
    <p>You made it through the day without a major migraine attack, but you still had a little head pain and needed a break after lunch. Does that count as an ordinary day in your migraine diary? Yes, it can. An ordinary day is a comparison day that reflects your usual experience, not a medical label or a requirement to be completely symptom-free.</p>
    <p>Keep a separate record of whether you actually had headache, other symptoms or a suspected attack. A day that feels ordinary to you can still be a headache day. If you're unsure whether a symptom belongs to an attack, describe what you experienced rather than deciding what it must have been.</p>
    <h2>Why ordinary days are worth recording</h2>
    <p>If you only make notes during your worst attacks, you miss a useful comparison: what was happening on days when symptoms were manageable or absent? <a href="https://migrainetrust.org/live-with-migraine/self-management/keeping-a-migraine-diary/">The Migraine Trust</a> recommends recording potential triggers even on days without migraine symptoms. Its symptom diary also captures headache intensity, associated symptoms and medication use.</p>
    <p>You don't need to track everything. Choose one or two observations that matter to your question, such as a late meal or a change in sleep. Keeping the rest of the diary simple is fine. If tracking feels exhausting, <a href="https://americanmigrainefoundation.org/resource-library/headache-journals/">ask your clinician which details are most useful</a>.</p>
    <h2>Four diary entries to compare</h2>
    <p>These fictional examples distinguish a symptom-free day, a familiar baseline, an uncertain day and a missed check-in. The numbers are illustrative observations, not clinical thresholds.</p>
    <p>Monday — Head pain 0/10; no other symptoms noticed; normal activities completed; no acute medication; went to bed later than usual. Record: symptom-free day.</p>
    <p>Tuesday — Familiar mild head pain 2/10 by lunchtime; no nausea; worked as usual with a brief break; no acute medication; usual sleep. Record: headache present, ordinary for me, no new attack identified.</p>
    <p>Wednesday — No head pain noticed; light sensitivity increased in the afternoon and interrupted reading; did not identify a new attack. Record: symptom present, attack status uncertain.</p>
    <p>Thursday — No check-in. Record: unknown, not symptom-free. If you later remember something specific, make a retrospective note and leave forgotten details blank.</p>
    <h2>What to include in a one-minute check-in</h2>
    <p>Date and coverage: full day or only a known part of the day. Headache: absent, present, or unknown. If present, use the same severity scale each time. Other symptoms: note what actually happened and whether it differed from your baseline. Function: usual activities, activities adjusted, or unable to do usual activities. Medication: record what you actually took; don't change a treatment plan based on the diary. Optional context: one or two observations you are comparing, such as sleep or meal timing.</p>
    <h2>When you review the week</h2>
    <p>Record your headache days and clear attack observations separately, and keep uncertain or missing entries visible. You can compare the same exposure across ordinary days and attack days without assuming that it caused the attack. For example, a late bedtime on Monday without symptoms and a late bedtime before an attack later in the week are two different observations, not proof either for or against a trigger.</p>
    <p>Our <a href="/blog/how-to-compare-two-months-of-migraine-records-when-you-missed-some-check-ins">guide to comparing months with missing check-ins</a> explains why blank days can distort the totals. A clinical review can help determine how to classify days when headaches are frequent or symptoms overlap.</p>
    <h2>Can I count an ordinary day as a headache-free day?</h2>
    <p>Only if you can honestly record that you did not experience head pain that day. A familiar mild headache still counts as a headache observation. You can use a separate note to say that the day felt ordinary to you.</p>
    <h2>When to get medical help</h2>
    <p>Regular headaches or a significant change in your usual pattern deserve a discussion with a healthcare professional. New neurological symptoms or a sudden extremely severe headache need urgent emergency assessment, even if you have had migraine before. Follow <a href="https://www.nhs.uk/symptoms/headaches/">NHS headache emergency guidance</a> and your local emergency service instructions.</p>
    <p>General education, not medical advice. A diary supports a conversation with your clinician; it does not determine your diagnosis.</p>
    `,
  },
  "how-to-record-partial-relief-when-pain-improves-but-light-sensitivity-or-nausea-sticks-around": {
    title: "Migraine Pain Improved but Symptoms Remain? What to Log",
    excerpt: "Head pain easing does not mean every symptom has cleared. Record pain, remaining symptoms and function separately, with a simple fictional timeline.",
    editorial: {
      dateModified: "2027-01-01",
      exactTitle: true,
      metaDescription: "Pain improved but nausea or light sensitivity remains? Learn how to record partial migraine relief, symptom timing and daily function with a practical example.",
      safetyNotice: ["Seek emergency care for a sudden, extremely severe headache, new weakness, speech difficulty, loss of vision, confusion or a seizure, even if the pain has eased. Do not drive yourself."],
      author: { name: "MigraineCast", type: "Organization", url: "https://www.migrainecast.app" },
      cta: {"heading":"Make your next appointment more useful.","description":"Keep symptom and treatment-response observations together in MigraineCast.","label":"Download MigraineCast free for iPhone"},
    },
    content: `
    <p>Your migraine pain has eased but the light still hurts your eyes, you feel nauseated, or you cannot get back to normal activities. How do you log that? Record partial relief: note what improved, which symptoms remained, and how much you could do. You don't need to mark everything as resolved merely because the head pain decreased.</p>
    <p>Migraine symptoms and recovery do not all follow the same clock. <a href="https://migrainetrust.org/understand-migraine/stages-of-a-migraine-attack/">The Migraine Trust describes</a> how different stages of an attack can overlap and vary between people and episodes. The <a href="https://ichd-3.org/definition-of-terms/">International Classification of Headache Disorders</a> also recognizes nausea and sensory sensitivity as common accompanying symptoms. A diary can preserve those different timelines without assigning a definite stage or diagnosing a separate attack.</p>
    <h2>Record the change, not just a success or failure</h2>
    <p>Use the same pain scale in each entry. Note the time you observed a change, rather than assigning an exact onset or end you cannot remember. Then record other symptoms separately: for example, nausea present, light sensitivity improving, no vomiting noticed, or not checked. You can also record whether you could read, eat, work or carry out usual activities.</p>
    <p>If you took an acute medicine as part of your existing treatment plan, record the name, dose and time you actually took it. This article is about tracking observations, not deciding whether or when to take another dose. The <a href="https://migrainetrust.org/live-with-migraine/self-management/keeping-a-migraine-diary/">Migraine Trust's symptom diary</a> recommends recording medicine use and the response to it, and discussing the record with a healthcare professional.</p>
    <h2>A fictional migraine relief timeline</h2>
    <p>8:00 AM — Head pain 7/10, nausea and strong light sensitivity; unable to work. Records medicine actually taken at 8:00 AM according to existing plan.</p>
    <p>10:00 AM — Head pain 3/10; nausea unchanged, light sensitivity still limiting screen use; resting. Record: partial relief; symptoms still present.</p>
    <p>2:00 PM — Pain 0/10; nausea resolved; light sensitivity persists; can manage short household tasks. Record: pain absent when checked, symptom recovery incomplete.</p>
    <p>6:00 PM — Head pain 0/10, other symptoms not noticed, back to usual activities. Record: recovery observed by 6:00 PM; exact resolution time unknown.</p>
    <p>These times and scores are entirely fictional. They are not recommended medication intervals or criteria for successful treatment. They simply illustrate how a few observations reveal more than a single “better” or “worse” label.</p>
    <h2>What if pain comes back later?</h2>
    <p>Make a new time-stamped observation and record any period when you were pain-free. If you cannot tell whether this is the same episode or a new one, leave that distinction open and discuss the timeline with your clinician. You can read our <a href="/blog/is-this-a-new-migraine-or-the-same-attack-returning-what-to-record">separate guide to logging returning migraine symptoms</a>.</p>
    <h2>Four useful questions to bring to an appointment</h2>
    <p>When did the pain first improve, and was it still improved at the next check? Which symptoms continued even after the pain eased? When could you do usual activities again? Did symptoms return or did you experience side effects you want to discuss?</p>
    <p>A few representative timelines can be easier to review than a long list of attack scores alone. A diary can help describe how treatment felt and how symptoms changed; it cannot determine whether a medicine should be adjusted. Discuss repeated incomplete relief, worsening or unusual symptoms with your clinician.</p>
    <h2>When to get medical help</h2>
    <p>Do not use a symptom diary to delay care. Follow <a href="https://www.nhs.uk/symptoms/headaches/">NHS headache emergency guidance</a> if severe pain starts suddenly or new weakness, speech problems, vision loss, confusion or a seizure occur. Vomiting with headache or other concerning symptoms warrants urgent medical advice. Seek guidance from your local healthcare service.</p>
    <p>General education only, not medical advice or a diagnosis.</p>
    `,
  },
  "how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month": {
    title: "Is Your Migraine Prevention Helping? How to Compare Months",
    excerpt: "Compare migraine days, daily function and treatment changes across months, without mistaking a single good or bad week for a treatment result.",
    editorial: {
      dateModified: "2026-12-27",
      exactTitle: true,
      author: { name: "MigraineCast", type: "Organization", url: "https://www.migrainecast.app" },
      cta: {"heading": "Keep a record between appointments", "description": "Use MigraineCast to log attacks, symptoms and daily context for discussion with your prescriber. A diary cannot establish that treatment caused a change.", "label": "Download MigraineCast free for iPhone"},
    },
    content: `
    <p>You start a new preventive treatment and the next month feels better. Is that the treatment working, or simply the kind of good month you sometimes have anyway? If your migraine pattern naturally fluctuates, one month can tell you less than you expect. A useful treatment review compares several observations over time and includes how migraine affects your everyday life, not just how many attacks you can remember.</p>
    <p>Prevention and acute treatment answer different questions. Acute treatment is used in connection with an attack; preventive treatment aims to reduce the future burden of migraine. Your prescriber will tell you when to assess your particular treatment, given its expected effects, risks and dosing schedule. <a href="https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853#page=16">NICE guideline CG150, recommendation 1.3.27</a>, recommends revisiting whether preventive treatment should continue within a three-to-six-month period after starting it; individual treatments may have their own assessment rules. This is not a reason to postpone contacting a clinician about side effects or concerning symptoms.</p>
    <h2>Compare a baseline rather than your worst month</h2>
    <p>If you already have records, keep the months before the treatment visible. Record the start date and any clinician-directed changes alongside subsequent diary data. Use the same definition of a migraine day each time, record days with any headache and days with acute medication separately, and include days you could not do usual activities. Mark missing days as unknown, rather than assuming they were symptom-free. Do not delay prescribed care just to collect a baseline.</p>
    <p>An invented example: in three 28-day baseline periods, Alex logged 7, 11 and 8 migraine-feature days with all days recorded (mean 8.7). In three follow-up periods Alex recorded 6, 8 and 5 (mean 6.3), again with all days recorded. The first follow-up alone could be ordinary variation; the sequence gives a more useful picture. Alex also logged fewer days of interrupted work, but new bothersome side effects. These numbers illustrate a diary technique, not a response threshold or treatment recommendation.</p>
    <h2>Bring a summary that makes the appointment useful</h2>
    <p>Include the comparison periods, number of fully recorded days, medication and prescribed changes, headache/migraine-feature days, acute medication days, functional impact and potential adverse effects. Ask the clinician which measure is most appropriate for this treatment, what changes would be meaningful in your situation, and when they want to review the plan. Do not alter or discontinue prescribed medication based only on the diary or an app. If you have new symptoms or side effects, ask for clinical guidance rather than waiting for the scheduled review.</p>
    <p>MigraineCast can help you keep a diary between appointments. Your records support a conversation with a clinician; they cannot establish whether a medication caused a change. For the day-by-day counting method, see the companion <a href="/blog/counting-migraine-days-vs-attacks-a-plain-english-walkthrough-with-a-sample-month">guide to migraine days versus attacks</a>.</p>
    <p>Sources: <a href="https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853#page=11">NICE CG150 recommendation 1.3.1 (headache diaries)</a>, <a href="https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853#page=16">recommendation 1.3.27 (preventive treatment review)</a> and <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=24">ICHD-3 section 1.3 (chronic migraine)</a>.</p>
    <p><em>General education, not individual medical advice or a treatment recommendation.</em></p>
    `,
  },
  "counting-migraine-days-vs-attacks-a-plain-english-walkthrough-with-a-sample-month": {
    title: "Migraine Days vs. Attacks: Count Both With a Sample Month",
    excerpt: "One migraine attack may span several calendar days. See how to record headache days, migraine-feature days and attack starts without double-counting.",
    editorial: {
      dateModified: "2026-12-27",
      exactTitle: true,
      author: { name: "MigraineCast", type: "Organization", url: "https://www.migrainecast.app" },
      cta: {"heading": "Record the observations, not just a count", "description": "Use MigraineCast to log familiar attack symptoms and timing between appointments. Discuss the right counting method with your clinician.", "label": "Download MigraineCast free for iPhone"},
    },
    content: `
    <p>A migraine that starts before bedtime and continues the next morning may span two calendar days, even if it is one continuous episode. Counting attack starts tells you something different from counting affected days. For a useful diary, record both without forcing them to be equal.</p>
    <p>For this example, a headache day means a calendar date with any headache, and a migraine-feature day means a date with the migraine features you are already tracking with your clinician. An attack start is the beginning of a distinct episode when that can reasonably be identified. These are practical diary labels, not diagnostic criteria. Agree on definitions with your clinician if your symptoms include aura without pain or frequent, continuous headache.</p>
    <h2>Follow this fictional 30-day calendar</h2>
    <p>Days 2–3: head pain with familiar migraine features starts at 8 pm on day 2 and continues until noon day 3. Day 8: a familiar migraine episode starts and resolves on the same date. Day 12: mild headache without the migraine features being tracked. Days 19–21: one continuous familiar event starts on day 19 and resolves on day 21. Day 24: no diary entry; mark as unknown. All other dates: explicitly recorded symptom-free.</p>
    <p class="sm:hidden text-sm">Swipe the table horizontally to see all columns.</p><div class="overflow-x-auto"><table class="min-w-[420px] text-text"><caption class="text-text font-medium">Fictional 30-day calendar: observed counts only</caption><thead><tr><th scope="col">Days</th><th scope="col">Headache days</th><th scope="col">Migraine-feature days</th><th scope="col">Observed starts</th></tr></thead><tbody><tr><th scope="row">2–3</th><td class="text-text">2</td><td class="text-text">2</td><td class="text-text">1</td></tr><tr><th scope="row">8</th><td class="text-text">1</td><td class="text-text">1</td><td class="text-text">1</td></tr><tr><th scope="row">12</th><td class="text-text">1</td><td class="text-text">0</td><td class="text-text">0</td></tr><tr><th scope="row">19–21</th><td class="text-text">3</td><td class="text-text">3</td><td class="text-text">1</td></tr><tr><th scope="row">24 (unknown)</th><td class="text-text">Unknown</td><td class="text-text">Unknown</td><td class="text-text">Unknown</td></tr><tr><th scope="row">Other 22 dates</th><td class="text-text">0</td><td class="text-text">0</td><td class="text-text">0</td></tr><tr><th scope="row">Observed totals</th><td class="text-text">7</td><td class="text-text">6</td><td class="text-text">3</td></tr></tbody></table></div>
    <p>Totals: 7 headache days; 6 migraine-feature days; 3 identified starts; 29 recorded days out of 30. These are observed totals, not a promise that nothing happened on day 24. If acute medication was taken on days 2 and 19, record two medication days separately. Never count multiple doses on the same calendar date as multiple medication days. This is a count of dates, not a recommendation about doses or frequency of treatment.</p>
    <h2>What if an episode never completely stops?</h2>
    <p>Record what happened on every date, including severity, symptoms and changes in function. If you cannot tell where an attack ends and another begins, mark the start/end uncertain and keep the daily record. The <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=24">International Headache Society’s classification (ICHD-3, section 1.3)</a> recognizes that counting individual episodes can be especially difficult in frequent or continuous headache. A day-by-day record can be more informative than a forced attack count. Your clinician can apply the correct clinical definitions, including for chronic migraine; self-counting alone does not establish a diagnosis.</p>
    <p>Seek emergency medical help for a severe sudden headache or new neurological symptoms such as weakness, trouble speaking or new vision loss. Do not rely on the count to decide whether concerning symptoms need attention. See <a href="https://www.nhs.uk/conditions/migraine/">NHS migraine guidance</a>.</p>
    <p>Use the MigraineCast diary to record symptoms and dates as they occur. If symptoms stop and later return, see the companion <a href="/blog/is-this-a-new-migraine-or-the-same-attack-returning-what-to-record">guide to recording recurrence</a> instead of deciding automatically that a new attack has begun. For longer-term charts, see our <a href="/blog/how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month">preventive treatment review</a>.</p>
    <p>Sources: <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=24">ICHD-3 chronic migraine</a> and <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=209">definition of terms</a>; <a href="https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853#page=7">NICE CG150 headache diary</a>; <a href="https://www.nhs.uk/conditions/migraine/">NHS migraine</a>.</p>
    <p><em>General education, not a diagnosis or individual treatment advice.</em></p>
    `,
  },
  "is-this-a-new-migraine-or-the-same-attack-returning-what-to-record": {
    title: "Is It a New Migraine Attack or the Same One Returning?",
    excerpt: "Learn what to log when migraine pain improves and later returns, including symptom-free intervals and uncertainty, for a clearer clinical discussion.",
    editorial: {
      dateModified: "2026-12-27",
      exactTitle: true,
      author: { name: "MigraineCast", type: "Organization", url: "https://www.migrainecast.app" },
      cta: {"heading": "Bring a clearer timeline to your clinician", "description": "Keep familiar attack timing and symptoms in MigraineCast. The diary cannot determine whether a returning symptom is safe or a separate attack.", "label": "Download MigraineCast free for iPhone"},
    },
    content: `
    <p>You feel relief after a migraine, then the familiar pain comes back later. It is natural to wonder whether this is a separate attack. A diary does not have to settle that question. A precise timeline can be more helpful than choosing an attack label before you know the answer.</p>
    <p>The <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=209">International Headache Society (ICHD-3 definition of terms)</a> notes that symptoms returning within 48 hours after successful relief with medication can reflect either a relapse or another attack. This is not a universal 48-hour cutoff for deciding what happened. It matters whether pain truly stopped, whether other symptoms continued, exactly when the symptoms returned, and whether the later episode was typical of your previous migraine.</p>
    <h2>Example: capture the interval rather than assume the answer</h2>
    <p>Monday 7 am: familiar headache with nausea begins. 9 am: Alex takes the acute treatment already prescribed by their clinician. 11 am: pain improves but never reaches zero; light sensitivity remains. 6 pm: pain worsens again. This is an observed worsening after partial relief, not a confidently identified new start.</p>
    <p>In another fictional scenario, Monday 11 am: Alex is pain-free and nausea resolves. Tuesday 8 am: familiar pain and nausea return. Log the pain-free interval, whether any other symptoms remained, and the return as separate observations. Do not label it automatically as a new attack or use the interval to decide whether to take another dose.</p>
    <h2>Five details to put in the diary</h2>
    <ol><li>When the first symptom began.</li><li>The time and degree of any relief.</li><li>Symptoms that persisted during relief.</li><li>Whether and when you were completely symptom-free.</li><li>The time and character of returning symptoms.</li></ol>
    <p>If you were asleep or unable to measure the interval, say so. Record medication taken as directed, without changing your regimen to test the pattern. With prolonged or frequently recurring migraine, a day count may still be useful even when attack boundaries are unclear.</p>
    <h2>When the returning symptoms need assessment</h2>
    <p>A severe headache that begins suddenly, new weakness, speech difficulty, new loss of vision, confusion or a seizure needs emergency assessment. Do not drive yourself in an emergency. A migraine-like episode lasting beyond 72 hours, aura lasting over an hour, or an attack during pregnancy or just after childbirth warrants urgent clinical advice. A marked change from your usual pattern also deserves medical review. Follow <a href="https://www.nhs.uk/conditions/migraine/">NHS migraine urgent and emergency guidance</a>. Do not wait for an app or diary to classify the episode before seeking help. If a treatment repeatedly gives relief followed by returning symptoms, discuss the timeline with the prescribing clinician rather than adjusting medication yourself.</p>
    <p>MigraineCast can help preserve the times and observations for your next conversation with a healthcare professional. Recording uncertain attack boundaries is useful information, not a mistake. See the separate <a href="/blog/counting-migraine-days-vs-attacks-a-plain-english-walkthrough-with-a-sample-month">migraine days versus attacks article</a> for calendar-day totals and the <a href="/blog/how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month">preventive treatment review</a> for longer-term comparison.</p>
    <p>Sources: <a href="https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=209">ICHD-3 definition of terms</a>; <a href="https://www.nhs.uk/conditions/migraine/">NHS migraine urgent and emergency guidance</a>.</p>
    <p><em>General education, not a diagnosis or advice on when to take medication.</em></p>
    `,
  },
};

export const supplementalPosts: BlogPost[] = topics.map((topic, index) => ({
  ...imageForCategory[topic.category],
  slug: slugify(topic.title),
  title: topic.title,
  excerpt: `A practical, evidence-aware guide to ${topic.title.toLowerCase()}, with a focus on what to track and what to discuss with a clinician.`,
  date: publicationDate(index),
  category: topic.category,
  content: bodyFor(topic),
  ...(slugify(topic.title) === "how-to-compare-two-months-of-migraine-records-when-you-missed-some-check-ins" ? missingDaysRevision : {}),
  ...diaryRevisions[slugify(topic.title)],
}));
