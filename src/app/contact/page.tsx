import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & DMCA",
  description: "Contact Kippo for support, partnerships, or DMCA requests.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6 sm:p-8">
      <h1 className="text-2xl font-black text-white sm:text-3xl">
        Contact &amp; DMCA
      </h1>
      <p className="text-sm leading-relaxed text-slate-200">
        Have a question, game submission, or copyright/DMCA takedown request?
        Reach out to our team and we will respond promptly.
      </p>
      <div className="rounded-xl border border-white/10 bg-[#071330] p-4 text-sm text-slate-200">
        <p>
          <strong>Email:</strong>{" "}
          <span className="text-sky-300">support@kippo.example.com</span>
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Update this address in <code>src/app/contact/page.tsx</code> before
          deploying to production.
        </p>
      </div>
    </article>
  );
}
