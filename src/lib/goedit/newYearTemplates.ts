import { GoEditTemplate } from "./types";

function rectObj(opts: {
  left: number;
  top: number;
  width: number;
  height: number;
  fill?: string | Record<string, unknown>;
  stroke?: string;
  strokeWidth?: number;
  rx?: number;
  ry?: number;
  opacity?: number;
}) {
  return {
    type: "Rect",
    left: opts.left,
    top: opts.top,
    width: opts.width,
    height: opts.height,
    fill: opts.fill ?? "transparent",
    stroke: opts.stroke ?? null,
    strokeWidth: opts.strokeWidth ?? 0,
    rx: opts.rx ?? 0,
    ry: opts.ry ?? 0,
    opacity: opts.opacity ?? 1,
    angle: 0,
    originX: "left",
    originY: "top",
  };
}

function circleObj(opts: {
  left: number;
  top: number;
  radius: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}) {
  return {
    type: "Circle",
    left: opts.left,
    top: opts.top,
    radius: opts.radius,
    fill: opts.fill ?? "#D4A843",
    stroke: opts.stroke ?? null,
    strokeWidth: opts.strokeWidth ?? 0,
    opacity: opts.opacity ?? 1,
    originX: "left",
    originY: "top",
  };
}

function lineObj(opts: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}) {
  return {
    type: "Line",
    left: Math.min(opts.x1, opts.x2),
    top: Math.min(opts.y1, opts.y2),
    x1: opts.x1 - (opts.x1 + opts.x2) / 2,
    y1: opts.y1 - (opts.y1 + opts.y2) / 2,
    x2: opts.x2 - (opts.x1 + opts.x2) / 2,
    y2: opts.y2 - (opts.y1 + opts.y2) / 2,
    stroke: opts.stroke ?? "#D4A843",
    strokeWidth: opts.strokeWidth ?? 1.5,
    opacity: opts.opacity ?? 1,
    originX: "left",
    originY: "top",
  };
}

function textObj(opts: {
  text: string;
  left: number;
  top: number;
  width: number;
  fontSize: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fill?: string;
  textAlign?: "left" | "center" | "right";
  charSpacing?: number;
  lineHeight?: number;
}) {
  return {
    type: "Textbox",
    text: opts.text,
    left: opts.left,
    top: opts.top,
    width: opts.width,
    fontSize: opts.fontSize,
    fontFamily: opts.fontFamily ?? "Plus Jakarta Sans, sans-serif",
    fontWeight: opts.fontWeight ?? "normal",
    fill: opts.fill ?? "#FFFFFF",
    textAlign: opts.textAlign ?? "left",
    charSpacing: opts.charSpacing ?? 0,
    lineHeight: opts.lineHeight ?? 1.25,
    originX: "left",
    originY: "top",
  };
}

function pathObj(opts: {
  path: string;
  left: number;
  top: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
}) {
  return {
    type: "Path",
    path: opts.path,
    left: opts.left,
    top: opts.top,
    fill: opts.fill ?? "#D4A843",
    stroke: opts.stroke ?? null,
    strokeWidth: opts.strokeWidth ?? 0,
    scaleX: opts.scaleX ?? 1,
    scaleY: opts.scaleY ?? 1,
    opacity: opts.opacity ?? 1,
    originX: "left",
    originY: "top",
  };
}

const SPARKLE_PATH =
  "M 50 4 C 54 36, 64 46, 96 50 C 64 54, 54 64, 50 96 C 46 64, 36 54, 4 50 C 36 46, 46 36, 50 4 Z";
const WAVE_TOP_PATH =
  "M 0 0 L 1000 0 L 1000 220 C 750 110, 420 20, 0 110 Z";
const WAVE_BOTTOM_PATH =
  "M 0 60 C 280 180, 660 190, 1000 90 L 1000 260 L 0 260 Z";
