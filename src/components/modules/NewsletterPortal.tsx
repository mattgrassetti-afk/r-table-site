import { Sparkles } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { SocialButtons } from "@/components/ui/SocialLinks";

export function NewsletterPortal() {
  return (
    <section
      aria-labelledby="seguici-contribuisci-heading"
      className="relative mx-auto max-w-4xl"
    >
      <ArcaneCard
        aura="gold"
        interactive={false}
        padding="lg"
        className="text-center overflow-hidden"
      >
        {/* Soft Internal Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(226, 179, 84, 0.12), rgba(56, 214, 196, 0.05) 55%, transparent 78%)",
          }}
        />

        <div className="relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 astral-label text-accent-aether">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Siediti Intorno al Tavolo</span>
          </div>

          <h2
            id="seguici-contribuisci-heading"
            className="text-gold-gradient mx-auto max-w-xl"
          >
            Seguici &amp; Contribuisci
          </h2>

          <p className="mx-auto max-w-[56ch] text-sm sm:text-base text-text-mist leading-relaxed">
            Scopri il dietro le quinte su Instagram, guarda tutte le nostre
            campagne su YouTube e aiutaci a far crescere strumenti e nuove
            storie su Tipeee.
          </p>

          <SocialButtons variant="portal" />
        </div>
      </ArcaneCard>
    </section>
  );
}
