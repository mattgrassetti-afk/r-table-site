export type CampaignStatus = "In corso" | "Conclusa";

export interface Episode {
  number: number;
  title: string;
  videoId: string;
  duration: string;
  publishedAt: string;
  summary: string;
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

export type PublicationPhase = "Ideazione" | "Playtest al Tavolo" | "Edizione";

export interface PublicationProject {
  id: string;
  emblem: string;
  title: string;
  format: string;
  phase: PublicationPhase;
  progress: number;
  targetRelease: string;
  system: string;
  summary: string;
  highlights: string[];
}

export interface EducationalPath {
  id: string;
  emblem: string;
  title: string;
  category: string;
  audience: string;
  approach: string;
  duration: string;
  summary: string;
  outcomes: string[];
}

export interface ProjectsData {
  publications: PublicationProject[];
  educational: EducationalPath[];
}

export interface CollectiveMember {
  id: string;
  constellation: string;
  name: string;
  tableRole: string;
  specialties: string[];
  bio: string;
}
