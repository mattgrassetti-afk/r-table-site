import campaignsRaw from "@/data/campaigns.json";
import toolsRaw from "@/data/tools.json";
import projectsRaw from "@/data/projects.json";
import type {
  Campaign,
  ToolItem,
  ProjectsData,
  CollectiveMember,
} from "@/types/content";

export const campaigns: Campaign[] = campaignsRaw as Campaign[];
export const tools: ToolItem[] = toolsRaw as ToolItem[];
export const projectsData: ProjectsData = projectsRaw as ProjectsData;

export function getCampaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getFeaturedTools(): ToolItem[] {
  return tools.filter((t) => t.featured);
}

export function getToolsForCampaign(campaignSlug: string): ToolItem[] {
  return tools.filter((t) => t.relatedCampaignSlug === campaignSlug);
}

export function getLatestEpisode() {
  const allEpisodes = campaigns.flatMap((campaign) =>
    campaign.episodes.map((ep) => ({
      ...ep,
      campaignSlug: campaign.slug,
      campaignTitle: campaign.title,
      chronicleNumber: campaign.chronicleNumber,
      system: campaign.system,
      atmosphere: campaign.atmosphere,
    }))
  );

  allEpisodes.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return allEpisodes[0];
}

export const collectiveMembers: CollectiveMember[] = [
  {
    id: "marco-bellini",
    constellation: "Prima Stella",
    name: "Marco Bellini",
    tableRole: "Game Master & Architetto di Mondi",
    specialties: ["Dark Fantasy", "Regia Actual Play", "Worldbuilding"],
    bio: "Intreccia cronache corali e ambientazioni dense di mistero. Cura la direzione creativa delle campagne YouTube e guida il playtest della linea editoriale di R-Table.",
  },
  {
    id: "elena-gatti",
    constellation: "Seconda Stella",
    name: "Elena Gatti",
    tableRole: "Direttrice Editoriale & Facilitatrice",
    specialties: ["Science-Fantasy", "Scuole & Biblioteche", "Editing Narrativo"],
    bio: "Trasforma le intuizioni nate al tavolo in volumi curati e laboratori educativi. Porta in ogni storia ritmo, cura umana e attenzione ai protocolli di sicurezza.",
  },
  {
    id: "davide-neri",
    constellation: "Terza Stella",
    name: "Davide Neri",
    tableRole: "Artigiano della Fucina & Sound Designer",
    specialties: ["Space Opera", "Strumenti Interattivi", "Paesaggi Sonori"],
    bio: "Forgia gli strumenti web gratuiti di R-Table e scolpisce le atmosfere sonore delle nostre puntate. Ama la fantascienza misteriosa e le interfacce che spariscono davanti alla storia.",
  },
  {
    id: "chiara-ferraro",
    constellation: "Quarta Stella",
    name: "Chiara Ferraro",
    tableRole: "Art Director & Cartografa Astrale",
    specialties: ["Illustrazione Editoriale", "Mappe & Schede", "Impaginazione"],
    bio: "Disegna le mappe, gli emblemi e l'identità visiva di R-Table, fondendo l'eleganza dei vecchi atlanti celesti con la pulizia della grafica contemporanea.",
  },
];
