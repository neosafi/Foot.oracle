import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact FOOT.ORACLE and follow the project for football analysis updates.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="pt-[68px]">
      <article className="container-shell max-w-[820px] py-16 lg:py-24">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--gold)]">Contact</p>
        <h1 className="display text-5xl lg:text-7xl">Get in touch</h1>
        <div className="mt-10 border border-white/10 bg-[var(--surface)] p-6 sm:p-8">
          <p className="text-sm leading-7 text-[var(--muted)]">
            For general updates and football analysis, reach the project through its official Instagram channel.
            Privacy or data-subject requests should be sent using the contact channel configured by the deployed operator.
          </p>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex h-12 items-center justify-center gap-2 border border-[var(--green)]/30 text-xs font-black uppercase tracking-[0.12em] text-[var(--green)]"
          >
            <Camera size={16} /> Instagram
          </a>
        </div>
      </article>
    </main>
  );
}
