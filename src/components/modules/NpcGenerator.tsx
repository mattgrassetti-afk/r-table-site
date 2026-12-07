"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  History,
  Lock,
  RefreshCw,
  Sparkles,
  Unlock,
} from "lucide-react";
import { ArcaneCard } from "@/components/ui/ArcaneCard";
import { Button } from "@/components/ui/Button";

type SettingMode = "Fantasy" | "Sci-Fi" | "Science-Fantasy";

type FieldKey = "nome" | "archetipo" | "tratto" | "segreto" | "legame";

interface NpcProfile {
  nome: string;
  archetipo: string;
  tratto: string;
  segreto: string;
  legame: string;
  setting: SettingMode;
}

interface SettingPool {
  nome: string[];
  archetipo: string[];
  tratto: string[];
  segreto: string[];
  legame: string[];
}

const SETTINGS: SettingMode[] = ["Fantasy", "Sci-Fi", "Science-Fantasy"];

const POOLS: Record<SettingMode, SettingPool> = {
  Fantasy: {
    nome: [
      "Seraphina di Valmora",
      "Corrado l'Erbaiolo",
      "Aurelia Senzastella",
      "Malakor il Vetraio",
      "Isolde dei Ponti Alti",
      "Tiberio d'Ossidiana",
      "Vespera la Cantastorie",
      "Dario il Guardiano delle Lanterne",
    ],
    archetipo: [
      "Alchimista di corte caduta in disgrazia",
      "Cartografo di rovine sommerse",
      "Cavaliere errante legato a un giuramento spezzato",
      "Bibliotecaria di grimori proibiti",
      "Mercante di reliquie e specchi antichi",
      "Sacerdotessa dell'eclissi silenziosa",
      "Fabbro di lame incise con rune lunari",
    ],
    tratto: [
      "Le sue dita brillano leggermente di polvere dorata quando mente",
      "Porta un mantello ricamato con costellazioni che non appartengono a questo cielo",
      "Parla sempre a voce calma, accarezzando un medaglione d'argento incrinato",
      "Un occhio color ambra riflette la luce delle torce come quello di un gufo",
      "Annota ogni promessa ascoltata su piccole strisce di pergamena legate al polso",
      "Profuma di incenso secco, pioggia d'autunno e inchiostro vecchio",
    ],
    segreto: [
      "Custodisce una chiave capace di risvegliare una cripta sigillata da secoli",
      "Ha barattato un proprio ricordo d'infanzia con un'entità oltre il velo",
      "Sta cercando l'erede scomparso di una casata che tutti credono estinta",
      "Lavora segretamente per sabotare l'alleanza tra due città rivali",
      "La reliquia che vende è un falso: quella autentica è nascosta nel suo stivale",
      "Sogna ogni notte il volto di uno dei personaggi del gruppo",
    ],
    legame: [
      "Ha salvato un mentore del gruppo durante un'imboscata anni fa",
      "È l'unica persona nella regione in grado di tradurre un indizio in possesso dei PG",
      "Condivide lo stesso marchio arcano di uno degli avventurieri",
      "Deve un debito d'onore alla famiglia di un membro della compagnia",
      "Sta inseguendo la stessa reliquia che il gruppo è stato incaricato di recuperare",
    ],
  },
  "Sci-Fi": {
    nome: [
      "Comandante Nadia Solari",
      "Orione 'Scintilla' Valli",
      "Dott.ssa Lyra Chen",
      "Kaelen Serra",
      "Navigatore Tars-09",
      "Mira Novak",
      "Ingegnere Ettore Lodi",
      "Soraia delle Tre Lune",
    ],
    archetipo: [
      "Xeno-archeologa specializzata in portali spenti",
      "Pilota di rimorchiatori orbitali nella cintura esterna",
      "Mediatrice della Gilda dei Mercanti Stellari",
      "Analista di segnali radio provenienti dallo spazio profondo",
      "Medico di bordo su una nave ospedale di frontiera",
      "Contrabbandiere di mappe iperspaziali non registrate",
      "Custode del giardino idroponico di una stazione generazionale",
    ],
    tratto: [
      "Indossa un visore olografico graffiato che proietta orbite sul suo viso",
      "Batte sempre due volte le nocche sulla paratia prima di superare un portello",
      "Tiene appesa al collo una bussola magnetica terrestre vecchia di secoli",
      "Ha una voce pacata e radiofonica anche nel mezzo di un'allerta decompressione",
      "I suoi guanti da lavoro recano i sigilli di sette stazioni orbitali diverse",
      "Beve tè alle erbe sintetiche da una tazza metallica ammaccata",
    ],
    segreto: [
      "Ha nascosto nella propria cabina la scatola nera di una nave dichiarata dispersa",
      "Il suo contratto di navigazione è stato firmato da una corporazione fantasma",
      "Riceve periodicamente una trasmissione codificata che nessuno altro può udire",
      "Vuole attraversare il portale proibito per ritrovare sua sorella",
      "Sa che la stazione su cui si trovano i PG sta lentamente uscendo dall'orbita stabile",
      "Ha modificato in segreto la rotta dell'ultima spedizione",
    ],
    legame: [
      "Ha riparato i motori della nave del gruppo quando erano alla deriva",
      "È l'unico sopravvissuto dell'equipaggio precedente sul settore esplorato dai PG",
      "Possiede il codice di attracco necessario per entrare nella prossima stazione",
      "Un membro dell'equipaggio ha già volato al suo fianco in una missione finita male",
      "Sta cercando un passaggio clandestino proprio verso la destinazione dei PG",
    ],
  },
  "Science-Fantasy": {
    nome: [
      "Aurelio dei Venti d'Etere",
      "Vespera l'Astrolaba",
      "Caelum di Aethelgard",
      "Saffira dei Quarzi",
      "Elio il Tessitore d'Orbite",
      "Nyx della Cittadella Sospesa",
      "Dorian il Crononauta",
      "Selene dei Velieri Solari",
    ],
    archetipo: [
      "Timoniera di velieri solari tra isole fluttuanti",
      "Incantatore di macchine celesti dell'era dimenticata",
      "Sacerdotessa-ingegnera di un osservatorio planare",
      "Cacciatrice di comete e frammenti di stella caduta",
      "Archivista di memorie incise nel cristallo vivente",
      "Diplomatico delle Correnti Astrali",
      "Artigiana di bussole che puntano verso altri piani",
    ],
    tratto: [
      "Un piccolo anello d'ottone levita costantemente attorno al suo polso sinistro",
      "I suoi occhi riflettono leggere venature ciano quando attiva un artefatto",
      "Porta un mantello leggero tessuto con fibre fotoluminescenti",
      "Riesce a sentire il ronzio dei motori eterei anche dietro pareti di pietra",
      "Parla delle stelle come se fossero vecchie conoscenze con un carattere preciso",
      "Disegna costellazioni nell'aria con una stilo di luce dorata mentre riflette",
    ],
    segreto: [
      "Custodisce una tavola incompleta dell'Atlante Astrale che cambia forma all'alba",
      "Proviene da un'isola fluttuante scomparsa dalle mappe da tre generazioni",
      "Il cristallo nel suo bastone contiene la coscienza addormentata di un antico pilota",
      "Sta cercando di chiudere una faglia planare che ha aperto per errore",
      "Ha stretto un patto con gli architetti delle macchine celesti per salvare la sua città",
      "Riconosce la firma energetica di un artefatto trasportato dal gruppo",
    ],
    legame: [
      "Ha tracciato la rotta sicura che ha permesso al gruppo di raggiungere l'arcipelago",
      "Cerca un equipaggio fidato per raggiungere un osservatorio alla deriva nella nebbia",
      "Uno dei PG porta un amuleto forgiato nella sua stessa bottega",
      "Ha condiviso un rifugio durante una tempesta d'etere con un membro del gruppo",
      "È il rivale amichevole di un personaggio nella corsa alla prossima rovina celeste",
    ],
  },
};

