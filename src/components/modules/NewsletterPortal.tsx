"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Button } from "@/components/ui/Button";

export function NewsletterPortal() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Inserisci il tuo indirizzo email per ricevere i dispacci.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Controlla il formato dell'indirizzo email (es. nome@dominio.it).");
      return;
    }

    setError(null);
    setConfirmedEmail(trimmed);
    setEmail("");
  };

  return (
    <section
      aria-labelledby="chiamata-tavola-heading"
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
            <span>Chiamata alla Tavola</span>
          </div>

          <h2
            id="chiamata-tavola-heading"
            className="text-gold-gradient mx-auto max-w-xl"
          >
            Resta in Orbita con R-Table
          </h2>

          <p className="mx-auto max-w-[54ch] text-sm sm:text-base text-text-mist leading-relaxed">
            Un dispaccio mensile curato con i nuovi strumenti gratuiti della
            Fucina, l&apos;avanzamento dei nostri volumi editoriali e gli inviti
            ai playtest aperti.
          </p>

          {confirmedEmail ? (
            <div
              role="status"
              className="mx-auto max-w-md rounded-xl border border-accent-aether/50 bg-accent-aether/10 p-5 space-y-2.5"
            >
              <div className="flex items-center justify-center gap-2 text-accent-aether font-medium">
                <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                <span>Iscrizione confermata</span>
              </div>
              <p className="text-sm text-text-starlight/90">
                Abbiamo registrato{" "}
                <strong className="text-accent-gold">{confirmedEmail}</strong>{" "}
                nel registro dell&apos;Atlante Astrale di R-Table.
              </p>
              <button
                type="button"
                onClick={() => setConfirmedEmail(null)}
                className="astral-label text-text-mist hover:text-text-starlight underline cursor-pointer pt-1"
              >
                Registra un altro indirizzo
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto max-w-lg pt-2 space-y-3"
            >
              <label htmlFor="astral-newsletter-email" className="sr-only">
                Indirizzo email
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="astral-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="il.tuo.nome@esempio.it"
                  aria-invalid={error ? "true" : "false"}
                  aria-describedby={error ? "astral-newsletter-error" : undefined}
                  className="flex-1 rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/65 focus:border-accent-aether focus:outline-none transition-colors"
                />
                <Button type="submit" variant="primary" size="md">
                  <span>Unisciti</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
              {error ? (
                <p
                  id="astral-newsletter-error"
                  role="alert"
                  className="text-xs text-[#FDBA74]"
                >
                  {error}
                </p>
              ) : (
                <p className="text-xs text-text-mist/75">
                  Nessuna spam. Solo storie, strumenti e notizie dal tavolo.
                </p>
              )}
            </form>
          )}
        </div>
      </ArcaneCard>
    </section>
  );
}