const FIREWORK_BURST_PATH =
  "M50 50 L50 4 M50 50 L73 10 M50 50 L90 27 M50 50 L96 50 M50 50 L90 73 M50 50 L73 90 M50 50 L50 96 M50 50 L27 90 M50 50 L10 73 M50 50 L4 50 M50 50 L10 27 M50 50 L27 10";

function buildHangingGoldBauble(x: number, len: number, r: number, gold: string, ball: string) {
  return [
    lineObj({ x1: x, y1: 0, x2: x, y2: len, stroke: gold, strokeWidth: 1.5, opacity: 0.85 }),
    circleObj({ left: x - r, top: len, radius: r, fill: ball, stroke: gold, strokeWidth: 2 }),
    circleObj({ left: x - r * 0.45, top: len + r * 0.3, radius: r * 0.22, fill: "#FFFFFF", opacity: 0.35 }),
  ];
}

// Style 1: Gold Ribbon Wave & Hanging Ornaments (Image 1 style)
function buildGoldRibbonTemplate(opts: {
  id: string;
  name: string;
  format: "portrait" | "square" | "story" | "landscape";
  bg: string;
  gold: string;
  goldLight: string;
  ballFill: string;
  presents: string;
  titleMain: string;
  titleSub: string;
  dateLine: string;
  address: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const dims =
    opts.format === "portrait"
      ? { width: 794, height: 1123, orientation: "Portrait" as const, label: "A4 Portrait (794 × 1123)" }
      : opts.format === "square"
      ? { width: 1080, height: 1080, orientation: "Square" as const, label: "Square Post (1080 × 1080)" }
      : opts.format === "story"
      ? { width: 1080, height: 1920, orientation: "Portrait" as const, label: "Story / Reel (1080 × 1920)" }
      : { width: 1920, height: 1080, orientation: "Landscape" as const, label: "Widescreen (1920 × 1080)" };

  const w = dims.width;
  const h = dims.height;

  const objects: Record<string, unknown>[] = [
    // Subtle bokeh circles
    circleObj({ left: Math.round(w * 0.25), top: Math.round(h * 0.28), radius: 75, fill: opts.gold, opacity: 0.08 }),
    circleObj({ left: Math.round(w * 0.65), top: Math.round(h * 0.52), radius: 95, fill: opts.gold, opacity: 0.08 }),
    circleObj({ left: Math.round(w * 0.35), top: Math.round(h * 0.7), radius: 55, fill: opts.gold, opacity: 0.07 }),
    // Hanging gold ornaments left & right
    ...buildHangingGoldBauble(Math.round(w * 0.11), Math.round(h * 0.14), 48, opts.goldLight, opts.ballFill),
    ...buildHangingGoldBauble(Math.round(w * 0.16), Math.round(h * 0.34), 28, opts.goldLight, opts.ballFill),
    ...buildHangingGoldBauble(Math.round(w * 0.89), Math.round(h * 0.38), 46, opts.goldLight, opts.ballFill),
    ...buildHangingGoldBauble(Math.round(w * 0.84), Math.round(h * 0.62), 30, opts.goldLight, opts.ballFill),
    // Top & bottom curved gold ribbons
    pathObj({ path: WAVE_TOP_PATH, left: 0, top: 0, fill: opts.gold, scaleX: w / 1000, scaleY: 0.72 }),
    pathObj({ path: WAVE_TOP_PATH, left: 0, top: 10, fill: opts.goldLight, scaleX: w / 1000, scaleY: 0.58, opacity: 0.55 }),
    pathObj({ path: WAVE_BOTTOM_PATH, left: 0, top: h - 180, fill: opts.gold, scaleX: w / 1000, scaleY: 0.72 }),
    pathObj({ path: WAVE_BOTTOM_PATH, left: 0, top: h - 165, fill: opts.goldLight, scaleX: w / 1000, scaleY: 0.62, opacity: 0.5 }),
    // Typography
    textObj({
      text: opts.presents.toUpperCase(),
      left: 80,
      top: Math.round(h * 0.24),
      width: w - 160,
      fontSize: 20,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.goldLight,
      textAlign: "center",
      lineHeight: 1.45,
    }),
    textObj({
      text: opts.titleMain.toUpperCase(),
      left: 40,
      top: Math.round(h * 0.35),
      width: w - 80,
      fontSize: opts.format === "story" ? 104 : opts.format === "landscape" ? 96 : 86,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "900",
      fill: "#FAF5EC",
      textAlign: "center",
    }),
    textObj({
      text: opts.titleSub.toUpperCase(),
      left: 60,
      top: Math.round(h * 0.49),
      width: w - 120,
      fontSize: opts.format === "story" ? 56 : 48,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "800",
      fill: opts.goldLight,
      textAlign: "center",
    }),
    textObj({
      text: opts.dateLine.toUpperCase(),
      left: 80,
      top: Math.round(h * 0.61),
      width: w - 160,
      fontSize: 32,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: "#FFFFFF",
      textAlign: "center",
    }),
    textObj({
      text: opts.address,
      left: 90,
      top: Math.round(h * 0.69),
      width: w - 180,
      fontSize: 18,
      fontWeight: "600",
      fill: opts.goldLight,
      textAlign: "center",
      lineHeight: 1.5,
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "New Year Celebration",
    width: w,
    height: h,
    orientation: dims.orientation,
    dimensionLabel: dims.label,
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.gold,
    bgColor: opts.bg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.bg, objects },
  };
}

// Style 2: Fireworks + Dark Center Panel + Diamond Rule Dividers (Image 2 style)
function buildFireworksTemplate(opts: {
  id: string;
  name: string;
  format: "portrait" | "square" | "story" | "landscape";
  bg: string;
  panelBg: string;
  gold: string;
  invited: string;
  yearText: string;
  heading: string;
  subHeading: string;
  dateTime: string;
  churchName: string;
  address: string;
  callInfo: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const dims =
    opts.format === "portrait"
      ? { width: 794, height: 1123, orientation: "Portrait" as const, label: "A4 Portrait (794 × 1123)" }
      : opts.format === "square"
      ? { width: 1080, height: 1080, orientation: "Square" as const, label: "Square Post (1080 × 1080)" }
      : opts.format === "story"
      ? { width: 1080, height: 1920, orientation: "Portrait" as const, label: "Story / Reel (1080 × 1920)" }
      : { width: 1920, height: 1080, orientation: "Landscape" as const, label: "Widescreen (1920 × 1080)" };

  const w = dims.width;
  const h = dims.height;
  const panelW = Math.round(w * 0.78);
  const panelLeft = Math.round((w - panelW) / 2);

  const objects: Record<string, unknown>[] = [
    // Gold firework bursts in background
    pathObj({ path: FIREWORK_BURST_PATH, left: 20, top: 80, fill: "transparent", stroke: opts.gold, strokeWidth: 3, scaleX: 2.6, scaleY: 2.6, opacity: 0.75 }),
    pathObj({ path: FIREWORK_BURST_PATH, left: w - 260, top: Math.round(h * 0.38), fill: "transparent", stroke: opts.gold, strokeWidth: 3, scaleX: 2.8, scaleY: 2.8, opacity: 0.75 }),
    pathObj({ path: FIREWORK_BURST_PATH, left: 40, top: h - 290, fill: "transparent", stroke: opts.gold, strokeWidth: 2.5, scaleX: 2.2, scaleY: 2.2, opacity: 0.65 }),
    // Translucent dark center panel
    rectObj({
      left: panelLeft,
      top: 40,
      width: panelW,
      height: h - 80,
      fill: opts.panelBg,
      opacity: 0.88,
    }),
    textObj({
      text: opts.invited.toUpperCase(),
      left: panelLeft + 30,
      top: Math.round(h * 0.08),
      width: panelW - 60,
      fontSize: 20,
      fontFamily: "Cinzel, serif",
      fontWeight: "600",
      fill: "#FFFFFF",
      textAlign: "center",
      charSpacing: 200,
    }),
    textObj({
      text: `${opts.yearText}\n${opts.heading}`,
      left: panelLeft + 30,
      top: Math.round(h * 0.15),
      width: panelW - 60,
      fontSize: opts.format === "story" ? 94 : opts.format === "landscape" ? 76 : 78,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.gold,
      textAlign: "center",
      lineHeight: 1.08,
    }),
    // Diamond divider 1
    lineObj({ x1: panelLeft + 70, y1: Math.round(h * 0.44), x2: panelLeft + panelW - 70, y2: Math.round(h * 0.44), stroke: opts.gold, strokeWidth: 1.5 }),
    pathObj({ path: SPARKLE_PATH, left: Math.round(w / 2 - 14), top: Math.round(h * 0.44 - 14), fill: opts.gold, scaleX: 0.28, scaleY: 0.28 }),
    textObj({
      text: opts.subHeading.toUpperCase(),
      left: panelLeft + 30,
      top: Math.round(h * 0.475),
      width: panelW - 60,
      fontSize: 28,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.gold,
      textAlign: "center",
      charSpacing: 160,
    }),
    // Diamond divider 2
    lineObj({ x1: panelLeft + 70, y1: Math.round(h * 0.55), x2: panelLeft + panelW - 70, y2: Math.round(h * 0.55), stroke: opts.gold, strokeWidth: 1.5 }),
    pathObj({ path: SPARKLE_PATH, left: Math.round(w / 2 - 14), top: Math.round(h * 0.55 - 14), fill: opts.gold, scaleX: 0.28, scaleY: 0.28 }),
    textObj({
      text: opts.dateTime.toUpperCase(),
      left: panelLeft + 30,
      top: Math.round(h * 0.60),
      width: panelW - 60,
      fontSize: 32,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.gold,
      textAlign: "center",
    }),
    textObj({
      text: opts.churchName.toUpperCase(),
      left: panelLeft + 30,
      top: Math.round(h * 0.67),
      width: panelW - 60,
      fontSize: 24,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: "#FFFFFF",
      textAlign: "center",
      charSpacing: 120,
    }),
    textObj({
      text: opts.address,
      left: panelLeft + 40,
      top: Math.round(h * 0.74),
      width: panelW - 80,
      fontSize: 18,
      fill: "#D4D4D8",
      textAlign: "center",
      lineHeight: 1.5,
    }),
    textObj({
      text: opts.callInfo.toUpperCase(),
      left: panelLeft + 30,
      top: h - 105,
      width: panelW - 60,
      fontSize: 17,
      fontFamily: "Cinzel, serif",
      fontWeight: "600",
      fill: "#FFFFFF",
      textAlign: "center",
      charSpacing: 100,
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "New Year Celebration",
    width: w,
    height: h,
    orientation: dims.orientation,
    dimensionLabel: dims.label,
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.gold,
    bgColor: opts.bg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.bg, objects },
  };
}

export const NEW_YEAR_VISUAL_TEMPLATES: GoEditTemplate[] = [
  // 1. Gold Ribbon Wave New Year's Eve (Image 1 style - Portrait)
  buildGoldRibbonTemplate({
    id: "tpl-ny-gold-ribbon-portrait",
    name: "Gold Ribbon New Year's Eve Service",
    format: "portrait",
    bg: "#0A0805",
    gold: "#B8860B",
    goldLight: "#F5DEB3",
    ballFill: "#8B6914",
    presents: "Your Church Presents\nStarts 9 PM",
    titleMain: "NEW YEARS",
    titleSub: "Eve Service",
    dateLine: "January 1st",
    address: "123 Church Street, Your City\nAll Families Welcome",
    tags: ["newyear", "gold", "ribbon", "ornaments", "portrait"],
    popular: true,
  }),

  // 2. Fireworks New Year Eve Service (Image 2 style - Portrait)
  buildFireworksTemplate({
    id: "tpl-ny-fireworks-portrait",
    name: "Gold Fireworks New Year Service",
    format: "portrait",
    bg: "#0B0904",
    panelBg: "#0D0B07",
    gold: "#F3D078",
    invited: "You Are Invited",
    yearText: "2027",
    heading: "NEW\nYEAR",
    subHeading: "Eve Service",
    dateTime: "31 DEC / 7 PM",
    churchName: "Grace Fellowship Church",
    address: "123 Street Name, Your City\nWorship, Prayer & Communion at Midnight",
    callInfo: "More Information: Call +91 98765 43210",
    tags: ["newyear", "fireworks", "gold", "black", "portrait"],
    popular: true,
  }),

  // 3. Gold Ribbon Square Social Post (1080x1080)
  buildGoldRibbonTemplate({
    id: "tpl-ny-gold-ribbon-square",
    name: "Gold Ribbon New Year Square Post",
    format: "square",
    bg: "#090705",
    gold: "#C59B27",
    goldLight: "#FDE68A",
    ballFill: "#785812",
    presents: "Watch Night Worship",
    titleMain: "NEW YEAR",
    titleSub: "Crossover Night",
    dateLine: "December 31  •  9:00 PM",
    address: "Praise, Prayer & Prophetic Blessing",
    tags: ["newyear", "gold", "ribbon", "square"],
    popular: true,
  }),

  // 4. Fireworks Square Post (1080x1080)
  buildFireworksTemplate({
    id: "tpl-ny-fireworks-square",
    name: "Fireworks New Year Square Post",
    format: "square",
    bg: "#080705",
    panelBg: "#110F0A",
    gold: "#FBBF24",
    invited: "Welcome 2027",
    yearText: "2027",
    heading: "NEW YEAR",
    subHeading: "Crossover Service",
    dateTime: "DEC 31  •  10:00 PM",
    churchName: "City Worship Center",
    address: "Join us as we cross over in praise",
    callInfo: "Free Entry  •  All Welcome",
    tags: ["newyear", "fireworks", "square", "crossover"],
  }),

  // 5. Midnight Navy & Gold Ribbon (Portrait)
  buildGoldRibbonTemplate({
    id: "tpl-ny-navy-gold-ribbon",
    name: "Midnight Navy & Gold Ribbon",
    format: "portrait",
    bg: "#080E1E",
    gold: "#D4A843",
    goldLight: "#FEF3C7",
    ballFill: "#1E3A8A",
    presents: "New Year's Day Worship",
    titleMain: "HAPPY\nNEW YEAR",
    titleSub: "2027 Blessing",
    dateLine: "January 1st  •  10:00 AM",
    address: "Trinity Sanctuary  •  Isaiah 43:19",
    tags: ["newyear", "navy", "gold", "ribbon", "portrait"],
  }),

  // 6. Emerald & Gold Fireworks (Portrait)
  buildFireworksTemplate({
    id: "tpl-ny-emerald-fireworks",
    name: "Emerald & Gold Fireworks Poster",
    format: "portrait",
    bg: "#041C15",
    panelBg: "#06261D",
    gold: "#FDE047",
    invited: "Thanksgiving & Praise",
    yearText: "2027",
    heading: "NEW\nYEAR",
    subHeading: "Watch Night",
    dateTime: "31 DEC / 9:30 PM",
    churchName: "Calvary Assembly",
    address: "Step into the New Year with gratitude and prayer",
    callInfo: "Doors Open at 8:45 PM",
    tags: ["newyear", "emerald", "fireworks", "portrait"],
  }),

  // 7. Gold Ribbon Story Invite (1080x1920)
  buildGoldRibbonTemplate({
    id: "tpl-ny-gold-ribbon-story",
    name: "Gold Ribbon New Year Story",
    format: "story",
    bg: "#0A0805",
    gold: "#C59B27",
    goldLight: "#FDE68A",
    ballFill: "#854D0E",
    presents: "You Are Invited",
    titleMain: "NEW YEAR\n2027",
    titleSub: "Watch Night",
    dateLine: "DEC 31  •  9:00 PM",
    address: "Grace Fellowship Cathedral",
    tags: ["newyear", "gold", "ribbon", "story"],
  }),

  // 8. Fireworks Story Invite (1080x1920)
  buildFireworksTemplate({
    id: "tpl-ny-fireworks-story",
    name: "Gold Fireworks New Year Story",
    format: "story",
    bg: "#090704",
    panelBg: "#120E08",
    gold: "#F5B92E",
    invited: "Join Us Tonight",
    yearText: "2027",
    heading: "NEW\nYEAR",
    subHeading: "Eve Service",
    dateTime: "31 DEC / 9:00 PM",
    churchName: "New Hope Church",
    address: "Worship, Testimonies & Midnight Communion",
    callInfo: "Share With Friends & Family",
    tags: ["newyear", "fireworks", "story", "gold"],
  }),

  // 9. Gold Ribbon Widescreen Screen (1920x1080)
  buildGoldRibbonTemplate({
    id: "tpl-ny-gold-ribbon-widescreen",
    name: "Gold Ribbon Sanctuary Screen",
    format: "landscape",
    bg: "#090704",
    gold: "#D4A843",
    goldLight: "#FEF3C7",
    ballFill: "#785812",
    presents: "Welcome to Worship",
    titleMain: "HAPPY NEW YEAR 2027",
    titleSub: "A Year of Faithfulness",
    dateLine: "Lamentations 3:22-23",
    address: "New Mercies Every Morning",
    tags: ["newyear", "widescreen", "projection", "gold"],
  }),

  // 10. Fireworks Widescreen Projection (1920x1080)
  buildFireworksTemplate({
    id: "tpl-ny-fireworks-widescreen",
    name: "Fireworks Sanctuary Projection",
    format: "landscape",
    bg: "#0A0804",
    panelBg: "#120E07",
    gold: "#FBBF24",
    invited: "Watch Night Service",
    yearText: "2027",
    heading: "HAPPY NEW YEAR",
    subHeading: "Crossover Celebration",
    dateTime: "DECEMBER 31  •  9:00 PM",
    churchName: "Grace Cathedral",
    address: "See, I am doing a new thing! — Isaiah 43:19",
    callInfo: "Welcome to Our New Year Service",
    tags: ["newyear", "fireworks", "widescreen", "projection"],
  }),

  // 11. Royal Burgundy & Gold Ribbon (Square)
  buildGoldRibbonTemplate({
    id: "tpl-ny-burgundy-ribbon-square",
    name: "Burgundy & Gold Ribbon Post",
    format: "square",
    bg: "#2D0710",
    gold: "#D4A843",
    goldLight: "#FDE68A",
    ballFill: "#6B111A",
    presents: "New Year's Eve",
    titleMain: "CROSSOVER",
    titleSub: "Night 2027",
    dateLine: "Dec 31  •  10:00 PM",
    address: "St. Paul's Worship Center",
    tags: ["newyear", "burgundy", "gold", "square"],
  }),

  // 12. Silver & Midnight Fireworks (Portrait)
  buildFireworksTemplate({
    id: "tpl-ny-silver-fireworks-portrait",
    name: "Midnight & Silver Fireworks",
    format: "portrait",
    bg: "#090D16",
    panelBg: "#111827",
    gold: "#E2E8F0",
    invited: "You Are Invited",
    yearText: "2027",
    heading: "NEW\nYEAR",
    subHeading: "Prayer & Praise",
    dateTime: "JAN 1 / 10 AM",
    churchName: "Cornerstone Church",
    address: "Dedicating the New Year to God's Purpose",
    callInfo: "All Families Welcome",
    tags: ["newyear", "silver", "navy", "fireworks"],
  }),
];
