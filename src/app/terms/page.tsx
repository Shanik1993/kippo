import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for using Kippo.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6 sm:p-8">
      <h1 className="text-2xl font-black text-white sm:text-3xl">
        Terms of Service
      </h1>
      <p className="text-sm leading-relaxed text-slate-200">
        By accessing Kippo, you agree to use the website for personal,
        non-commercial entertainment in compliance with applicable laws.
      </p>
      <h2 className="pt-2 text-lg font-bold text-white">
        Intellectual Property
      </h2>
      <p className="text-sm leading-relaxed text-slate-200">
        All embedded third-party games remain the property of their respective
        developers and publishers and are displayed under partner distribution
        agreements or open-source licenses.
      </p>
    </article>
  );
}
