import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "FOOT.ORACLE privacy policy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="pt-[68px]">
      <article className="container-shell max-w-[820px] py-16 lg:py-24">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--green)]">Legal / 01</p>
        <h1 className="display text-5xl lg:text-7xl">Privacy policy</h1>
        <div className="mt-10 space-y-6 text-sm leading-7 text-[var(--muted)]">
          <p>This preliminary policy describes how FOOT.ORACLE may handle information as the platform develops.</p>
          <h2 className="text-base font-bold text-white">Information collection</h2>
          <p>The public website should collect only the information necessary to operate, secure and improve the service. API keys and private credentials must remain on the server.</p>
          <h2 className="text-base font-bold text-white">Analytics and cookies</h2>
          <p>No tracking technology is enabled by default in this implementation. Any future analytics integration should include appropriate consent, retention and opt-out controls.</p>
          <h2 className="text-base font-bold text-white">External links</h2>
          <p>The Instagram link directs visitors to a third-party platform governed by its own privacy policy.</p>
          <h2 className="text-base font-bold text-white">Future integrations</h2>
          <p>Football providers, Supabase authentication and analytics must disclose their data use and keep private credentials exclusively on the server.</p>
        </div>
      </article>
    </main>
  );
}
