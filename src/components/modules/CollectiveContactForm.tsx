"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  MessageSquare,
  Mic,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Button } from "@/components/ui/Button";

const REQUEST_TYPES = [
  {
    id: "Collaborazione Creativa",
    label: "Collaborazione Creativa",
    description:
      "Illustrazioni, musiche, co-design di strumenti per la Fucina o progetti narrativi condivisi.",
    icon: Sparkles,
  },
  {
    id: "Ospitata / Actual Play",
    label: "Ospitata / Actual Play",
    description:
      "Partecipazione a puntate, one-shot speciali su YouTube o incroci tra tavoli e creator.",
    icon: Mic,
  },
  {
    id: "Eventi & Tavoli dal Vivo",
    label: "Eventi & Tavoli dal Vivo",
    description:
      "Fiere ludiche, serate community, sessioni dimostrative e one-shot dal vivo o su Discord.",
    icon: Users,
  },
  {
    id: "Altro",
    label: "Altro",
    description:
      "Domande generali, idee fuori dagli schemi o proposte su misura per la Tavola.",
    icon: MessageSquare,
  },
] as const;

type RequestType = (typeof REQUEST_TYPES)[number]["id"];

export function CollectiveContactForm() {
  const [requestType, setRequestType] = useState<RequestType>(
    "Collaborazione Creativa"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    requestType: RequestType;
  } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Inserisci il tuo nome per firmare il messaggio.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Inserisci un indirizzo email valido.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Raccontaci in qualche riga il tuo progetto o la tua idea.");
      return;
    }

    setError(null);
    setSubmitted({ name: name.trim(), requestType });
    setName("");
    setEmail("");
    setOrganization("");
    setMessage("");
  };

  if (submitted) {
    return (
      <ArcaneCard interactive={false} aura="aether" padding="lg" className="space-y-5">
        <div role="status" className="space-y-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-aether/55 bg-accent-aether/15 text-accent-aether">
            <Sparkles className="h-5 w-5" strokeWidth={1.5} />
          </div>

          <div className="space-y-2">
            <p className="astral-label text-accent-aether">
              Messaggio Consegnato alla Tavola
            </p>
            <h3 className="font-display text-2xl text-text-starlight">
              Grazie per averci scritto, {submitted.name}.
            </h3>
            <p className="text-sm sm:text-base text-text-mist leading-relaxed max-w-[56ch]">
              La tua richiesta nella sezione{" "}
              <strong className="text-accent-gold">{submitted.requestType}</strong>{" "}
              è stata registrata. Ti risponderemo al più presto direttamente dal
              collettivo R-Table.
            </p>
          </div>

          <Button variant="secondary" onClick={() => setSubmitted(null)}>
            Scrivi un nuovo messaggio
          </Button>
        </div>
      </ArcaneCard>
    );
  }

  return (
    <ArcaneCard interactive={false} padding="lg">
      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* Enlarged Request Type Selector Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div className="space-y-1">
              <span className="astral-label text-accent-aether block">
                Tipo di richiesta
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-text-starlight">
                Di cosa vuoi parlare con la Tavola?
              </h3>
            </div>
            <span className="text-xs text-text-mist">
              Seleziona una categoria
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REQUEST_TYPES.map((type) => {
              const active = requestType === type.id;
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRequestType(type.id)}
                  className={`group relative flex items-start gap-4 rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                    active
                      ? "border-accent-gold bg-accent-gold/14 shadow-[0_0_24px_rgba(226,179,84,0.18)]"
                      : "border-border-celestial bg-bg-void/55 hover:border-accent-aether/55 hover:bg-bg-panel/60"
                  }`}
                >
                  <div
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      active
                        ? "border-accent-gold/70 bg-accent-gold/20 text-accent-gold"
                        : "border-border-celestial bg-bg-nebula text-accent-aether group-hover:border-accent-aether/50"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5 pr-6">
                    <p
                      className={`font-display text-base sm:text-lg font-semibold leading-snug ${
                        active ? "text-accent-gold" : "text-text-starlight"
                      }`}
                    >
                      {type.label}
                    </p>
                    <p className="text-xs sm:text-sm text-text-mist leading-relaxed">
                      {type.description}
                    </p>
                  </div>

                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-gold text-bg-void"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border-celestial/70 pt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="collective-name"
                className="astral-label text-text-starlight/90 block"
              >
                Nome e Cognome *
              </label>
              <input
                id="collective-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Es. Laura Conti"
                className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/60 focus:border-accent-aether focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="collective-email"
                className="astral-label text-text-starlight/90 block"
              >
                Indirizzo Email *
              </label>
              <input
                id="collective-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@esempio.it"
                className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/60 focus:border-accent-aether focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="collective-org"
              className="astral-label text-text-starlight/90 block"
            >
              Progetto, Canale o Realtà (opzionale)
            </label>
            <input
              id="collective-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Es. Canale YouTube, Associazione Ludica, Evento..."
              className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/60 focus:border-accent-aether focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="collective-message"
              className="astral-label text-text-starlight/90 block"
            >
              Il tuo messaggio *
            </label>
            <textarea
              id="collective-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Raccontaci l'idea, il periodo o la proposta che vorresti realizzare insieme a R-Table..."
              className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/60 focus:border-accent-aether focus:outline-none transition-colors resize-y"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-accent-gold/50 bg-accent-gold/10 px-4 py-2.5 text-xs text-[#FDE68A]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
            <p className="text-xs text-text-mist/80">
              Rispondiamo personalmente a ogni richiesta entro 48 ore.
            </p>
            <Button type="submit" variant="primary" size="md">
              <Send className="h-4 w-4" strokeWidth={1.5} />
              <span>Invia alla Tavola</span>
            </Button>
          </div>
        </div>
      </form>
    </ArcaneCard>
  );
}
