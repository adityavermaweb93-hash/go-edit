export interface VectorElementItem {
  id: string;
  name: string;
  group: "Shapes" | "Lines" | "Floral" | "Christian" | "Borders" | "Icons";
  kind: "rect" | "roundedRect" | "circle" | "triangle" | "line" | "path";
  path?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  width?: number;
  height?: number;
}

export const VECTOR_ELEMENTS: VectorElementItem[] = [
  // Shapes
  {
    id: "shape-rect",
    name: "Rectangle",
    group: "Shapes",
    kind: "rect",
    fill: "#14181F",
    width: 180,
    height: 120,
  },
  {
    id: "shape-rounded",
    name: "Rounded Card",
    group: "Shapes",
    kind: "roundedRect",
    fill: "#84CC16",
    width: 200,
    height: 130,
  },
  {
    id: "shape-circle",
    name: "Circle",
    group: "Shapes",
    kind: "circle",
    fill: "#D4A843",
    width: 140,
    height: 140,
  },
  {
    id: "shape-triangle",
    name: "Triangle",
    group: "Shapes",
    kind: "triangle",
    fill: "#1E2430",
    width: 140,
    height: 130,
  },
  {
    id: "shape-star",
    name: "Starburst",
    group: "Shapes",
    kind: "path",
    path: "M 50 0 L 61 35 L 98 35 L 68 57 L 79 91 L 50 70 L 21 91 L 32 57 L 2 35 L 39 35 Z",
    fill: "#D4A843",
  },
  {
    id: "shape-diamond",
    name: "Diamond",
    group: "Shapes",
    kind: "path",
    path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
    fill: "#84CC16",
  },
  {
    id: "shape-hexagon",
    name: "Hexagon",
    group: "Shapes",
    kind: "path",
    path: "M 50 5 L 92 27 L 92 73 L 50 95 L 8 73 L 8 27 Z",
    fill: "#14181F",
  },
  {
    id: "shape-pentagon",
    name: "Pentagon",
    group: "Shapes",
    kind: "path",
    path: "M 50 6 L 94 38 L 77 90 L 23 90 L 6 38 Z",
    fill: "#334155",
  },
  {
    id: "shape-arch",
    name: "Arch Block",
    group: "Shapes",
    kind: "path",
    path: "M 15 95 V 45 A 35 35 0 0 1 85 45 V 95 Z",
    fill: "#E2D5B5",
  },
  {
    id: "shape-pill",
    name: "Pill Badge",
    group: "Shapes",
    kind: "roundedRect",
    fill: "#A3E635",
    width: 220,
    height: 64,
  },
  {
    id: "shape-ribbon",
    name: "Ribbon Banner",
    group: "Shapes",
    kind: "path",
    path: "M 5 25 H 95 L 82 50 L 95 75 H 5 L 18 50 Z",
    fill: "#D4A843",
  },
  {
    id: "shape-sparkle",
    name: "Sparkle",
    group: "Shapes",
    kind: "path",
    path: "M 50 4 C 54 36, 64 46, 96 50 C 64 54, 54 64, 50 96 C 46 64, 36 54, 4 50 C 36 46, 46 36, 50 4 Z",
    fill: "#D4A843",
  },
  {
    id: "shape-heart",
    name: "Heart",
    group: "Shapes",
    kind: "path",
    path: "M 50 86 C 50 86, 12 60, 12 34 C 12 20, 24 12, 36 12 C 44 12, 48 18, 50 22 C 52 18, 56 12, 64 12 C 76 12, 88 20, 88 34 C 88 60, 50 86, 50 86 Z",
    fill: "#E11D48",
  },
  {
    id: "shape-shield",
    name: "Shield",
    group: "Shapes",
    kind: "path",
    path: "M 50 8 L 86 22 V 50 C 86 72, 68 86, 50 94 C 32 86, 14 72, 14 50 V 22 Z",
    fill: "#1E2430",
  },
  // Lines
  {
    id: "line-solid",
    name: "Clean Divider",
    group: "Lines",
    kind: "line",
    stroke: "#14181F",
    strokeWidth: 3,
    width: 320,
  },
  {
    id: "line-gold",
    name: "Gold Hairline",
    group: "Lines",
    kind: "line",
    stroke: "#D4A843",
    strokeWidth: 2,
    width: 320,
  },
  {
    id: "line-accent",
    name: "Lime Accent Bar",
    group: "Lines",
    kind: "rect",
    fill: "#A3E635",
    width: 140,
    height: 10,
  },
  {
    id: "line-double",
    name: "Double Rule",
    group: "Lines",
    kind: "path",
    path: "M 5 42 H 95 V 46 H 5 Z M 5 54 H 95 V 58 H 5 Z",
    fill: "#D4A843",
  },
  {
    id: "line-flourish",
    name: "Ornate Divider",
    group: "Lines",
    kind: "path",
    path: "M 5 48 H 38 L 50 36 L 62 48 H 95 V 52 H 62 L 50 64 L 38 52 H 5 Z",
    fill: "#B8860B",
  },
  {
    id: "line-dots",
    name: "Three Dots",
    group: "Lines",
    kind: "path",
    path: "M 22 44 A 6 6 0 1 1 21.9 44 Z M 50 44 A 6 6 0 1 1 49.9 44 Z M 78 44 A 6 6 0 1 1 77.9 44 Z",
    fill: "#14181F",
  },
  // Floral & Botanical
  {
    id: "floral-branch",
    name: "Olive Branch",
    group: "Floral",
    kind: "path",
    path: "M10 90 C30 70, 50 40, 90 10 C75 25, 65 45, 55 60 M35 65 C25 55, 22 45, 30 35 C38 42, 42 52, 35 65 Z M55 45 C45 35, 44 22, 54 15 C62 24, 62 36, 55 45 Z M62 58 C72 52, 84 54, 88 64 C78 68, 68 65, 62 58 Z",
    fill: "#8B9A6B",
  },
  {
    id: "floral-leaf",
    name: "Botanical Leaf",
    group: "Floral",
    kind: "path",
    path: "M50 5 C75 20, 90 50, 50 95 C10 50, 25 20, 50 5 Z",
    fill: "#A3B18A",
  },
  {
    id: "floral-bloom",
    name: "Floral Emblem",
    group: "Floral",
    kind: "path",
    path: "M50 15 C60 5, 75 15, 65 30 C82 28, 88 46, 72 54 C85 66, 72 84, 56 72 C52 90, 34 88, 36 70 C18 76, 12 58, 28 48 C14 38, 24 20, 40 28 C40 12, 46 12, 50 15 Z",
    fill: "#C9A96E",
  },
  {
    id: "floral-lily",
    name: "Easter Lily",
    group: "Floral",
    kind: "path",
    path: "M 50 10 C 65 25, 70 45, 50 65 C 30 45, 35 25, 50 10 Z M 20 35 C 38 35, 48 48, 48 68 C 30 62, 18 50, 20 35 Z M 80 35 C 82 50, 70 62, 52 68 C 52 48, 62 35, 80 35 Z M 46 66 H 54 V 92 H 46 Z",
    fill: "#D4A843",
  },
  {
    id: "floral-wheat",
    name: "Harvest Wheat",
    group: "Floral",
    kind: "path",
    path: "M 48 14 L 52 14 L 52 92 L 48 92 Z M 32 28 C 40 24, 48 30, 48 40 C 38 40, 32 34, 32 28 Z M 68 28 C 68 34, 62 40, 52 40 C 52 30, 60 24, 68 28 Z M 30 48 C 38 44, 48 50, 48 60 C 38 60, 30 54, 30 48 Z M 70 48 C 70 54, 62 60, 52 60 C 52 50, 62 44, 70 48 Z",
    fill: "#C49A45",
  },
  {
    id: "floral-rosette",
    name: "Garden Rosette",
    group: "Floral",
    kind: "path",
    path: "M 50 18 A 14 14 0 1 1 50 46 A 14 14 0 1 1 50 18 Z M 22 44 A 14 14 0 1 1 50 44 A 14 14 0 1 1 22 44 Z M 50 44 A 14 14 0 1 1 78 44 A 14 14 0 1 1 50 44 Z M 36 62 A 14 14 0 1 1 64 62 A 14 14 0 1 1 36 62 Z",
    fill: "#BE185D",
  },
  // Christian Symbols
  {
    id: "christian-cross",
    name: "Classic Cross",
    group: "Christian",
    kind: "path",
    path: "M42 5 H58 V35 H85 V50 H58 V95 H42 V50 H15 V35 H42 Z",
    fill: "#D4A843",
  },
  {
    id: "christian-slim-cross",
    name: "Minimal Cross",
    group: "Christian",
    kind: "path",
    path: "M46 5 H54 V32 H80 V40 H54 V95 H46 V40 H20 V32 H46 Z",
    fill: "#14181F",
  },
  {
    id: "christian-calvary",
    name: "Calvary Cross",
    group: "Christian",
    kind: "path",
    path: "M45 6 H55 V30 H76 V40 H55 V76 H72 V84 H84 V94 H16 V84 H28 V76 H45 V40 H24 V30 H45 Z",
    fill: "#991B1B",
  },
  {
    id: "christian-dove",
    name: "Peace Dove",
    group: "Christian",
    kind: "path",
    path: "M88 28 C74 28, 64 36, 56 44 C48 26, 30 14, 14 18 C24 28, 28 42, 34 52 C22 56, 12 66, 10 78 C24 74, 36 72, 46 72 C52 82, 66 86, 78 80 C70 72, 68 60, 74 50 C80 42, 86 36, 88 28 Z",
    fill: "#D4A843",
  },
  {
    id: "christian-crown",
    name: "Crown of Glory",
    group: "Christian",
    kind: "path",
    path: "M10 75 L18 30 L38 52 L50 22 L62 52 L82 30 L90 75 Z M10 80 H90 V88 H10 Z",
    fill: "#D4A843",
  },
  {
    id: "christian-bible",
    name: "Open Scripture",
    group: "Christian",
    kind: "path",
    path: "M10 22 C28 16, 44 20, 50 28 C56 20, 72 16, 90 22 V78 C72 72, 56 76, 50 84 C44 76, 28 72, 10 78 Z",
    fill: "#1E2430",
  },
  {
    id: "christian-ichthys",
    name: "Ichthys Fish",
    group: "Christian",
    kind: "path",
    path: "M 10 50 C 30 22, 62 22, 88 50 C 62 78, 30 78, 10 50 Z M 22 50 C 38 36, 56 36, 74 50 C 56 64, 38 64, 22 50 Z",
    fill: "#0284C7",
  },
  {
    id: "christian-flame",
    name: "Spirit Flame",
    group: "Christian",
    kind: "path",
    path: "M 52 8 C 68 28, 82 44, 76 66 C 72 82, 60 92, 48 92 C 32 92, 22 78, 24 60 C 26 44, 40 34, 42 20 C 48 28, 52 34, 52 8 Z",
    fill: "#EF4444",
  },
  {
    id: "christian-chalice",
    name: "Communion Cup",
    group: "Christian",
    kind: "path",
    path: "M 26 16 H 74 V 34 C 74 50, 60 58, 54 60 V 80 H 70 V 88 H 30 V 80 H 46 V 60 C 40 58, 26 50, 26 34 Z",
    fill: "#991B1B",
  },
  {
    id: "christian-church",
    name: "Church Steeple",
    group: "Christian",
    kind: "path",
    path: "M 48 6 H 52 V 16 H 60 V 20 H 52 V 28 L 70 46 V 88 H 30 V 46 L 48 28 V 20 H 40 V 16 H 48 Z M 44 62 H 56 V 88 H 44 Z",
    fill: "#14181F",
  },
  {
    id: "christian-sunburst",
    name: "Glory Rays",
    group: "Christian",
    kind: "path",
    path: "M 50 6 L 55 34 L 78 16 L 64 40 L 92 42 L 66 54 L 86 76 L 58 64 L 54 94 L 46 64 L 18 80 L 34 54 L 8 44 L 36 40 L 20 16 L 45 34 Z",
    fill: "#F59E0B",
  },
  // Borders & Frames
  {
    id: "border-gold",
    name: "Gold Frame",
    group: "Borders",
    kind: "rect",
    fill: "transparent",
    stroke: "#D4A843",
    strokeWidth: 4,
    width: 340,
    height: 440,
  },
  {
    id: "border-lime",
    name: "Lime Frame",
    group: "Borders",
    kind: "rect",
    fill: "transparent",
    stroke: "#A3E635",
    strokeWidth: 6,
    width: 340,
    height: 340,
  },
  {
    id: "border-circle",
    name: "Circle Frame",
    group: "Borders",
    kind: "circle",
    fill: "transparent",
    stroke: "#D4A843",
    strokeWidth: 4,
    width: 240,
    height: 240,
  },
  {
    id: "border-charcoal",
    name: "Dark Frame",
    group: "Borders",
    kind: "rect",
    fill: "transparent",
    stroke: "#14181F",
    strokeWidth: 6,
    width: 360,
    height: 480,
  },
  {
    id: "border-rounded-gold",
    name: "Soft Gold Card",
    group: "Borders",
    kind: "roundedRect",
    fill: "transparent",
    stroke: "#D4A843",
    strokeWidth: 3,
    width: 360,
    height: 240,
  },
  {
    id: "border-arch",
    name: "Arch Window",
    group: "Borders",
    kind: "path",
    path: "M 15 95 V 45 A 35 35 0 0 1 85 45 V 95 H 79 V 45 A 29 29 0 0 0 21 45 V 95 Z",
    fill: "#D4A843",
  },
  // Icons
  {
    id: "icon-calendar",
    name: "Date / Calendar",
    group: "Icons",
    kind: "path",
    path: "M 18 22 H 30 V 14 H 38 V 22 H 62 V 14 H 70 V 22 H 82 V 86 H 18 Z M 26 38 V 78 H 74 V 38 Z",
    fill: "#14181F",
  },
  {
    id: "icon-clock",
    name: "Service Time",
    group: "Icons",
    kind: "path",
    path: "M 50 12 A 38 38 0 1 0 50.1 12 Z M 46 28 H 54 V 50 L 68 60 L 63 66 L 46 54 Z",
    fill: "#84CC16",
  },
  {
    id: "icon-location",
    name: "Venue Pin",
    group: "Icons",
    kind: "path",
    path: "M 50 10 C 32 10, 20 22, 20 40 C 20 62, 50 92, 50 92 C 50 92, 80 62, 80 40 C 80 22, 68 10, 50 10 Z M 50 50 A 10 10 0 1 1 50 30 A 10 10 0 1 1 50 50 Z",
    fill: "#14181F",
  },
  {
    id: "icon-music",
    name: "Worship Note",
    group: "Icons",
    kind: "path",
    path: "M 36 74 A 12 12 0 1 1 36 50 V 20 L 76 12 V 66 A 12 12 0 1 1 68 55 V 26 L 44 31 V 74 Z",
    fill: "#A3E635",
  },
  {
    id: "icon-mic",
    name: "Speaker Mic",
    group: "Icons",
    kind: "path",
    path: "M 50 12 A 14 14 0 0 0 36 26 V 48 A 14 14 0 0 0 64 48 V 26 A 14 14 0 0 0 50 12 Z M 26 48 H 32 A 18 18 0 0 0 68 48 H 74 A 24 24 0 0 1 54 71 V 84 H 66 V 90 H 34 V 84 H 46 V 71 A 24 24 0 0 1 26 48 Z",
    fill: "#1E2430",
  },
  {
    id: "icon-megaphone",
    name: "Announcement",
    group: "Icons",
    kind: "path",
    path: "M 16 40 H 34 L 74 20 V 80 L 34 60 H 16 Z M 24 62 L 32 84 H 42 L 34 62 Z",
    fill: "#D4A843",
  },
];

