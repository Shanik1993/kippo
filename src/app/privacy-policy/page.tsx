import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and cookie disclosures for Kippo.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6 sm:p-8">
      <h1 className="text-2xl font-black text-white sm:text-3xl">
        Privacy Policy
      </h1>
      <p className="text-sm leading-relaxed text-slate-200">
        This Privacy Policy explains how Kippo handles information when
        you visit and play games on our website.
      </p>
      <h2 className="pt-2 text-lg font-bold text-white">
        Advertising &amp; Cookies (Google AdSense)
      </h2>
      <p className="text-sm leading-relaxed text-slate-200">
        We use third-party advertising partners, including Google AdSense, to
        serve ads when you visit our website. Google and its partners may use
        cookies to serve ads based on your prior visits to this website or
        other websites. You may opt out of personalized advertising by visiting
        Google&apos;s Ads Settings.
      </p>
      <h2 className="pt-2 text-lg font-bold text-white">
        Third-Party Game Embeds
      </h2>
      <p className="text-sm leading-relaxed text-slate-200">
        Some games are embedded from third-party HTML5 game distribution
        networks. Those providers may collect technical usage data or store
        local game progress in your browser according to their own privacy
        policies.
      </p>
    </article>
  );
}
