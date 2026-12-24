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
    author: { name: "Thierry De Belder", type: "Person", role: "creator of MigraineCast" },
    aiDisclosure: "Written with AI assistance; not medically reviewed.",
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

export const supplementalPosts: BlogPost[] = topics.map((topic, index) => ({
  ...imageForCategory[topic.category],
  slug: slugify(topic.title),
  title: topic.title,
  excerpt: `A practical, evidence-aware guide to ${topic.title.toLowerCase()}, with a focus on what to track and what to discuss with a clinician.`,
  date: publicationDate(index),
  category: topic.category,
  content: bodyFor(topic),
  ...(slugify(topic.title) === "how-to-compare-two-months-of-migraine-records-when-you-missed-some-check-ins" ? missingDaysRevision : {}),
}));
