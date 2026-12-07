"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Download, Send, Sparkles } from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Button } from "@/components/ui/Button";

const REQUEST_TYPES = [
  "Collaborazione Creativa",
  "Scuole & Progetti Educativi",
  "Editoria & Commerciale",
  "Altro",
] as const;

type RequestType = (typeof REQUEST_TYPES)[number];

export function PressKitPanel() {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <ArcaneCard interactive={false} aura="gold" padding="md" className="space-y-6">
      <div className="flex items-center justify-between border-b border-border-celestial/70 pb-4">
        <span className="astral-label text-accent-gold">
          Press Kit R-Table
        </span>
        <span className="text-xs text-text-mist">Edizione 2026</span>
      </div>

      <p className="text-sm text-text-mist leading-relaxed">
        Dossier completo dedicato a festival, scuole, case editrici e stampa:
        emblemi vettoriali, fotografie del tavolo, biografie del collettivo e
        numeri del progetto.
      </p>

      <dl className="grid grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
          <dt className="astral-label text-[10px] text-text-mist/80">
            Cronache Video
          </dt>
          <dd className="font-display text-xl font-semibold text-accent-gold mt-1">
            3 Stagioni
          </dd>
        </div>
        <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
          <dt className="astral-label text-[10px] text-text-mist/80">
            Fucina Gratuita
          </dt>
          <dd className="font-display text-xl font-semibold text-accent-aether mt-1">
            6 Strumenti
          </dd>
        </div>
        <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
          <dt className="astral-label text-[10px] text-text-mist/80">
            Orizzonti
          </dt>
          <dd className="text-sm font-medium text-text-starlight mt-1">
            Editoria &amp; Scuole
          </dd>
        </div>
        <div className="rounded-xl border border-border-celestial/80 bg-bg-void/60 p-3.5">
          <dt className="astral-label text-[10px] text-text-mist/80">
            Scrivici
          </dt>
          <dd className="text-sm font-medium text-text-starlight mt-1">
            tavola@r-table.it
          </dd>
        </div>
      </dl>

      <Button
        variant="secondary"
        className="w-full"
        onClick={() => {
          setDownloaded(true);
          window.setTimeout(() => setDownloaded(false), 3800);
        }}
      >
        {downloaded ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-accent-aether" strokeWidth={1.5} />
            <span>Press Kit preparato (Archivio segnaposto)</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4" strokeWidth={1.5} />
            <span>Scarica Press Kit R-Table</span>
          </>
        )}
      </Button>
    </ArcaneCard>
  );
}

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
        <div
          role="status"
          className="space-y-4"
        >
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
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="space-y-2.5">
          <span className="astral-label text-accent-aether block">
            Tipo di richiesta
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {REQUEST_TYPES.map((type) => {
              const active = requestType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRequestType(type)}
                  className={`rounded-lg border px-4 py-2.5 text-left text-xs font-medium tracking-[0.04em] transition-all cursor-pointer ${
                    active
                      ? "border-accent-gold bg-accent-gold/18 text-accent-gold shadow-[0_0_14px_rgba(226,179,84,0.16)]"
                      : "border-border-celestial bg-bg-void/55 text-text-mist hover:border-accent-aether/55 hover:text-text-starlight"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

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
              placeholder="nome@ente.it"
              className="w-full rounded-lg border border-border-celestial bg-bg-panel/80 px-4 py-3 text-sm text-text-starlight placeholder:text-text-mist/60 focus:border-accent-aether focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="collective-org"
            className="astral-label text-text-starlight/90 block"
          >
            Scuola, Biblioteca, Casa Editrice o Realtà (opzionale)
          </label>
          <input
            id="collective-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Es. Liceo Classico, Festival del Gioco, Biblioteca Civica..."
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
            placeholder="Raccontaci il progetto, il periodo o l'idea che vorresti realizzare insieme a R-Table..."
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
      </form>
    </ArcaneCard>
  );
}
