export type CampaignStatus = "In corso" | "Conclusa" | "In arrivo";

export interface EpisodeMoment {
  time?: string;
  title: string;
  description: string;
}

export interface EpisodeCharacter {
  name: string;
  role: string;
}

export interface Episode {
  number: number;
  title: string;
  videoId: string;
  duration: string;
  publishedAt: string;
  summary: string;
  synopsisLong: string;
  keyMoments: EpisodeMoment[];
  locations: string[];
  charactersInScene: EpisodeCharacter[];
  tableNotes: string;
}

export interface CastMember {
  name: string;
  role: string;
  character?: string;
}

export interface Campaign {
  slug: string;
  chronicleNumber: string;
  title: string;
  subtitle: string;
  status: CampaignStatus;
  atmosphere: string;
  system: string;
  genre: string;
  episodesCount: number;
  coverImage: string;
  aura: "gold" | "aether" | "arcane";
  synopsis: string;
  themes: string[];
  cast: CastMember[];
  episodes: Episode[];
  featured?: boolean;
}

export type ToolFormat = "Web Tool" | "PDF / Scheda" | "Tabella / Oracolo";
export type ToolType = "interactive" | "download";
export type ToolIconName =
  | "sparkles"
  | "compass"
  | "orbit"
  | "scroll"
  | "gem"
  | "shield";

export interface ToolItem {
  slug: string;
  sigil: ToolIconName;
  title: string;
  shortDescription: string;
  description: string;
  format: ToolFormat;
  type: ToolType;
  version: string;
  system: string;
  credits: string;
  featured: boolean;
  relatedCampaignSlug: string;
  downloadFileName?: string;
  fileSize?: string;
  includedContents?: string[];
  sessionGuide: string[];
  tags: string[];
}

export type ProjectPhase =
  | "Ideazione"
  | "Playtest al Tavolo"
  | "In Produzione"
  | "Attivo";

export interface ProjectRoadmapStep {
  phase: string;
  title: string;
  status: "completata" | "in_corso" | "prossima";
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  emblem: string;
  category: string;
  title: string;
  format: string;
  phase: ProjectPhase;
  progress: number;
  targetRelease: string;
  system: string;
  aura: "gold" | "aether" | "arcane";
  featured: boolean;
  summary: string;
  longDescription: string;
  highlights: string[];
  roadmap: ProjectRoadmapStep[];
  specs: ProjectSpec[];
}

export interface CollectiveMember {
  id: string;
  constellation: string;
  name: string;
  tableRole: string;
  specialties: string[];
  bio: string;
}
