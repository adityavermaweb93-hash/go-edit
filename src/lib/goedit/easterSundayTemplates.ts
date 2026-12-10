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
  angle?: number;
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
    angle: opts.angle ?? 0,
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
    fill: opts.fill ?? "#F59E0B",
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
    stroke: opts.stroke ?? "#FFFFFF",
    strokeWidth: opts.strokeWidth ?? 2,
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
  fontStyle?: string;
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
    fontStyle: opts.fontStyle ?? "normal",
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
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
}) {
  return {
    type: "Path",
    path: opts.path,
    left: opts.left,
    top: opts.top,
    fill: opts.fill ?? "#29180D",
    scaleX: opts.scaleX ?? 1,
    scaleY: opts.scaleY ?? 1,
    opacity: opts.opacity ?? 1,
    originX: "left",
    originY: "top",
  };
}

const CROSS_PATH =
  "M 42 0 L 58 0 L 58 34 L 92 34 L 92 50 L 58 50 L 58 135 L 42 135 L 42 50 L 8 50 L 8 34 L 42 34 Z";
const HILL_PATH =
  "M 0 120 C 180 40, 380 20, 560 75 C 720 125, 860 55, 1000 30 L 1000 260 L 0 260 Z";

// Style 1: Empty Tomb & Sunrise Arch (Image 1 style)
function buildEmptyTombTemplate(opts: {
  id: string;
  name: string;
  format: "portrait" | "square" | "story" | "landscape";
  skyTop: string;
  skyBottom: string;
  rockColor: string;
  accent: string;
  presents: string;
  titleMain: string;
  titleScript: string;
  sub: string;
  dateStr: string;
  churchName: string;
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
  const cx = Math.round(w / 2);
  const hillTop = Math.round(h * 0.56);

  const objects: Record<string, unknown>[] = [
    // Sunrise sky
    rectObj({
      left: 0,
      top: 0,
      width: w,
      height: h,
      fill: {
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: hillTop + 80 },
        colorStops: [
          { offset: 0, color: opts.skyTop },
          { offset: 1, color: opts.skyBottom },
        ],
      },
    }),
    // Radiant sunrise glow
    circleObj({
      left: cx - 170,
      top: hillTop - 220,
      radius: 170,
      fill: "#FEF3C7",
      opacity: 0.45,
    }),
    // Tomb cave framing arch (left & right stone silhouettes)
    rectObj({ left: 0, top: 0, width: Math.round(w * 0.14), height: hillTop + 120, fill: opts.rockColor, opacity: 0.92 }),
    rectObj({ left: Math.round(w * 0.86), top: 0, width: Math.round(w * 0.14), height: hillTop + 120, fill: opts.rockColor, opacity: 0.92 }),
    // Rolled stone on left
    circleObj({ left: Math.round(w * 0.04), top: Math.round(h * 0.18), radius: Math.round(w * 0.17), fill: "#3B2314", opacity: 0.88 }),
    // Calvary hill & three crosses
    pathObj({ path: HILL_PATH, left: 0, top: hillTop, fill: opts.rockColor, scaleX: w / 1000, scaleY: 1.0 }),
    pathObj({ path: CROSS_PATH, left: cx - 42, top: hillTop - 115, fill: opts.rockColor, scaleX: 0.85, scaleY: 0.95 }),
    pathObj({ path: CROSS_PATH, left: cx - 165, top: hillTop - 70, fill: opts.rockColor, scaleX: 0.6, scaleY: 0.65 }),
    pathObj({ path: CROSS_PATH, left: cx + 105, top: hillTop - 75, fill: opts.rockColor, scaleX: 0.6, scaleY: 0.68 }),
    // Solid dark bottom ground
    rectObj({ left: 0, top: hillTop + 80, width: w, height: h - (hillTop + 80), fill: opts.rockColor }),
    // Typography
    textObj({
      text: opts.presents.toUpperCase(),
      left: 80,
      top: Math.round(h * 0.08),
      width: w - 160,
      fontSize: 18,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "600",
      fill: "#FAF5EC",
      textAlign: "center",
      charSpacing: 180,
    }),
    textObj({
      text: opts.titleMain,
      left: 60,
      top: Math.round(h * 0.25),
      width: w - 120,
      fontSize: opts.format === "story" ? 96 : opts.format === "landscape" ? 88 : 78,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: "#FAF5EC",
      textAlign: "center",
    }),
    textObj({
      text: opts.titleScript,
      left: 60,
      top: Math.round(h * 0.34),
      width: w - 120,
      fontSize: opts.format === "story" ? 64 : 54,
      fontFamily: "Playfair Display, serif",
      fontStyle: "italic",
      fontWeight: "700",
      fill: opts.accent,
      textAlign: "center",
    }),
    textObj({
      text: opts.sub.toUpperCase(),
      left: 80,
      top: hillTop + 105,
      width: w - 160,
      fontSize: 16,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "700",
      fill: "#FAF5EC",
      textAlign: "center",
      charSpacing: 150,
    }),
    textObj({
      text: opts.dateStr,
      left: 80,
      top: hillTop + 145,
      width: w - 160,
      fontSize: opts.format === "landscape" ? 42 : 38,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: "#FFFFFF",
      textAlign: "center",
      charSpacing: 140,
    }),
    lineObj({ x1: Math.round(w * 0.22), y1: hillTop + 215, x2: Math.round(w * 0.78), y2: hillTop + 215, stroke: "#FFFFFF", strokeWidth: 1.5, opacity: 0.7 }),
    textObj({
      text: opts.churchName.toUpperCase(),
      left: 80,
      top: hillTop + 238,
      width: w - 160,
      fontSize: 24,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.accent,
      textAlign: "center",
    }),
    textObj({
      text: opts.address,
      left: 90,
      top: h - 90,
      width: w - 180,
      fontSize: 16,
      fill: "#D6D3D1",
      textAlign: "center",
      lineHeight: 1.45,
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Easter Celebration",
    width: w,
    height: h,
    orientation: dims.orientation,
    dimensionLabel: dims.label,
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.accent,
    bgColor: opts.rockColor,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.rockColor, objects },
  };
}

// Style 2: Resurrection Sunday with Sun Circle, Service Pills & Pastor Frame (Image 2 style)
function buildResurrectionSunTemplate(opts: {
  id: string;
  name: string;
  format: "square" | "portrait";
  skyTop: string;
  skyBottom: string;
  sunColor: string;
  darkBg: string;
  dayNum: string;
  monthStr: string;
  pastorName: string;
  serviceTimes: string;
  breakfastTime: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const w = opts.format === "square" ? 1080 : 794;
  const h = opts.format === "square" ? 1080 : 1123;
  const splitY = Math.round(h * 0.54);

  const objects: Record<string, unknown>[] = [
    // Sunrise sky top
    rectObj({
      left: 0,
      top: 0,
      width: w,
      height: splitY + 30,
      fill: {
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: splitY },
        colorStops: [
          { offset: 0, color: opts.skyTop },
          { offset: 1, color: opts.skyBottom },
        ],
      },
    }),
    // Cross silhouette on left
    pathObj({
      path: CROSS_PATH,
      left: Math.round(w * 0.14),
      top: Math.round(h * 0.05),
      fill: "#18181B",
      scaleX: opts.format === "square" ? 2.2 : 1.8,
      scaleY: opts.format === "square" ? 3.2 : 3.0,
    }),
    // Vibrant orange sun circle on right
    circleObj({
      left: Math.round(w * 0.52),
      top: Math.round(h * 0.05),
      radius: Math.round(w * 0.25),
      fill: opts.sunColor,
    }),
    // Dark textured bottom half
    rectObj({
      left: 0,
      top: splitY,
      width: w,
      height: h - splitY,
      fill: opts.darkBg,
    }),
    // Title on sun circle
    textObj({
      text: "RESURRECTION",
      left: Math.round(w * 0.38),
      top: Math.round(h * 0.14),
      width: Math.round(w * 0.58),
      fontSize: opts.format === "square" ? 30 : 24,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "800",
      fill: "#FFFFFF",
      textAlign: "right",
      charSpacing: 100,
    }),
    textObj({
      text: "SUNDAY",
      left: Math.round(w * 0.34),
      top: Math.round(h * 0.19),
      width: Math.round(w * 0.62),
      fontSize: opts.format === "square" ? 74 : 58,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "900",
      fill: "#FFFFFF",
      textAlign: "right",
    }),
    textObj({
      text: "Services",
      left: Math.round(w * 0.42),
      top: Math.round(h * 0.28),
      width: Math.round(w * 0.54),
      fontSize: opts.format === "square" ? 56 : 44,
      fontFamily: "Playfair Display, serif",
      fontStyle: "italic",
      fontWeight: "700",
      fill: "#111827",
      textAlign: "right",
    }),
    // Date block bottom-left
    textObj({
      text: "SUN",
      left: 44,
      top: splitY + 46,
      width: 90,
      fontSize: 22,
      fontWeight: "700",
      fill: "#E5E7EB",
    }),
    lineObj({ x1: 120, y1: splitY + 40, x2: 120, y2: splitY + 140, stroke: "#FFFFFF", strokeWidth: 2 }),
    textObj({
      text: `${opts.dayNum}\n${opts.monthStr}`,
      left: 136,
      top: splitY + 34,
      width: 150,
      fontSize: 44,
      fontWeight: "900",
      fill: opts.sunColor,
      lineHeight: 1.05,
    }),
    // Service Times pill
    rectObj({
      left: Math.round(w * 0.32),
      top: splitY + 38,
      width: Math.round(w * 0.31),
      height: 40,
      fill: opts.sunColor,
    }),
    textObj({
      text: "SERVICE TIMES",
      left: Math.round(w * 0.32) + 12,
      top: splitY + 48,
      width: Math.round(w * 0.31) - 24,
      fontSize: 16,
      fontWeight: "800",
      fill: "#111827",
      textAlign: "center",
    }),
    textObj({
      text: opts.serviceTimes,
      left: Math.round(w * 0.32),
      top: splitY + 90,
      width: Math.round(w * 0.34),
      fontSize: 18,
      fontWeight: "600",
      fill: "#FFFFFF",
      lineHeight: 1.45,
    }),
    // Breakfast pill
    rectObj({
      left: Math.round(w * 0.70),
      top: splitY + 38,
      width: Math.round(w * 0.25),
      height: 40,
      fill: opts.sunColor,
    }),
    textObj({
      text: "BREAKFAST",
      left: Math.round(w * 0.70) + 10,
      top: splitY + 48,
      width: Math.round(w * 0.25) - 20,
      fontSize: 16,
      fontWeight: "800",
      fill: "#111827",
      textAlign: "center",
    }),
    textObj({
      text: opts.breakfastTime,
      left: Math.round(w * 0.70),
      top: splitY + 90,
      width: Math.round(w * 0.26),
      fontSize: 18,
      fontWeight: "600",
      fill: "#FFFFFF",
    }),
    // Pastor Photo Frame
    rectObj({
      left: 44,
      top: h - 190,
      width: 145,
      height: 145,
      fill: "#374151",
      stroke: "#FFFFFF",
      strokeWidth: 4,
    }),
    textObj({
      text: "PASTOR\nPHOTO",
      left: 54,
      top: h - 135,
      width: 125,
      fontSize: 14,
      fontWeight: "700",
      fill: "#D1D5DB",
      textAlign: "center",
    }),
    // Pastor Name & bio
    textObj({
      text: opts.pastorName.toUpperCase(),
      left: 215,
      top: h - 185,
      width: w - 255,
      fontSize: 28,
      fontFamily: "Playfair Display, serif",
      fontWeight: "700",
      fill: opts.sunColor,
    }),
    textObj({
      text: "Join our church family for joyful Easter worship, fellowship breakfast, and a message of resurrection hope.",
      left: 215,
      top: h - 140,
      width: w - 255,
      fontSize: 17,
      fill: "#D1D5DB",
      lineHeight: 1.45,
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Easter Celebration",
    width: w,
    height: h,
    orientation: opts.format === "square" ? "Square" : "Portrait",
    dimensionLabel:
      opts.format === "square"
        ? "Square Post (1080 × 1080)"
        : "A4 Portrait (794 × 1123)",
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.sunColor,
    bgColor: opts.darkBg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.darkBg, objects },
  };
}

// Style 3: Photo Collage Easter Sunday Service (Image 3 style)
function buildCollageTemplate(opts: {
  id: string;
  name: string;
  format: "portrait" | "square";
  bg: string;
  navy: string;
  crimson: string;
  skyBadge: string;
  churchName: string;
  titleTop: string;
  scriptWord: string;
  speaker: string;
  dateNum: string;
  monthStr: string;
  sermon1: string;
  sermon2: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const w = opts.format === "square" ? 1080 : 794;
  const h = opts.format === "square" ? 1080 : 1123;
  const cx = Math.round(w / 2);

  const objects: Record<string, unknown>[] = [
    // Church Header
    textObj({
      text: opts.churchName.toUpperCase(),
      left: cx - 160,
      top: 42,
      width: 320,
      fontSize: 20,
      fontWeight: "800",
      fill: "#111827",
      textAlign: "center",
      charSpacing: 120,
    }),
    // 4 Editable Photo Collage Frames
    rectObj({ left: Math.round(w * 0.11), top: 125, width: Math.round(w * 0.34), height: Math.round(h * 0.19), fill: "#CBD5E1", stroke: "#FFFFFF", strokeWidth: 4, angle: -4 }),
    rectObj({ left: Math.round(w * 0.50), top: 135, width: Math.round(w * 0.38), height: Math.round(h * 0.18), fill: "#94A3B8", stroke: "#FFFFFF", strokeWidth: 4, angle: 3 }),
    rectObj({ left: Math.round(w * 0.09), top: Math.round(h * 0.33), width: Math.round(w * 0.39), height: Math.round(h * 0.18), fill: "#64748B", stroke: "#FFFFFF", strokeWidth: 4, angle: -2 }),
    rectObj({ left: Math.round(w * 0.52), top: Math.round(h * 0.33), width: Math.round(w * 0.38), height: Math.round(h * 0.18), fill: "#94A3B8", stroke: "#FFFFFF", strokeWidth: 4, angle: 2 }),
    // Center Sky-Blue Cross Badge
    rectObj({
      left: cx - Math.round(w * 0.22),
      top: Math.round(h * 0.24),
      width: Math.round(w * 0.44),
      height: Math.round(h * 0.18),
      fill: opts.skyBadge,
      stroke: "#FFFFFF",
      strokeWidth: 4,
      rx: 18,
      ry: 18,
    }),
    pathObj({
      path: CROSS_PATH,
      left: cx - 42,
      top: Math.round(h * 0.26),
      fill: "#1E293B",
      scaleX: 0.9,
      scaleY: 0.9,
    }),
    // Bold Title + Script Accent
    textObj({
      text: opts.titleTop.toUpperCase(),
      left: 60,
      top: Math.round(h * 0.57),
      width: w - 120,
      fontSize: opts.format === "square" ? 84 : 74,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "900",
      fill: opts.navy,
      textAlign: "center",
    }),
    textObj({
      text: opts.scriptWord,
      left: 60,
      top: Math.round(h * 0.65),
      width: w - 120,
      fontSize: opts.format === "square" ? 64 : 54,
      fontFamily: "Playfair Display, serif",
      fontStyle: "italic",
      fontWeight: "700",
      fill: opts.crimson,
      textAlign: "center",
    }),
    textObj({
      text: `WITH\n${opts.speaker.toUpperCase()}`,
      left: 100,
      top: Math.round(h * 0.74),
      width: w - 200,
      fontSize: 18,
      fontWeight: "700",
      fill: "#111827",
      textAlign: "center",
      lineHeight: 1.5,
    }),
    // Bottom Ruled Schedule Bar
    lineObj({ x1: Math.round(w * 0.14), y1: Math.round(h * 0.83), x2: Math.round(w * 0.86), y2: Math.round(h * 0.83), stroke: "#475569", strokeWidth: 1.5 }),
    textObj({
      text: `${opts.dateNum}\n${opts.monthStr}`,
      left: Math.round(w * 0.16),
      top: Math.round(h * 0.845),
      width: 140,
      fontSize: 34,
      fontWeight: "900",
      fill: opts.navy,
      textAlign: "center",
      lineHeight: 1.05,
    }),
    lineObj({ x1: Math.round(w * 0.36), y1: Math.round(h * 0.845), x2: Math.round(w * 0.36), y2: Math.round(h * 0.92), stroke: "#475569", strokeWidth: 1.5 }),
    textObj({
      text: opts.sermon1,
      left: Math.round(w * 0.38),
      top: Math.round(h * 0.85),
      width: 200,
      fontSize: 22,
      fontWeight: "800",
      fill: opts.navy,
      lineHeight: 1.35,
    }),
    lineObj({ x1: Math.round(w * 0.62), y1: Math.round(h * 0.845), x2: Math.round(w * 0.62), y2: Math.round(h * 0.92), stroke: "#475569", strokeWidth: 1.5 }),
    textObj({
      text: opts.sermon2,
      left: Math.round(w * 0.64),
      top: Math.round(h * 0.85),
      width: 200,
      fontSize: 22,
      fontWeight: "800",
      fill: opts.navy,
      lineHeight: 1.35,
    }),
    lineObj({ x1: Math.round(w * 0.14), y1: Math.round(h * 0.935), x2: Math.round(w * 0.86), y2: Math.round(h * 0.935), stroke: "#475569", strokeWidth: 1.5 }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Easter Celebration",
    width: w,
    height: h,
    orientation: opts.format === "square" ? "Square" : "Portrait",
    dimensionLabel:
      opts.format === "square"
        ? "Square Post (1080 × 1080)"
        : "A4 Portrait (794 × 1123)",
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.crimson,
    bgColor: opts.bg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.bg, objects },
  };
}

export const EASTER_SUNDAY_VISUAL_TEMPLATES: GoEditTemplate[] = [
  // 1. Empty Tomb Sunrise (Image 1 style - Portrait)
  buildEmptyTombTemplate({
    id: "tpl-easter-empty-tomb-sunrise",
    name: "Empty Tomb & Sunrise Arch",
    format: "portrait",
    skyTop: "#4C1D95",
    skyBottom: "#FCD34D",
    rockColor: "#1F110B",
    accent: "#E5A952",
    presents: "Jesus Church Presents",
    titleMain: "EASTER",
    titleScript: "Sunday",
    sub: "Celebrating the Resurrection",
    dateStr: "04 . 12 . 2027",
    churchName: "Grace Community Church",
    address: "100 Hope Avenue, New York  •  9:00 AM & 11:00 AM",
    tags: ["easter", "tomb", "sunrise", "calvary", "portrait"],
    popular: true,
  }),

  // 2. Resurrection Sunday with Sun Circle & Pastor Frame (Image 2 style - Square)
  buildResurrectionSunTemplate({
    id: "tpl-easter-resurrection-sun-square",
    name: "Resurrection Sunday & Pastor Frame",
    format: "square",
    skyTop: "#FDE68A",
    skyBottom: "#F59E0B",
    sunColor: "#F59E0B",
    darkBg: "#14171A",
    dayNum: "19",
    monthStr: "APR",
    pastorName: "Pastor John Doe",
    serviceTimes: "09:00 AM – 10:30 AM\n11:45 AM – 01:00 PM",
    breakfastTime: "10:30 AM – 11:30 AM",
    tags: ["easter", "resurrection", "sun", "pastor", "square"],
    popular: true,
  }),

  // 3. Photo Collage Easter Sunday Service (Image 3 style - Portrait)
  buildCollageTemplate({
    id: "tpl-easter-photo-collage-portrait",
    name: "Easter Sunday Photo Collage",
    format: "portrait",
    bg: "#EAEAEA",
    navy: "#0F1754",
    crimson: "#C81E3A",
    skyBadge: "#5AA9E6",
    churchName: "Borcelle Church",
    titleTop: "Easter",
    scriptWord: "Sunday Service",
    speaker: "Pastor Aaron Loeb",
    dateNum: "12",
    monthStr: "APR",
    sermon1: "07:30\nSunrise Service",
    sermon2: "10:00\nMain Worship",
    tags: ["easter", "collage", "photos", "modern", "portrait"],
    popular: true,
  }),

  // 4. Empty Tomb Sunrise (Square)
  buildEmptyTombTemplate({
    id: "tpl-easter-empty-tomb-square",
    name: "Empty Tomb Sunrise Square Post",
    format: "square",
    skyTop: "#5B21B6",
    skyBottom: "#FBBF24",
    rockColor: "#1C100B",
    accent: "#F5B92E",
    presents: "He Is Risen Indeed",
    titleMain: "EASTER",
    titleScript: "Sunday",
    sub: "Celebrating the Empty Tomb",
    dateStr: "9:00 AM  &  11:00 AM",
    churchName: "New Hope Cathedral",
    address: "All Families Welcome  •  Kids Program Available",
    tags: ["easter", "tomb", "square", "sunrise"],
  }),

  // 5. Resurrection Sunday Sun Circle (Portrait A4)
  buildResurrectionSunTemplate({
    id: "tpl-easter-resurrection-sun-portrait",
    name: "Resurrection Sunday Flyer (A4)",
    format: "portrait",
    skyTop: "#FEF3C7",
    skyBottom: "#FB923C",
    sunColor: "#EA580C",
    darkBg: "#18181B",
    dayNum: "20",
    monthStr: "APR",
    pastorName: "Pastor David Reed",
    serviceTimes: "07:00 AM Sunrise\n10:00 AM Main Service",
    breakfastTime: "08:30 AM – 09:45 AM",
    tags: ["easter", "resurrection", "portrait", "pastor"],
  }),

  // 6. Photo Collage Easter Square
  buildCollageTemplate({
    id: "tpl-easter-photo-collage-square",
    name: "Easter Photo Collage Square",
    format: "square",
    bg: "#F3F4F6",
    navy: "#1E1B4B",
    crimson: "#B91C1C",
    skyBadge: "#38BDF8",
    churchName: "Living Hope Church",
    titleTop: "Sunday",
    scriptWord: "Easter Worship",
    speaker: "Pastor Mark & Team",
    dateNum: "20",
    monthStr: "APR",
    sermon1: "08:30\nFirst Service",
    sermon2: "10:30\nSecond Service",
    tags: ["easter", "collage", "square", "photos"],
  }),

  // 7. Empty Tomb Golden Dawn Story (1080x1920)
  buildEmptyTombTemplate({
    id: "tpl-easter-empty-tomb-story",
    name: "Empty Tomb Golden Dawn Story",
    format: "story",
    skyTop: "#1E3A8A",
    skyBottom: "#FDE047",
    rockColor: "#140D09",
    accent: "#FBBF24",
    presents: "Easter Sunday",
    titleMain: "HE IS\nRISEN",
    titleScript: "Celebrate With Us",
    sub: "Resurrection Worship & Communion",
    dateStr: "9:00 AM  |  11:00 AM",
    churchName: "City Worship Center",
    address: "Swipe up or tap to save your seat",
    tags: ["easter", "tomb", "story", "dawn"],
  }),

  // 8. Empty Tomb Widescreen Projection (1920x1080)
  buildEmptyTombTemplate({
    id: "tpl-easter-empty-tomb-widescreen",
    name: "Empty Tomb Sanctuary Screen",
    format: "landscape",
    skyTop: "#4C1D95",
    skyBottom: "#F59E0B",
    rockColor: "#170E0A",
    accent: "#FDE68A",
    presents: "Welcome to Easter Worship",
    titleMain: "EASTER SUNDAY",
    titleScript: "He Is Risen Indeed!",
    sub: "Matthew 28:6",
    dateStr: "RESURRECTION CELEBRATION",
    churchName: "Grace Fellowship",
    address: "10:00 AM Morning Celebration",
    tags: ["easter", "tomb", "widescreen", "projection"],
  }),

  // 9. Emerald & Gold Sun Circle Resurrection (Square)
  buildResurrectionSunTemplate({
    id: "tpl-easter-emerald-sun-square",
    name: "Emerald & Gold Resurrection Post",
    format: "square",
    skyTop: "#D1FAE5",
    skyBottom: "#F59E0B",
    sunColor: "#F59E0B",
    darkBg: "#062C22",
    dayNum: "12",
    monthStr: "APR",
    pastorName: "Bishop Thomas Grant",
    serviceTimes: "08:00 AM & 10:30 AM\nSanctuary Worship",
    breakfastTime: "09:30 AM Fellowship",
    tags: ["easter", "emerald", "sun", "square"],
  }),

  // 10. Warm Cream Photo Collage (Portrait)
  buildCollageTemplate({
    id: "tpl-easter-cream-collage-portrait",
    name: "Warm Cream Easter Collage",
    format: "portrait",
    bg: "#FAF6EE",
    navy: "#7C2D12",
    crimson: "#D97706",
    skyBadge: "#FDE68A",
    churchName: "Calvary Chapel",
    titleTop: "Resurrection",
    scriptWord: "Sunday",
    speaker: "Pastor Sarah Jenkins",
    dateNum: "19",
    monthStr: "APR",
    sermon1: "09:00\nFamily Worship",
    sermon2: "11:00\nBaptism Service",
    tags: ["easter", "collage", "cream", "portrait"],
  }),

  // 11. Crimson Dawn Empty Tomb (Portrait)
  buildEmptyTombTemplate({
    id: "tpl-easter-crimson-tomb-portrait",
    name: "Crimson Dawn Empty Tomb",
    format: "portrait",
    skyTop: "#7F1D1D",
    skyBottom: "#FDBA74",
    rockColor: "#140A08",
    accent: "#FDE68A",
    presents: "You Are Invited",
    titleMain: "EASTER",
    titleScript: "Morning",
    sub: "Death Is Defeated — Jesus Is Alive",
    dateStr: "SUNDAY  •  10:00 AM",
    churchName: "Cornerstone Church",
    address: "Kid's Easter Egg Hunt Immediately Following",
    tags: ["easter", "crimson", "tomb", "portrait"],
  }),

  // 12. Royal Navy Resurrection Sun (Square)
  buildResurrectionSunTemplate({
    id: "tpl-easter-navy-sun-square",
    name: "Navy & Amber Resurrection Post",
    format: "square",
    skyTop: "#DBEAFE",
    skyBottom: "#F59E0B",
    sunColor: "#F59E0B",
    darkBg: "#0B132B",
    dayNum: "05",
    monthStr: "APR",
    pastorName: "Pastor Daniel Kim",
    serviceTimes: "09:00 AM Choir Service\n11:00 AM Contemporary",
    breakfastTime: "10:15 AM Courtyard",
    tags: ["easter", "navy", "sun", "square"],
  }),
];