const FIELD_DEFS: { key: FieldKey; label: string; roman: string }[] = [
  { key: "nome", label: "Nome", roman: "I" },
  { key: "archetipo", label: "Archetipo / Ruolo", roman: "II" },
  { key: "tratto", label: "Tratto Memorabile", roman: "III" },
  { key: "segreto", label: "Segreto o Obiettivo", roman: "IV" },
  { key: "legame", label: "Legame con la Compagnia", roman: "V" },
];

function pickRandom<T>(list: T[], current?: T): T {
  if (list.length <= 1) return list[0];
  const candidates =
    current !== undefined ? list.filter((item) => item !== current) : list;
  const source = candidates.length > 0 ? candidates : list;
  return source[Math.floor(Math.random() * source.length)];
}

const INITIAL_NPC: NpcProfile = {
  nome: "Vespera l'Astrolaba",
  archetipo: "Timoniera di velieri solari tra isole fluttuanti",
  tratto: "Un piccolo anello d'ottone levita costantemente attorno al suo polso sinistro",
  segreto: "Custodisce una tavola incompleta dell'Atlante Astrale che cambia forma all'alba",
  legame: "Ha tracciato la rotta sicura che ha permesso al gruppo di raggiungere l'arcipelago",
  setting: "Science-Fantasy",
};

