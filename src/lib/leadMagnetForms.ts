type FormCopy = { title: string; description: string; button: string };
export type WorksheetSignup = FormCopy & {
  kind: "worksheet"; providerName: string; hostedUrl: string; privacyUrl: string;
};
export type SignupForm = WorksheetSignup;
// Public, owner-approved Kit form. Verified confirmation email and exact PDF
// download end-to-end before publication. No credentials or private asset URLs.
const verifiedPostdromeForm: Readonly<Record<string, string | undefined>> = {
  MIGRAINECAST_POSTDROME_FORM_ENABLED: "1",
  MIGRAINECAST_POSTDROME_KIT_FORM_ID: "10389420",
  MIGRAINECAST_POSTDROME_KIT_HOSTED_URL: "https://winning-composer-9545.kit.com/dfaa8f1882",
};
export function getPostdromeSignup(slug: string, locale: string, env: Readonly<Record<string, string | undefined>> = verifiedPostdromeForm): WorksheetSignup | null {
  if (slug !== "postdrome-migraine-hangover" || locale !== "en" || env.MIGRAINECAST_POSTDROME_FORM_ENABLED !== "1") return null;
  const id = env.MIGRAINECAST_POSTDROME_KIT_FORM_ID?.trim();
  const hosted = env.MIGRAINECAST_POSTDROME_KIT_HOSTED_URL?.trim();
  // Never reuse the existing perfume form or accept arbitrary external destinations.
  if (!id || !/^[1-9]\d{5,11}$/.test(id) || id === "10385085" || !hosted) return null;
  try {
    const url = new URL(hosted);
    if (url.protocol !== "https:" || !/^[a-z0-9-]+\.kit\.com$/.test(url.hostname)
      || url.username || url.password || url.port || url.search || url.hash
      || !/^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)
      || url.href.replace(/\/$/, "") === "https://winning-composer-9545.kit.com/62ef10e313") return null;
    return {
      kind: "worksheet", providerName: "Kit",
      title: "Get your free postdrome recovery planner",
      description: "Plan gently after head pain eases, track three check-ins, and note what you can postpone.",
      button: "Send me the planner",
      hostedUrl: url.href, privacyUrl: "https://kit.com/privacy",
    };
  } catch { return null; }
}
