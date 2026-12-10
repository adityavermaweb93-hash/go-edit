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
  opacity?: number;
}) {
  return {
    type: "Circle",
    left: opts.left,
    top: opts.top,
    radius: opts.radius,
    fill: opts.fill ?? "#FDE68A",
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
    fill: opts.fill ?? "#1C1917",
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
    fill: opts.fill ?? "#2D1E14",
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
const BIRD_PATH =
  "M 0 16 Q 18 0 34 14 Q 50 0 68 16 Q 48 10 34 22 Q 20 10 0 16 Z";

function buildCalvaryScene(
  w: number,
  hillTop: number,
  silhouetteColor: string
): Record<string, unknown>[] {
  const cx = Math.round(w / 2);
  return [
    // Hill silhouette
    pathObj({
      path: HILL_PATH,
      left: 0,
      top: hillTop,
      fill: silhouetteColor,
      scaleX: w / 1000,
      scaleY: 1.2,
    }),
    // Center main cross
    pathObj({
      path: CROSS_PATH,
      left: cx - 70,
      top: hillTop - 165,
      fill: silhouetteColor,
      scaleX: 1.4,
      scaleY: 1.45,
    }),
    // Left cross
    pathObj({
      path: CROSS_PATH,
      left: cx - Math.round(w * 0.28),
      top: hillTop - 105,
      fill: silhouetteColor,
      scaleX: 0.95,
      scaleY: 1.0,
    }),
    // Right cross
    pathObj({
      path: CROSS_PATH,
      left: cx + Math.round(w * 0.16),
      top: hillTop - 110,
      fill: silhouetteColor,
      scaleX: 0.95,
      scaleY: 1.05,
    }),
    // Birds in flight
    pathObj({
      path: BIRD_PATH,
      left: cx - Math.round(w * 0.25),
      top: hillTop - 160,
      fill: silhouetteColor,
      scaleX: 0.7,
      scaleY: 0.7,
      opacity: 0.85,
    }),
    pathObj({
      path: BIRD_PATH,
      left: cx + Math.round(w * 0.17),
      top: hillTop - 175,
      fill: silhouetteColor,
      scaleX: 0.65,
      scaleY: 0.65,
      opacity: 0.85,
    }),
  ];
}

function buildSunsetTemplate(opts: {
  id: string;
  name: string;
  format: "portrait" | "square" | "story" | "landscape";
  skyTop: string;
  skyBottom: string;
  silhouette: string;
  titleColor: string;
  subColor: string;
  eyebrow: string;
  title: string;
  scriptLine: string;
  dateInfo: string;
  footerInfo: string;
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
  const hillTop = Math.round(h * 0.75);

  const objects: Record<string, unknown>[] = [
    rectObj({
      left: 0,
      top: 0,
      width: w,
      height: h,
      fill: {
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: h },
        colorStops: [
          { offset: 0, color: opts.skyTop },
          { offset: 1, color: opts.skyBottom },
        ],
      },
    }),
    circleObj({
      left: Math.round(w / 2 - 140),
      top: hillTop - 210,
      radius: 140,
      fill: "#FEF3C7",
      opacity: 0.35,
    }),
    ...buildCalvaryScene(w, hillTop, opts.silhouette),
    rectObj({
      left: 0,
      top: hillTop + 120,
      width: w,
      height: h - (hillTop + 120),
      fill: opts.silhouette,
    }),
    textObj({
      text: opts.eyebrow.toUpperCase(),
      left: 60,
      top: Math.round(h * 0.08),
      width: w - 120,
      fontSize: opts.format === "landscape" ? 22 : 20,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "700",
      fill: opts.subColor,
      textAlign: "center",
      charSpacing: 160,
    }),
    textObj({
      text: opts.title,
      left: 50,
      top: Math.round(h * 0.14),
      width: w - 100,
      fontSize: opts.format === "story" ? 78 : opts.format === "square" ? 68 : 62,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.titleColor,
      textAlign: "center",
      lineHeight: 1.1,
    }),
    textObj({
      text: opts.scriptLine,
      left: 70,
      top: Math.round(h * 0.27),
      width: w - 140,
      fontSize: opts.format === "story" ? 44 : 36,
      fontFamily: "Playfair Display, serif",
      fontStyle: "italic",
      fill: opts.titleColor,
      textAlign: "center",
    }),
    textObj({
      text: opts.dateInfo,
      left: 70,
      top: Math.round(h * 0.37),
      width: w - 140,
      fontSize: 22,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "700",
      fill: opts.subColor,
      textAlign: "center",
      lineHeight: 1.5,
    }),
    textObj({
      text: opts.footerInfo,
      left: 70,
      top: h - 95,
      width: w - 140,
      fontSize: 20,
      fontWeight: "600",
      fill: "#FAF5EC",
      textAlign: "center",
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Good Friday Service",
    width: w,
    height: h,
    orientation: dims.orientation,
    dimensionLabel: dims.label,
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.silhouette,
    bgColor: opts.skyTop,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.skyTop, objects },
  };
}

function buildSplitFlyer(opts: {
  id: string;
  name: string;
  format: "square" | "portrait";
  leftSkyTop: string;
  leftSkyBottom: string;
  rightBg: string;
  primaryText: string;
  accentText: string;
  pillBg: string;
  dateLine: string;
  heading: string;
  scriptWord: string;
  hostLabel: string;
  timeInfo: string;
  churchLabel: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const w = opts.format === "square" ? 1080 : 794;
  const h = opts.format === "square" ? 1080 : 1123;
  const splitX = Math.round(w * 0.42);

  const objects: Record<string, unknown>[] = [
    // Left warm golden/amber photo-style panel
    rectObj({
      left: 0,
      top: 0,
      width: splitX + 24,
      height: h,
      fill: {
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: h },
        colorStops: [
          { offset: 0, color: opts.leftSkyTop },
          { offset: 1, color: opts.leftSkyBottom },
        ],
      },
    }),
    circleObj({
      left: Math.round(splitX * 0.25),
      top: Math.round(h * 0.22),
      radius: 120,
      fill: "#FFFBEB",
      opacity: 0.45,
    }),
    // Cross & hill silhouette on left panel
    pathObj({
      path: CROSS_PATH,
      left: Math.round(splitX * 0.42),
      top: Math.round(h * 0.46),
      fill: "#29180D",
      scaleX: 1.05,
      scaleY: 1.15,
    }),
    rectObj({
      left: 0,
      top: Math.round(h * 0.68),
      width: splitX + 20,
      height: Math.round(h * 0.32),
      fill: "#29180D",
      opacity: 0.92,
    }),
    // Right crisp white/cream panel
    rectObj({
      left: splitX,
      top: 0,
      width: w - splitX,
      height: h,
      fill: opts.rightBg,
    }),
    // Church label top-left
    textObj({
      text: opts.churchLabel,
      left: 36,
      top: 34,
      width: splitX - 50,
      fontSize: 16,
      fontWeight: "700",
      fill: "#3F230E",
      lineHeight: 1.35,
    }),
    // Top-right hall note
    textObj({
      text: "THE SERVICE WILL\nBE HELD INSIDE\nTHE CHURCH HALL",
      left: splitX + 30,
      top: 34,
      width: w - splitX - 64,
      fontSize: 13,
      fontWeight: "700",
      fill: "#57534E",
      textAlign: "right",
      lineHeight: 1.35,
    }),
    // Date
    textObj({
      text: opts.dateLine,
      left: splitX + 30,
      top: Math.round(h * 0.16),
      width: w - splitX - 60,
      fontSize: opts.format === "square" ? 44 : 38,
      fontFamily: "Playfair Display, serif",
      fontWeight: "700",
      fill: opts.primaryText,
      textAlign: "center",
      lineHeight: 1.15,
    }),
    // Heading
    textObj({
      text: opts.heading,
      left: splitX + 24,
      top: Math.round(h * 0.36),
      width: w - splitX - 48,
      fontSize: opts.format === "square" ? 72 : 56,
      fontFamily: "Montserrat, sans-serif",
      fontWeight: "900",
      fontStyle: "italic",
      fill: opts.primaryText,
      textAlign: "center",
      lineHeight: 1.05,
    }),
    textObj({
      text: opts.scriptWord,
      left: splitX + 24,
      top: Math.round(h * 0.58),
      width: w - splitX - 48,
      fontSize: opts.format === "square" ? 56 : 46,
      fontFamily: "Playfair Display, serif",
      fontStyle: "italic",
      fontWeight: "700",
      fill: opts.accentText,
      textAlign: "center",
    }),
    // Dark host pill
    rectObj({
      left: splitX + 44,
      top: Math.round(h * 0.72),
      width: w - splitX - 88,
      height: 50,
      fill: opts.pillBg,
      rx: 25,
      ry: 25,
    }),
    textObj({
      text: opts.hostLabel,
      left: splitX + 54,
      top: Math.round(h * 0.72) + 14,
      width: w - splitX - 108,
      fontSize: 16,
      fontWeight: "700",
      fill: "#FFFFFF",
      textAlign: "center",
    }),
    textObj({
      text: opts.timeInfo,
      left: splitX + 24,
      top: Math.round(h * 0.84),
      width: w - splitX - 48,
      fontSize: 17,
      fontWeight: "700",
      fill: opts.primaryText,
      textAlign: "center",
      lineHeight: 1.5,
    }),
  ];

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Good Friday Service",
    width: w,
    height: h,
    orientation: opts.format === "square" ? "Square" : "Portrait",
    dimensionLabel:
      opts.format === "square"
        ? "Square Post (1080 × 1080)"
        : "A4 Portrait (794 × 1123)",
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.accentText,
    bgColor: opts.rightBg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.rightBg, objects },
  };
}

export const GOOD_FRIDAY_VISUAL_TEMPLATES: GoEditTemplate[] = [
  // 1. Sunset Calvary Celebration (Image 2 style - Portrait)
  buildSunsetTemplate({
    id: "tpl-gf-sunset-calvary-portrait",
    name: "Sunset Calvary Good Friday",
    format: "portrait",
    skyTop: "#F5A27A",
    skyBottom: "#FCD39D",
    silhouette: "#1F120C",
    titleColor: "#111827",
    subColor: "#3F230E",
    eyebrow: "Join Us For A",
    title: "GOOD FRIDAY",
    scriptLine: "Celebration",
    dateInfo: "APRIL 7  |  10:00 AM\nChrist's Light Church",
    footerInfo: "Everyone Is Welcome!",
    tags: ["goodfriday", "sunset", "calvary", "crosses", "portrait"],
    popular: true,
  }),

  // 2. Espresso & Parchment Three Crosses (Image 3 style - Portrait)
  buildSunsetTemplate({
    id: "tpl-gf-parchment-three-crosses",
    name: "Parchment & Espresso Three Crosses",
    format: "portrait",
    skyTop: "#F3E8D8",
    skyBottom: "#EFE2CE",
    silhouette: "#462A15",
    titleColor: "#462A15",
    subColor: "#5C3A21",
    eyebrow: "Come Experience a Powerful Night of Worship",
    title: "Good Friday\nWorship",
    scriptLine: "Remembering His Sacrifice",
    dateInfo: "FRIDAY, APRIL 5  •  7:00 PM\nLiving Hope Christian Church",
    footerInfo: "18 Faith Blvd  •  (555) 987-6543",
    tags: ["goodfriday", "parchment", "espresso", "three-crosses", "worship"],
    popular: true,
  }),

  // 3. Split Warm Sunrise & White Flyer (Image 1 style - Square)
  buildSplitFlyer({
    id: "tpl-gf-split-amber-square",
    name: "Split Amber & White Good Friday",
    format: "square",
    leftSkyTop: "#FCD38D",
    leftSkyBottom: "#9A5B25",
    rightBg: "#FFFFFF",
    primaryText: "#713209",
    accentText: "#EA580C",
    pillBg: "#111111",
    dateLine: "29\nMARCH",
    heading: "GOOD\nFRIDAY",
    scriptWord: "Service",
    hostLabel: "HOST: PASTOR / CHURCH",
    timeInfo: "FROM: 8:00 AM TO 1:00 PM\nFOR MORE INFO: CALL US TODAY",
    churchLabel: "GRACE HAVEN CHURCH\nJoin Us For",
    tags: ["goodfriday", "split", "amber", "square", "modern"],
    popular: true,
  }),

  // 4. Split Warm Sunrise & White Flyer (Portrait A4)
  buildSplitFlyer({
    id: "tpl-gf-split-amber-portrait",
    name: "Split Amber & White Flyer (A4)",
    format: "portrait",
    leftSkyTop: "#FDE68A",
    leftSkyBottom: "#92400E",
    rightBg: "#FFFDFB",
    primaryText: "#7C2D12",
    accentText: "#D97706",
    pillBg: "#1C1917",
    dateLine: "GOOD\nFRIDAY",
    heading: "SEVEN\nWORDS",
    scriptWord: "Worship",
    hostLabel: "SPECIAL COMMUNION SERVICE",
    timeInfo: "12:00 PM – 3:00 PM\nMain Sanctuary  •  All Welcome",
    churchLabel: "NEW HOPE FELLOWSHIP\nHoly Week",
    tags: ["goodfriday", "split", "amber", "portrait"],
  }),

  // 5. Sunset Calvary Square Social Post
  buildSunsetTemplate({
    id: "tpl-gf-sunset-calvary-square",
    name: "Sunset Calvary Square Post",
    format: "square",
    skyTop: "#FB923C",
    skyBottom: "#FDE68A",
    silhouette: "#1C110A",
    titleColor: "#111827",
    subColor: "#431407",
    eyebrow: "Good Friday Service",
    title: "IT IS FINISHED",
    scriptLine: "John 19:30",
    dateInfo: "FRIDAY  •  6:30 PM\nGrace Community Church",
    footerInfo: "Communion & Quiet Reflection",
    tags: ["goodfriday", "sunset", "calvary", "square"],
  }),

  // 6. Crimson Dusk Calvary Story (1080x1920)
  buildSunsetTemplate({
    id: "tpl-gf-crimson-dusk-story",
    name: "Crimson Dusk Calvary Story",
    format: "story",
    skyTop: "#7F1D1D",
    skyBottom: "#F59E0B",
    silhouette: "#0F0706",
    titleColor: "#FFFFFF",
    subColor: "#FEF3C7",
    eyebrow: "Good Friday Evening",
    title: "AT THE\nCROSS",
    scriptLine: "Worship & Communion",
    dateInfo: "THIS FRIDAY AT 7:00 PM\nAll Are Welcome",
    footerInfo: "Isaiah 53:5  •  By His Wounds We Are Healed",
    tags: ["goodfriday", "crimson", "story", "calvary"],
  }),

  // 7. Golden Hour Calvary Widescreen (1920x1080)
  buildSunsetTemplate({
    id: "tpl-gf-golden-calvary-widescreen",
    name: "Golden Hour Calvary Screen",
    format: "landscape",
    skyTop: "#F59E0B",
    skyBottom: "#FEF3C7",
    silhouette: "#1C1917",
    titleColor: "#1C1917",
    subColor: "#451A03",
    eyebrow: "Welcome to Good Friday Worship",
    title: "THE POWER OF THE CROSS",
    scriptLine: "1 Corinthians 1:18",
    dateInfo: "GOOD FRIDAY SERVICE  •  7:00 PM",
    footerInfo: "Calvary Assembly",
    tags: ["goodfriday", "widescreen", "projection", "calvary"],
  }),

  // 8. Espresso & Parchment Square Post
  buildSunsetTemplate({
    id: "tpl-gf-parchment-square",
    name: "Parchment Three Crosses Square",
    format: "square",
    skyTop: "#F5EFE6",
    skyBottom: "#EAE0D0",
    silhouette: "#3E2723",
    titleColor: "#3E2723",
    subColor: "#5D4037",
    eyebrow: "Holy Week Service",
    title: "GOOD FRIDAY\nWORSHIP",
    scriptLine: "A Night of Prayer & Communion",
    dateInfo: "FRIDAY  •  7:00 PM\nLiving Hope Church",
    footerInfo: "Everyone Is Welcome",
    tags: ["goodfriday", "parchment", "square", "three-crosses"],
  }),

  // 9. Split Crimson & Cream Flyer (Square)
  buildSplitFlyer({
    id: "tpl-gf-split-crimson-square",
    name: "Split Crimson & Cream Flyer",
    format: "square",
    leftSkyTop: "#991B1B",
    leftSkyBottom: "#450A0A",
    rightBg: "#FAF7F2",
    primaryText: "#7F1D1D",
    accentText: "#B45309",
    pillBg: "#7F1D1D",
    dateLine: "GOOD\nFRIDAY",
    heading: "AT THE\nCROSS",
    scriptWord: "Communion",
    hostLabel: "7:00 PM  •  MAIN SANCTUARY",
    timeInfo: "SPECIAL CHOIR & MEDITATION\nInvite Your Friends & Family",
    churchLabel: "TRINITY CHAPEL\nHoly Week",
    tags: ["goodfriday", "split", "crimson", "square"],
  }),

  // 10. Twilight Indigo Calvary Portrait
  buildSunsetTemplate({
    id: "tpl-gf-twilight-calvary-portrait",
    name: "Twilight Indigo Calvary Poster",
    format: "portrait",
    skyTop: "#1E1B4B",
    skyBottom: "#C084FC",
    silhouette: "#09090B",
    titleColor: "#FFFFFF",
    subColor: "#E9D5FF",
    eyebrow: "Service of Shadows",
    title: "TENEBRAE\nSERVICE",
    scriptLine: "Good Friday Night",
    dateInfo: "FRIDAY  •  7:30 PM\nSt. Mark's Sanctuary",
    footerInfo: "Quiet Reflection & Candlelight",
    tags: ["goodfriday", "twilight", "indigo", "calvary"],
  }),

  // 11. Warm Peach Story Invite
  buildSunsetTemplate({
    id: "tpl-gf-peach-calvary-story",
    name: "Warm Peach Calvary Story",
    format: "story",
    skyTop: "#FDBA74",
    skyBottom: "#FEF3C7",
    silhouette: "#29180D",
    titleColor: "#29180D",
    subColor: "#7C2D12",
    eyebrow: "Join Us This Friday",
    title: "GOOD\nFRIDAY",
    scriptLine: "Celebration of Grace",
    dateInfo: "10:00 AM & 7:00 PM\nChrist's Light Church",
    footerInfo: "Everyone Is Welcome!",
    tags: ["goodfriday", "peach", "story", "calvary"],
  }),

  // 12. Charcoal & Gold Calvary Widescreen
  buildSunsetTemplate({
    id: "tpl-gf-charcoal-calvary-widescreen",
    name: "Charcoal & Gold Calvary Screen",
    format: "landscape",
    skyTop: "#27272A",
    skyBottom: "#52525B",
    silhouette: "#09090B",
    titleColor: "#FDE68A",
    subColor: "#E4E4E7",
    eyebrow: "Good Friday Communion",
    title: "GREATER LOVE",
    scriptLine: "John 15:13",
    dateInfo: "GOOD FRIDAY  •  6:30 PM",
    footerInfo: "Remembering the Sacrifice of Jesus",
    tags: ["goodfriday", "charcoal", "gold", "widescreen"],
  }),
];
