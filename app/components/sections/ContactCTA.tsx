import { Mail, ArrowRight } from "lucide-react";
import ScrollReveal from "@/app/components/common/ScrollReveal";
import LiquidGlassButton from "@/app/components/common/LiquidGlassButton";

export default function ContactCTA() {
  return (
    <section className="py-14 sm:py-20 bg-[#102330]" aria-labelledby="contact-cta-heading">
      <ScrollReveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#142A38]/80 border border-[#AAB7A6]/25 flex items-center justify-center mx-auto mb-6 shadow-[inset_0_1px_0_rgba(240,238,217,0.14)]">
          <Mail size={24} className="text-[#F0EED9]" />
        </div>

        <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
          <span aria-hidden="true">{"// "}</span>get in touch
        </p>
        <h2
          id="contact-cta-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F0EED9] mb-4"
        >
          Let&apos;s Connect
        </h2>
        <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          Have a question, an opportunity, or just want to say hello?
          I&apos;m open to conversations about projects, collaborations, or software engineering.
        </p>

        <LiquidGlassButton href="/contact" variant="primary" size="lg" className="px-8">
          <span>Contact Me</span>
          <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </LiquidGlassButton>
      </ScrollReveal>
    </section>
  );
}
