import campaignsRaw from "@/data/campaigns.json";
import toolsRaw from "@/data/tools.json";
import projectsRaw from "@/data/projects.json";
import type {
  Campaign,
  ToolItem,
  ProjectItem,
  CollectiveMember,
} from "@/types/content";

export const campaigns: Campaign[] = campaignsRaw as Campaign[];
export const tools: ToolItem[] = toolsRaw as ToolItem[];
export const projects: ProjectItem[] = projectsRaw as ProjectItem[];

export function getCampaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

export function getEpisodeFromCampaign(campaignSlug: string, episodeNumber: number) {
  const campaign = getCampaignBySlug(campaignSlug);
  if (!campaign) return undefined;
  const episode = campaign.episodes.find((ep) => ep.number === episodeNumber);
  if (!episode) return undefined;
  return { campaign, episode };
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

export function getProjectById(id: string): ProjectItem | undefined {
  return projects.find((p) => p.id === id);
}

export function getFeaturedProjects(): ProjectItem[] {
  return projects.filter((p) => p.featured);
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
    tableRole: "Game Master & Narratore",
    specialties: ["Dark Fantasy", "Regia Actual Play", "Worldbuilding"],
    bio: "Intreccia cronache corali e ambientazioni dense di mistero. Cura la direzione narrativa delle campagne su YouTube e guida il playtest dei moduli originali R-Table.",
  },
  {
    id: "elena-gatti",
    constellation: "Seconda Stella",
    name: "Elena Gatti",
    tableRole: "Game Design & Facilitazione",
    specialties: ["Science-Fantasy", "Sistemi Leggeri", "Ritmo al Tavolo"],
    bio: "Trasforma le intuizioni nate in sessione in regole essenziali e avventure pronte da giocare, mettendo sempre al centro l'ascolto e il divertimento al tavolo.",
  },
  {
    id: "davide-neri",
    constellation: "Terza Stella",
    name: "Davide Neri",
    tableRole: "Artigiano della Fucina & Sound Design",
    specialties: ["Space Opera", "Strumenti Interattivi", "Paesaggi Sonori"],
    bio: "Sviluppa gli strumenti web gratuiti della Fucina e scolpisce le atmosfere sonore delle puntate. Ama le interfacce semplici che spariscono davanti alla storia.",
  },
  {
    id: "chiara-ferraro",
    constellation: "Quarta Stella",
    name: "Chiara Ferraro",
    tableRole: "Art Direction & Visual Design",
    specialties: ["Illustrazione", "Mappe & Schede", "Grafica di Tavolo"],
    bio: "Disegna le mappe, gli emblemi e l'identità visiva di R-Table, unendo il fascino degli atlanti fantastici alla chiarezza necessaria per giocare subito.",
  },
];