export const BIBLE_VERSE_PRESETS = [
  {
    id: "psalm-23",
    reference: "Psalm 23:1",
    text: "“The Lord is my shepherd; I shall not want.”\n— Psalm 23:1",
  },
  {
    id: "jer-29-11",
    reference: "Jeremiah 29:11",
    text: "“For I know the plans I have for you,” declares the Lord, “plans to prosper you and not to harm you, plans to give you hope and a future.”\n— Jeremiah 29:11",
  },
  {
    id: "phil-4-13",
    reference: "Philippians 4:13",
    text: "“I can do all things through Christ who strengthens me.”\n— Philippians 4:13",
  },
  {
    id: "isa-40-31",
    reference: "Isaiah 40:31",
    text: "“But those who hope in the Lord will renew their strength. They will soar on wings like eagles.”\n— Isaiah 40:31",
  },
  {
    id: "matt-18-20",
    reference: "Matthew 18:20",
    text: "“For where two or three gather in my name, there am I with them.”\n— Matthew 18:20",
  },
];

export interface BackgroundPreset {
  id: string;
  name: string;
  group: "Solid" | "Paper" | "Dark" | "Gradient" | "Abstract";
  color: string;
  gradient?: {
    from: string;
    to: string;
  };
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  { id: "bg-white", name: "Pure White", group: "Solid", color: "#FFFFFF" },
  { id: "bg-cream", name: "Warm Cream", group: "Paper", color: "#FAF6EE" },
  { id: "bg-ivory", name: "Soft Ivory", group: "Paper", color: "#F5EFE6" },
  { id: "bg-linen", name: "Linen Grey", group: "Paper", color: "#EFECE6" },
  { id: "bg-blush", name: "Blush Rose", group: "Solid", color: "#FDF2F4" },
  { id: "bg-sage", name: "Soft Sage", group: "Solid", color: "#F1F5EE" },
  { id: "bg-navy", name: "Sanctuary Navy", group: "Dark", color: "#0F172A" },
  { id: "bg-black", name: "Matte Black", group: "Dark", color: "#0B0E11" },
  { id: "bg-charcoal", name: "Deep Charcoal", group: "Dark", color: "#181C24" },
  { id: "bg-burgundy", name: "Royal Burgundy", group: "Dark", color: "#3B0D16" },
  {
    id: "bg-grad-gold",
    name: "Sunrise Gold",
    group: "Gradient",
    color: "#FDF6E7",
    gradient: { from: "#FFFDF8", to: "#F3E3C3" },
  },
  {
    id: "bg-grad-midnight",
    name: "Midnight Worship",
    group: "Gradient",
    color: "#0B1021",
    gradient: { from: "#0B1021", to: "#1E1B4B" },
  },
  {
    id: "bg-grad-lime",
    name: "Electric Dark",
    group: "Abstract",
    color: "#090D12",
    gradient: { from: "#090D12", to: "#1A2616" },
  },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const BUILTIN_PHOTOS = [
  {
    id: "photo-sanctuary-light",
    name: "Sanctuary Warm Light",
    url: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E1B18"/><stop offset="50%" stop-color="#4A3728"/><stop offset="100%" stop-color="#D4A843"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="400" cy="240" r="180" fill="#FDE68A" opacity="0.22"/><circle cx="400" cy="240" r="95" fill="#FEF3C7" opacity="0.35"/><path d="M392 140H408V230H465V246H408V390H392V246H335V230H392Z" fill="#FFFBEB" opacity="0.85"/></svg>`
    ),
  },
  {
    id: "photo-worship-stage",
    name: "Worship Stage Beams",
    url: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090D12"/><stop offset="100%" stop-color="#162214"/></linearGradient></defs><rect width="800" height="600" fill="url(#g2)"/><polygon points="150,0 320,600 40,600" fill="#A3E635" opacity="0.16"/><polygon points="400,0 560,600 240,600" fill="#84CC16" opacity="0.22"/><polygon points="650,0 760,600 480,600" fill="#A3E635" opacity="0.14"/><circle cx="400" cy="480" r="120" fill="#A3E635" opacity="0.12"/></svg>`
    ),
  },
  {
    id: "photo-botanical-cream",
    name: "Cream Botanical Texture",
    url: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#FAF6EE"/><circle cx="120" cy="100" r="160" fill="#E8DFCE" opacity="0.5"/><circle cx="680" cy="500" r="200" fill="#E2D7C3" opacity="0.45"/><path d="M80 520 C160 400 280 340 400 260" stroke="#9CAF88" stroke-width="4" fill="none" opacity="0.5"/></svg>`
    ),
  },
  {
    id: "photo-sunrise-hills",
    name: "Easter Sunrise Horizon",
    url: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#78350F"/></linearGradient></defs><rect width="800" height="600" fill="url(#g3)"/><circle cx="400" cy="340" r="110" fill="#FFFBEB" opacity="0.85"/><path d="M0 440 Q220 360 440 430 T800 410 L800 600 L0 600 Z" fill="#451A03" opacity="0.75"/></svg>`
    ),
  },
  {
    id: "photo-stained-glass",
    name: "Cathedral Geometry",
    url: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#0F172A"/><polygon points="0,0 400,300 0,600" fill="#1E293B"/><polygon points="800,0 400,300 800,600" fill="#1E1B4B"/><polygon points="0,0 800,0 400,300" fill="#312E81" opacity="0.6"/><circle cx="400" cy="300" r="90" fill="#D4A843" opacity="0.3"/></svg>`
    ),
  },
];

export const EDITOR_FONTS = [
  { label: "Playfair Display", value: "Playfair Display, Georgia, serif" },
  { label: "Plus Jakarta Sans", value: "Plus Jakarta Sans, sans-serif" },
  { label: "Montserrat", value: "Montserrat, sans-serif" },
  { label: "Oswald", value: "Oswald, sans-serif" },
  { label: "Cormorant Garamond", value: "Cormorant Garamond, serif" },
  { label: "Lora", value: "Lora, Georgia, serif" },
  { label: "Great Vibes", value: "Great Vibes, cursive" },
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
];
