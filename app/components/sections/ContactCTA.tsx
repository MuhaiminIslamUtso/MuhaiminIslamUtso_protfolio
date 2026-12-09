import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-14 sm:py-20 bg-[#102330]" aria-labelledby="contact-cta-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-14 h-14 rounded-xl bg-[#142A38] border border-[#AAB7A6]/25 flex items-center justify-center mx-auto mb-6">
          <Mail size={26} className="text-[#F0EED9]" />
        </div>

        <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
          <span aria-hidden="true">{"// "}</span>get in touch
        </p>
        <h2
          id="contact-cta-heading"
          className="text-3xl sm:text-4xl font-bold text-[#F0EED9] mb-4"
        >
          Let&apos;s Connect
        </h2>
        <p className="text-[#AAB7A6] text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          Have a question, an opportunity, or just want to say hello?
          I&apos;m open to conversations about projects, collaborations, or software engineering.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3 bg-[#F0EED9] text-[#091722] rounded-lg hover:bg-[#AAB7A6] transition-colors font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102330]"
        >
          Contact Me
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
