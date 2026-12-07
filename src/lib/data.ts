import campaignsRaw from "@/data/campaigns.json";
import campaignTaxonomyRaw from "@/data/campaign-taxonomy.json";
import toolsRaw from "@/data/tools.json";
import projectsRaw from "@/data/projects.json";
import tavolaRaw from "@/data/tavola.json";
import type {
  Campaign,
  CampaignTaxonomy,
  ToolItem,
  ProjectItem,
  CollectiveMember,
  TavolaContent,
} from "@/types/content";

export const allCampaigns: Campaign[] = campaignsRaw as Campaign[];
export const allTools: ToolItem[] = toolsRaw as ToolItem[];
export const allProjects: ProjectItem[] = projectsRaw as ProjectItem[];

export const campaignTaxonomy: CampaignTaxonomy =
  campaignTaxonomyRaw as CampaignTaxonomy;
export const tavola: TavolaContent = tavolaRaw as TavolaContent;
export const collectiveMembers: CollectiveMember[] = tavola.members;

// Public views omit drafts (campaigns/episodes/tools/projects marked draft: true)
export const campaigns: Campaign[] = allCampaigns
  .filter((c) => !c.draft)
  .map((c) => {
    const visibleEpisodes = (c.episodes || []).filter((ep) => !ep.draft);
    const hasDraftEpisodes = visibleEpisodes.length !== (c.episodes || []).length;
    return {
      ...c,
      episodes: visibleEpisodes,
      episodesCount: hasDraftEpisodes ? visibleEpisodes.length : c.episodesCount,
    };
  });

export const tools: ToolItem[] = allTools.filter((t) => !t.draft);
export const projects: ProjectItem[] = allProjects.filter((p) => !p.draft);

export function getCampaignBySlug(slug: string): Campaign | undefined {
  return campaigns.find((c) => c.slug === slug);
}

export function getEpisodeFromCampaign(
  campaignSlug: string,
  episodeNumber: number
) {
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
