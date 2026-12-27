import Link from "next/link";
import type { SignupForm } from "@/lib/leadMagnetForms";

/** Hosted resource-request link only. No email input, inline form, embedded
 * third-party script, added tracking event or public PDF URL. */
export function BlogEmailSignup({ form }: { form: SignupForm }) {
  const id = "worksheet-signup";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-12 rounded-2xl border border-[#8b7cf6]/30 bg-[#f3efff] p-6 text-[#292562] sm:p-8"
    >
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6154d8]">
        Free printable &amp; fillable PDF
      </p>
      <h2 id={`${id}-title`} className="mb-3 text-2xl font-semibold">{form.title}</h2>
      <p className="mb-5 text-base leading-relaxed text-[#403b79]">{form.description}</p>

      <p id={`${id}-notice`} className="mb-5 text-sm leading-relaxed text-[#403b79]">
        Open the separate {form.providerName} request page to enter your email and confirm the request before downloading the PDF. This request is for delivery only; it does not subscribe you to promotional emails. Your completed worksheet stays with you; please do not send us your health information.{" "}
        <Link href="/privacy" className="underline">MigraineCast privacy policy</Link>{" · "}
        <a href={form.privacyUrl} rel="noreferrer noopener" className="underline">{form.providerName} privacy policy</a>.
      </p>
      <a
        href={form.hostedUrl}
        rel="noreferrer noopener"
        aria-describedby={`${id}-notice`}
        className="inline-flex cursor-pointer rounded-xl bg-[#4b3cc4] px-5 py-3 font-semibold text-white hover:bg-[#392ca5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6154d8]"
      >
        {form.button}
      </a>

    </section>
  );
}
