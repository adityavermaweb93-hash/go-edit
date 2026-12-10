export type DesignStatus = "DRAFT" | "SAVED" | "TRASH";

export type TemplateCategoryGroup =
  | "Church Programmes"
  | "Conferences"
  | "Church Events"
  | "Other Designs";

export interface DesignDimensionPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  label: string;
  orientation: "Portrait" | "Landscape" | "Square";
  description: string;
}

export interface GoEditTemplate {
  id: string;
  name: string;
  group: TemplateCategoryGroup;
  category: string;
  width: number;
  height: number;
  orientation: "Portrait" | "Landscape" | "Square";
  dimensionLabel: string;
  popular?: boolean;
  featured?: boolean;
  accentColor: string;
  bgColor: string;
  tags: string[];
  canvasJson: Record<string, unknown>;
}

export interface GoEditDesignRecord {
  id: string;
  title: string;
  category: string;
  templateId?: string | null;
  width: number;
  height: number;
  dimensionLabel: string;
  canvasJson: string; // JSON stringified Fabric canvas
  thumbnail?: string | null;
  status: DesignStatus;
  isFavourite: boolean;
  folderId?: string | null;
  lastEditedAt: string;
  trashedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GoEditFolderRecord {
  id: string;
  name: string;
  color: string;
  createdAt: string;
  _count?: { designs: number };
}

export interface GoEditAssetRecord {
  id: string;
  name: string;
  assetType: "PHOTO" | "LOGO" | "BACKGROUND" | "ELEMENT";
  mimeType: string;
  dataUrl: string;
  width?: number | null;
  height?: number | null;
  createdAt: string;
}

export interface GoEditUserProfile {
  id: string;
  name: string;
  email: string;
  role?: "ADMIN" | "EDITOR" | "USER" | string;
  churchName?: string | null;
  avatarUrl?: string | null;
  createdAt?: string;
}

export interface GoEditSiteSettingsData {
  id: string;
  appName: string;
  tagline: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  accentColor: string;
  accentBright: string;
  announcementBar?: string | null;
  allowGuestMode: boolean;
  allowSignup: boolean;
}

export const DIMENSION_PRESETS: DesignDimensionPreset[] = [
  {
    id: "a4-portrait",
    name: "A4 Portrait",
    width: 794,
    height: 1123,
    label: "A4 Portrait (794 × 1123)",
    orientation: "Portrait",
    description: "Standard church programme & bulletin",
  },
  {
    id: "a4-landscape",
    name: "A4 Landscape",
    width: 1123,
    height: 794,
    label: "A4 Landscape (1123 × 794)",
    orientation: "Landscape",
    description: "Folded programme & certificate",
  },
  {
    id: "a5-portrait",
    name: "A5",
    width: 559,
    height: 794,
    label: "A5 (559 × 794)",
    orientation: "Portrait",
    description: "Compact handout & invitation card",
  },
  {
    id: "a3-portrait",
    name: "A3",
    width: 1123,
    height: 1587,
    label: "A3 (1123 × 1587)",
    orientation: "Portrait",
    description: "Large church noticeboard poster",
  },
  {
    id: "square-post",
    name: "Square Social Media Post",
    width: 1080,
    height: 1080,
    label: "Square (1080 × 1080)",
    orientation: "Square",
    description: "Instagram, Facebook & WhatsApp",
  },
  {
    id: "instagram-story",
    name: "Instagram Story",
    width: 1080,
    height: 1920,
    label: "Story (1080 × 1920)",
    orientation: "Portrait",
    description: "Vertical status & story flyer",
  },
  {
    id: "portrait-poster",
    name: "Portrait Poster",
    width: 900,
    height: 1200,
    label: "Portrait Poster (900 × 1200)",
    orientation: "Portrait",
    description: "Conference & revival flyer",
  },
  {
    id: "landscape-poster",
    name: "Landscape Poster",
    width: 1200,
    height: 900,
    label: "Landscape Poster (1200 × 900)",
    orientation: "Landscape",
    description: "Projector & screen announcement",
  },
  {
    id: "youtube-thumbnail",
    name: "YouTube Thumbnail",
    width: 1280,
    height: 720,
    label: "YouTube (1280 × 720)",
    orientation: "Landscape",
    description: "Livestream & sermon video cover",
  },
  {
    id: "youtube-banner",
    name: "YouTube Channel Banner",
    width: 2560,
    height: 1440,
    label: "YouTube Banner (2560 × 1440)",
    orientation: "Landscape",
    description: "Channel art & ministry header",
  },
  {
    id: "facebook-post",
    name: "Facebook Post",
    width: 1200,
    height: 630,
    label: "Facebook Post (1200 × 630)",
    orientation: "Landscape",
    description: "Shared link & announcement graphic",
  },
  {
    id: "facebook-cover",
    name: "Facebook Cover",
    width: 820,
    height: 312,
    label: "Facebook Cover (820 × 312)",
    orientation: "Landscape",
    description: "Page header banner",
  },
  {
    id: "church-programme",
    name: "Church Programme",
    width: 794,
    height: 1123,
    label: "Church Programme (794 × 1123)",
    orientation: "Portrait",
    description: "Order of service & bulletin",
  },
  {
    id: "event-flyer",
    name: "Event Flyer",
    width: 1080,
    height: 1350,
    label: "Event Flyer (1080 × 1350)",
    orientation: "Portrait",
    description: "4:5 vertical event & social flyer",
  },
  {
    id: "invitation-card",
    name: "Invitation Card",
    width: 1050,
    height: 1500,
    label: "Invitation Card (1050 × 1500)",
    orientation: "Portrait",
    description: "5×7 print-ready invitation",
  },
  {
    id: "business-card",
    name: "Business Card",
    width: 1050,
    height: 600,
    label: "Business Card (1050 × 600)",
    orientation: "Landscape",
    description: "Standard 3.5×2 in contact card",
  },
  {
    id: "certificate",
    name: "Certificate",
    width: 1400,
    height: 990,
    label: "Certificate (1400 × 990)",
    orientation: "Landscape",
    description: "Award, baptism & appreciation",
  },
];