function buildMarkdown(npc: NpcProfile): string {
  return [
    `### ${npc.nome}`,
    `- **Ambientazione:** ${npc.setting}`,
    `- **Archetipo / Ruolo:** ${npc.archetipo}`,
    `- **Tratto memorabile:** ${npc.tratto}`,
    `- **Segreto o Obiettivo:** ${npc.segreto}`,
    `- **Legame:** ${npc.legame}`,
    "",
    "_Evocato con la Fucina R-Table — Generatore PNG Rapidi_",
  ].join("\n");
}

export function NpcGenerator() {
  const [setting, setSetting] = useState<SettingMode>("Science-Fantasy");
  const [npc, setNpc] = useState<NpcProfile>(INITIAL_NPC);
  const [rollCount, setRollCount] = useState(0);
  const [locked, setLocked] = useState<Record<FieldKey, boolean>>({
    nome: false,
    archetipo: false,
    tratto: false,
    segreto: false,
    legame: false,
  });
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<NpcProfile[]>([INITIAL_NPC]);

  const generateNpc = (targetSetting: SettingMode = setting) => {
    const pool = POOLS[targetSetting];
    const nextNpc: NpcProfile = {
      nome: locked.nome ? npc.nome : pickRandom(pool.nome, npc.nome),
      archetipo: locked.archetipo
        ? npc.archetipo
        : pickRandom(pool.archetipo, npc.archetipo),
      tratto: locked.tratto ? npc.tratto : pickRandom(pool.tratto, npc.tratto),
      segreto: locked.segreto
        ? npc.segreto
        : pickRandom(pool.segreto, npc.segreto),
      legame: locked.legame ? npc.legame : pickRandom(pool.legame, npc.legame),
      setting: targetSetting,
    };
    setNpc(nextNpc);
    setRollCount((c) => c + 1);
    setHistory((prev) => [nextNpc, ...prev].slice(0, 5));
    setCopied(false);
  };

  const handleSelectSetting = (nextSetting: SettingMode) => {
    setSetting(nextSetting);
    generateNpc(nextSetting);
  };

  const rerollField = (field: FieldKey) => {
    if (locked[field]) return;
    const pool = POOLS[setting];
    const nextValue = pickRandom(pool[field], npc[field]);
    setNpc((prev) => ({ ...prev, [field]: nextValue, setting }));
    setRollCount((c) => c + 1);
    setCopied(false);
  };

  const toggleLock = (field: FieldKey) => {
    setLocked((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const unlockAll = () => {
    setLocked({
      nome: false,
      archetipo: false,
      tratto: false,
      segreto: false,
      legame: false,
    });
  };

  const copyMarkdown = async () => {
    const md = buildMarkdown(npc);
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = md;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const lockedCount = Object.values(locked).filter(Boolean).length;

  return (
    <ArcaneCard interactive={false} padding="none" className="overflow-hidden">
      {/* Top Bar: Setting Selector */}
      <div className="border-b border-border-celestial bg-bg-panel/60 px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <p className="astral-label text-accent-aether">
            Fucina Interattiva · Generatore PNG
          </p>
          <p className="text-sm text-text-mist">
            Scegli l&apos;ambientazione del tuo tavolo, blocca i tratti che preferisci
            e rigenera il personaggio.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-border-celestial bg-bg-void/70 p-1.5"
          role="tablist"
          aria-label="Selettore ambientazione"
        >
          {SETTINGS.map((mode) => {
            const active = setting === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectSetting(mode)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-all cursor-pointer ${
                  active
                    ? "bg-accent-gold text-bg-void font-display font-semibold shadow-[0_0_16px_rgba(226,179,84,0.3)]"
                    : "text-text-mist hover:text-text-starlight hover:bg-bg-panel/80"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 md:p-8 space-y-7">
        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => generateNpc(setting)}>
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              Evoca Nuovo PNG
            </Button>

            <Button variant="secondary" onClick={copyMarkdown}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent-aether" strokeWidth={1.75} />
                  <span>Copiato in Markdown!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  <span>Copia in Markdown</span>
                </>
              )}
            </Button>
          </div>

          {lockedCount > 0 && (
            <button
              type="button"
              onClick={unlockAll}
              className="inline-flex items-center gap-1.5 astral-label text-accent-gold hover:text-text-starlight transition-colors cursor-pointer"
            >
              <Unlock className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Sblocca tutto ({lockedCount})</span>
            </button>
          )}
        </div>

        {/* 5 Character Attributes */}
        <div className="space-y-3.5">
          {FIELD_DEFS.map(({ key, label, roman }) => {
            const isLocked = locked[key];
            return (
              <div
                key={key}
                className={`rounded-xl border p-4 sm:p-5 transition-all duration-200 ${
                  isLocked
                    ? "border-accent-gold/65 bg-bg-panel/90 shadow-[0_0_18px_rgba(226,179,84,0.1)]"
                    : "border-border-celestial/80 bg-bg-void/55 hover:border-border-celestial"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-xs text-accent-gold">
                        {roman}.
                      </span>
                      <span className="astral-label text-text-mist">
                        {label}
                      </span>
                      {isLocked && (
                        <span className="astral-label rounded-full border border-accent-gold/45 bg-accent-gold/12 px-2 py-0.5 text-[10px] text-accent-gold">
                          Sigillato
                        </span>
                      )}
                    </div>

                    <motion.p
                      key={`${key}-${npc[key]}-${rollCount}`}
                      initial={{ opacity: 0.35, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={
                        key === "nome"
                          ? "font-display text-2xl sm:text-3xl font-semibold text-gold-gradient tracking-[0.03em]"
                          : "text-base text-text-starlight leading-relaxed"
                      }
                    >
                      {npc[key]}
                    </motion.p>
                  </div>

                  {/* Per-field Lock & Reroll Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => rerollField(key)}
                      disabled={isLocked}
                      aria-label={`Rigenera ${label}`}
                      title={
                        isLocked
                          ? `Sblocca ${label} per rigenerare`
                          : `Rigenera solo ${label}`
                      }
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                        isLocked
                          ? "border-border-celestial/40 bg-bg-void/40 text-text-mist/30 cursor-not-allowed"
                          : "border-border-celestial bg-bg-panel/70 text-text-starlight hover:border-accent-aether hover:text-accent-aether cursor-pointer"
                      }`}
                    >
                      <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleLock(key)}
                      aria-pressed={isLocked}
                      aria-label={isLocked ? `Sblocca ${label}` : `Blocca ${label}`}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                        isLocked
                          ? "border-accent-gold bg-accent-gold/18 text-accent-gold"
                          : "border-border-celestial bg-bg-panel/70 text-text-mist hover:border-accent-gold/60 hover:text-text-starlight"
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      ) : (
                        <Unlock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      )}
                      <span className="hidden sm:inline">
                        {isLocked ? "Bloccato" : "Blocca"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Panel: Formatted Export Preview + Recent Invocations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 border-t border-border-celestial/70">
          <div className="lg:col-span-7 space-y-2.5">
            <span className="astral-label text-accent-aether block">
              Scheda Pronta per i Tuoi Appunti (Markdown)
            </span>
            <div className="rounded-xl border border-border-celestial/80 bg-bg-void/70 p-4 text-sm text-text-mist whitespace-pre-wrap leading-relaxed">
              {buildMarkdown(npc)}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2 astral-label text-accent-gold">
              <History className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Ultimi Personaggi Evocati ({history.length})</span>
            </div>
            <ul className="space-y-2">
              {history.map((item, idx) => {
                const isCurrent =
                  item.nome === npc.nome && item.archetipo === npc.archetipo;
                return (
                  <li key={`${item.nome}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setNpc(item);
                        setSetting(item.setting);
                        setCopied(false);
                      }}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                        isCurrent
                          ? "border-accent-gold/60 bg-bg-panel text-text-starlight"
                          : "border-border-celestial/70 bg-bg-void/50 text-text-mist hover:border-accent-aether/50 hover:text-text-starlight"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-medium text-text-starlight truncate">
                          {item.nome}
                        </span>
                        <span className="astral-label text-[9px] text-accent-aether shrink-0">
                          {item.setting}
                        </span>
                      </div>
                      <span className="block text-xs text-text-mist truncate mt-0.5">
                        {item.archetipo}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </ArcaneCard>
  );
}
