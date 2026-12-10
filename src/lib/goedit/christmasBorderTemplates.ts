import { GoEditTemplate } from "./types";

function rectObj(opts: {
  left: number;
  top: number;
  width: number;
  height: number;
  fill?: string;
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
    fill: opts.fill ?? "#C81E1E",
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
  fontStyle?: string;
  fill?: string;
  textAlign?: "left" | "center" | "right";
  charSpacing?: number;
  lineHeight?: number;
  opacity?: number;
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
    opacity: opts.opacity ?? 1,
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
  angle?: number;
  opacity?: number;
}) {
  return {
    type: "Path",
    path: opts.path,
    left: opts.left,
    top: opts.top,
    fill: opts.fill ?? "#1B5E20",
    stroke: opts.stroke ?? null,
    strokeWidth: opts.strokeWidth ?? 0,
    scaleX: opts.scaleX ?? 1,
    scaleY: opts.scaleY ?? 1,
    angle: opts.angle ?? 0,
    opacity: opts.opacity ?? 1,
    originX: "left",
    originY: "top",
  };
}

const PINE_SPRIG_PATH =
  "M50 92 L50 10 M50 25 L26 8 M50 25 L74 8 M50 42 L18 22 M50 42 L82 22 M50 60 L14 38 M50 60 L86 38 M50 78 L22 58 M50 78 L78 58";
const SNOWFLAKE_PATH =
  "M50 5 L50 95 M11 27 L89 73 M89 27 L11 73 M42 15 L50 24 L58 15 M42 85 L50 76 L58 85 M19 41 L27 36 L24 27 M76 73 L73 64 L81 59";
const SPARKLE_PATH =
  "M 50 4 C 54 36, 64 46, 96 50 C 64 54, 54 64, 50 96 C 46 64, 36 54, 4 50 C 36 46, 46 36, 50 4 Z";
const BOW_PATH =
  "M50 48 C34 26, 10 26, 14 48 C18 66, 38 60, 50 50 C62 60, 82 66, 86 48 C90 26, 66 26, 50 48 Z M46 52 L32 88 L44 82 L50 54 L56 82 L68 88 L54 52 Z";

function buildPineSprig(left: number, top: number, angle = 0, scale = 1, color = "#1F5E32") {
  return pathObj({
    path: PINE_SPRIG_PATH,
    left,
    top,
    fill: "transparent",
    stroke: color,
    strokeWidth: 4,
    scaleX: scale,
    scaleY: scale,
    angle,
  });
}

function buildHangingOrnament(x: number, stringLen: number, radius: number, ballColor: string, accentColor: string) {
  return [
    lineObj({ x1: x, y1: 0, x2: x, y2: stringLen, stroke: accentColor, strokeWidth: 1.5, opacity: 0.85 }),
    rectObj({ left: x - 6, top: stringLen - 6, width: 12, height: 8, fill: accentColor, rx: 2, ry: 2 }),
    circleObj({ left: x - radius, top: stringLen, radius, fill: ballColor, stroke: accentColor, strokeWidth: 1.5 }),
    circleObj({ left: x - radius * 0.45, top: stringLen + radius * 0.35, radius: radius * 0.22, fill: "#FFFFFF", opacity: 0.45 }),
  ];
}

function buildPineBorderObjects(w: number, h: number, green: string, red: string, gold: string): Record<string, unknown>[] {
  const objs: Record<string, unknown>[] = [];
  // Top & bottom pine sprigs
  for (let x = 30; x < w - 60; x += 115) {
    objs.push(buildPineSprig(x, -10, 175, 0.9, green));
    objs.push(buildPineSprig(x + 20, h - 75, 5, 0.9, green));
  }
  // Left & right pine sprigs
  for (let y = 70; y < h - 100; y += 130) {
    objs.push(buildPineSprig(-18, y, 88, 0.95, green));
    objs.push(buildPineSprig(w - 75, y, -88, 0.95, green));
  }
  // Red ornaments & gold bows along sides
  const midY = Math.round(h / 2);
  objs.push(
    circleObj({ left: 14, top: Math.round(h * 0.28), radius: 22, fill: red, stroke: gold, strokeWidth: 2 }),
    circleObj({ left: w - 58, top: Math.round(h * 0.28), radius: 22, fill: red, stroke: gold, strokeWidth: 2 }),
    pathObj({ path: BOW_PATH, left: 6, top: midY - 35, fill: red, stroke: gold, strokeWidth: 1.5, scaleX: 0.7, scaleY: 0.7 }),
    pathObj({ path: BOW_PATH, left: w - 76, top: midY - 35, fill: red, stroke: gold, strokeWidth: 1.5, scaleX: 0.7, scaleY: 0.7 }),
    circleObj({ left: 14, top: Math.round(h * 0.72), radius: 22, fill: red, stroke: gold, strokeWidth: 2 }),
    circleObj({ left: w - 58, top: Math.round(h * 0.72), radius: 22, fill: red, stroke: gold, strokeWidth: 2 }),
    pathObj({ path: SPARKLE_PATH, left: 26, top: 20, fill: gold, scaleX: 0.35, scaleY: 0.35 }),
    pathObj({ path: SPARKLE_PATH, left: w - 60, top: 20, fill: gold, scaleX: 0.35, scaleY: 0.35 })
  );
  return objs;
}

function buildProgramTemplate(opts: {
  id: string;
  name: string;
  bg: string;
  accent: string;
  ballColor: string;
  text: string;
  muted: string;
  eyebrow: string;
  heading: string;
  sub: string;
  rows: [string, string][];
  footer: string;
  tags: string[];
  popular?: boolean;
}): GoEditTemplate {
  const w = 794;
  const h = 1123;
  const objects: Record<string, unknown>[] = [
    ...buildHangingOrnament(62, 115, 24, opts.ballColor, opts.accent),
    ...buildHangingOrnament(w - 62, 115, 24, opts.ballColor, opts.accent),
    lineObj({ x1: 150, y1: 0, x2: 150, y2: 75, stroke: opts.accent, strokeWidth: 1.2, opacity: 0.7 }),
    pathObj({ path: SNOWFLAKE_PATH, left: 122, top: 75, fill: "transparent", stroke: opts.accent, strokeWidth: 2.5, scaleX: 0.55, scaleY: 0.55 }),
    lineObj({ x1: w - 150, y1: 0, x2: w - 150, y2: 75, stroke: opts.accent, strokeWidth: 1.2, opacity: 0.7 }),
    pathObj({ path: SNOWFLAKE_PATH, left: w - 178, top: 75, fill: "transparent", stroke: opts.accent, strokeWidth: 2.5, scaleX: 0.55, scaleY: 0.55 }),
    pathObj({ path: SPARKLE_PATH, left: w / 2 - 22, top: 44, fill: opts.accent, scaleX: 0.44, scaleY: 0.44 }),
    textObj({
      text: opts.heading,
      left: 70,
      top: 108,
      width: w - 140,
      fontSize: 50,
      fontFamily: "Cinzel, serif",
      fontWeight: "700",
      fill: opts.accent,
      textAlign: "center",
      lineHeight: 1.12,
    }),
    textObj({
      text: opts.sub,
      left: 80,
      top: 230,
      width: w - 160,
      fontSize: 19,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      fontWeight: "500",
      fill: opts.text,
      textAlign: "center",
    }),
    // Date / Time / Venue lines
    textObj({ text: "Date:", left: 78, top: 282, width: 80, fontSize: 16, fontWeight: "700", fill: opts.text }),
    lineObj({ x1: 128, y1: 304, x2: 375, y2: 304, stroke: opts.accent, strokeWidth: 1, opacity: 0.6 }),
    textObj({ text: "Time:", left: 405, top: 282, width: 80, fontSize: 16, fontWeight: "700", fill: opts.text }),
    lineObj({ x1: 455, y1: 304, x2: 716, y2: 304, stroke: opts.accent, strokeWidth: 1, opacity: 0.6 }),
    textObj({ text: "Venue:", left: 78, top: 326, width: 90, fontSize: 16, fontWeight: "700", fill: opts.text }),
    lineObj({ x1: 140, y1: 348, x2: 716, y2: 348, stroke: opts.accent, strokeWidth: 1, opacity: 0.6 }),
    // Table Header Pill
    rectObj({
      left: 76,
      top: 384,
      width: w - 152,
      height: 36,
      fill: "transparent",
      stroke: opts.accent,
      strokeWidth: 1.2,
      rx: 18,
      ry: 18,
    }),
    textObj({ text: "Time", left: 100, top: 392, width: 220, fontSize: 15, fontWeight: "700", fill: opts.accent }),
    textObj({ text: "Program", left: 370, top: 392, width: 320, fontSize: 15, fontWeight: "700", fill: opts.accent }),
  ];

  let y = 438;
  opts.rows.forEach(([time, prog]) => {
    objects.push(
      textObj({ text: time, left: 100, top: y, width: 240, fontSize: 14, fontWeight: "600", fill: opts.text }),
      textObj({ text: prog, left: 370, top: y, width: 340, fontSize: 14, fontWeight: "500", fill: opts.muted }),
      lineObj({ x1: 76, y1: y + 28, x2: w - 76, y2: y + 28, stroke: opts.accent, strokeWidth: 0.8, opacity: 0.35 })
    );
    y += 42;
  });

  objects.push(
    pathObj({ path: SPARKLE_PATH, left: 46, top: h - 92, fill: opts.accent, scaleX: 0.38, scaleY: 0.38 }),
    pathObj({ path: SPARKLE_PATH, left: w - 84, top: h - 92, fill: opts.accent, scaleX: 0.38, scaleY: 0.38 }),
    textObj({
      text: opts.footer.toUpperCase(),
      left: 90,
      top: h - 72,
      width: w - 180,
      fontSize: 15,
      fontWeight: "700",
      fill: opts.accent,
      textAlign: "center",
      charSpacing: 120,
    })
  );

  return {
    id: opts.id,
    name: opts.name,
    group: "Church Events",
    category: "Christmas Celebration",
    width: w,
    height: h,
    orientation: "Portrait",
    dimensionLabel: "A4 Portrait (794 × 1123)",
    popular: opts.popular ?? false,
    featured: opts.popular ?? false,
    accentColor: opts.accent,
    bgColor: opts.bg,
    tags: opts.tags,
    canvasJson: { version: "7.0.0", background: opts.bg, objects },
  };
}

export const CHRISTMAS_BORDER_TEMPLATES: GoEditTemplate[] = [
  // 1. Evergreen Pine & Red Ornament Border (Cream A4)
  {
    id: "tpl-xmas-evergreen-border-cream",
    name: "Evergreen Pine & Red Ornament Frame",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 794,
    height: 1123,
    orientation: "Portrait",
    dimensionLabel: "A4 Portrait (794 × 1123)",
    popular: true,
    featured: true,
    accentColor: "#B91C1C",
    bgColor: "#FAF4EA",
    tags: ["christmas", "pine", "border", "frame", "cream", "ornament"],
    canvasJson: {
      version: "7.0.0",
      background: "#FAF4EA",
      objects: [
        ...buildPineBorderObjects(794, 1123, "#1E5631", "#C81E1E", "#D4A843"),
        textObj({
          text: "MERRY CHRISTMAS",
          left: 120,
          top: 320,
          width: 554,
          fontSize: 48,
          fontFamily: "Cinzel, serif",
          fontWeight: "700",
          fill: "#991B1B",
          textAlign: "center",
        }),
        textObj({
          text: "Click to add your church invitation, programme details, or scripture greeting.",
          left: 140,
          top: 440,
          width: 514,
          fontSize: 22,
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fill: "#374151",
          textAlign: "center",
          lineHeight: 1.5,
        }),
        textObj({
          text: "DECEMBER 25  •  10:00 AM\nGrace Fellowship Church",
          left: 140,
          top: 660,
          width: 514,
          fontSize: 20,
          fontWeight: "700",
          fill: "#1E5631",
          textAlign: "center",
          lineHeight: 1.5,
        }),
      ],
    },
  },

  // 2. Snowy Red Baubles & Candy Cane Frame (White A4)
  {
    id: "tpl-xmas-snowy-baubles-frame",
    name: "Snowy Red Baubles & Candy Cane Frame",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 794,
    height: 1123,
    orientation: "Portrait",
    dimensionLabel: "A4 Portrait (794 × 1123)",
    popular: true,
    featured: true,
    accentColor: "#DC2626",
    bgColor: "#F8FAFC",
    tags: ["christmas", "snow", "baubles", "candycane", "white", "frame"],
    canvasJson: {
      version: "7.0.0",
      background: "#F8FAFC",
      objects: [
        buildPineSprig(40, -15, 175, 1.0, "#166534"),
        buildPineSprig(220, -15, 170, 0.9, "#15803D"),
        buildPineSprig(440, -15, 185, 0.95, "#166534"),
        buildPineSprig(640, -15, 175, 1.0, "#15803D"),
        ...buildHangingOrnament(140, 120, 34, "#DC2626", "#D4A843"),
        ...buildHangingOrnament(275, 70, 24, "#B91C1C", "#D4A843"),
        ...buildHangingOrnament(515, 85, 28, "#DC2626", "#D4A843"),
        ...buildHangingOrnament(665, 130, 32, "#991B1B", "#D4A843"),
        buildPineSprig(20, 980, 20, 1.1, "#166534"),
        buildPineSprig(650, 990, -20, 1.1, "#15803D"),
        circleObj({ left: 65, top: 990, radius: 26, fill: "#DC2626", stroke: "#D4A843", strokeWidth: 2 }),
        circleObj({ left: 685, top: 1005, radius: 22, fill: "#B91C1C", stroke: "#D4A843", strokeWidth: 2 }),
        pathObj({ path: SNOWFLAKE_PATH, left: 60, top: 450, fill: "transparent", stroke: "#CBD5E1", strokeWidth: 2, scaleX: 0.7, scaleY: 0.7 }),
        pathObj({ path: SNOWFLAKE_PATH, left: 660, top: 620, fill: "transparent", stroke: "#CBD5E1", strokeWidth: 2, scaleX: 0.7, scaleY: 0.7 }),
        textObj({
          text: "CHRISTMAS\nCELEBRATION",
          left: 110,
          top: 340,
          width: 574,
          fontSize: 54,
          fontFamily: "Playfair Display, serif",
          fontWeight: "700",
          fill: "#991B1B",
          textAlign: "center",
        }),
        textObj({
          text: "Add your custom Christmas message, service times, or event invitation here.",
          left: 130,
          top: 520,
          width: 534,
          fontSize: 22,
          fill: "#334155",
          textAlign: "center",
          lineHeight: 1.5,
        }),
      ],
    },
  },

  // 3. Burgundy Christmas Concert Program (Exact Image 3 style)
  buildProgramTemplate({
    id: "tpl-xmas-burgundy-concert-program",
    name: "Burgundy Christmas Concert Program",
    bg: "#4A090F",
    accent: "#E8C374",
    ballColor: "#6B111A",
    text: "#FFFFFF",
    muted: "#FDE8E8",
    eyebrow: "Christmas Concert",
    heading: "CHRISTMAS\nCONCERT PROGRAM",
    sub: "Celebrate the Magic of Christmas Through Music",
    rows: [
      ["5:00 – 5:30 PM", "Guest Arrival & Prelude"],
      ["5:30 – 5:40 PM", "Opening Ceremony"],
      ["5:40 – 5:50 PM", "Opening Prayer"],
      ["5:50 – 6:05 PM", "Christmas Choir Performance"],
      ["6:05 – 6:20 PM", "Solo Vocal Performance"],
      ["6:20 – 6:35 PM", "Children's Christmas Choir"],
      ["6:35 – 6:50 PM", "Instrumental Performance"],
      ["6:50 – 7:15 PM", "Christmas Musical Medley"],
      ["7:15 – 7:35 PM", "Christmas Message"],
      ["7:35 – 8:00 PM", "Grand Choir Finale & Sing-Along"],
    ],
    footer: "Merry Christmas and Happy Holidays!",
    tags: ["christmas", "concert", "program", "schedule", "burgundy", "gold"],
    popular: true,
  }),

  // 4. Forest Green Carols Service Program
  buildProgramTemplate({
    id: "tpl-xmas-forest-carols-program",
    name: "Forest Green Carols Program",
    bg: "#0F2A1D",
    accent: "#F3C969",
    ballColor: "#991B1B",
    text: "#FFFFFF",
    muted: "#D1FAE5",
    eyebrow: "Service of Lessons & Carols",
    heading: "CHRISTMAS\nCAROLS PROGRAM",
    sub: "An Evening of Scripture, Hymns & Candlelight",
    rows: [
      ["6:00 PM", "Organ Prelude & Seating"],
      ["6:10 PM", "Processional Hymn: O Come All Ye Faithful"],
      ["6:20 PM", "Welcome & Opening Prayer"],
      ["6:30 PM", "First Lesson & Choir Anthem"],
      ["6:45 PM", "Congregational Carol: Hark! The Herald Angels"],
      ["7:00 PM", "Youth & Children's Presentation"],
      ["7:15 PM", "Christmas Homily"],
      ["7:35 PM", "Candlelighting & Silent Night"],
      ["7:50 PM", "Benediction & Recessional"],
    ],
    footer: "Joy to the World  •  The Lord Has Come",
    tags: ["christmas", "carols", "program", "green", "gold"],
  }),

  // 5. Midnight Navy Candlelight Program
  buildProgramTemplate({
    id: "tpl-xmas-navy-candlelight-program",
    name: "Midnight Navy Candlelight Program",
    bg: "#0B132B",
    accent: "#FBBF24",
    ballColor: "#1E3A8A",
    text: "#FFFFFF",
    muted: "#E2E8F0",
    eyebrow: "Christmas Eve",
    heading: "CANDLELIGHT\nSERVICE PROGRAM",
    sub: "Christmas Eve Worship & Holy Communion",
    rows: [
      ["7:00 PM", "Gathering & Acoustic Carols"],
      ["7:10 PM", "Call to Worship & Lighting of Christ Candle"],
      ["7:20 PM", "Reading: Isaiah 9:2-7"],
      ["7:30 PM", "Choir Special: O Holy Night"],
      ["7:40 PM", "Reading: Luke 2:1-20"],
      ["7:50 PM", "Christmas Eve Message"],
      ["8:10 PM", "Sacrament of Holy Communion"],
      ["8:25 PM", "Silent Night by Candlelight"],
      ["8:35 PM", "Blessing & Dismissal"],
    ],
    footer: "Unto Us a Savior Is Born",
    tags: ["christmas", "candlelight", "program", "navy", "eve"],
  }),

  // 6. Cream & Crimson Christmas Worship Program
  buildProgramTemplate({
    id: "tpl-xmas-cream-worship-program",
    name: "Ivory & Crimson Christmas Program",
    bg: "#FAF6EE",
    accent: "#991B1B",
    ballColor: "#166534",
    text: "#1F2937",
    muted: "#4B5563",
    eyebrow: "Christmas Morning",
    heading: "CHRISTMAS DAY\nWORSHIP PROGRAM",
    sub: "Celebrating the Birth of Jesus Christ",
    rows: [
      ["9:30 AM", "Welcome & Christmas Carols"],
      ["9:45 AM", "Invocation & Opening Prayer"],
      ["9:55 AM", "Children's Nativity Choir"],
      ["10:10 AM", "Scripture Reading: Matthew 1:18-25"],
      ["10:20 AM", "Special Musical Offering"],
      ["10:35 AM", "Christmas Sermon"],
      ["11:00 AM", "Offertory & Prayer of Thanksgiving"],
      ["11:10 AM", "Closing Hymn: Joy to the World"],
      ["11:20 AM", "Benediction & Fellowship"],
    ],
    footer: "Emmanuel — God With Us",
    tags: ["christmas", "program", "ivory", "crimson", "morning"],
  }),

  // 7. Evergreen Pine Square Social Border (1080x1080)
  {
    id: "tpl-xmas-pine-square-border",
    name: "Evergreen Pine Square Post Frame",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 1080,
    height: 1080,
    orientation: "Square",
    dimensionLabel: "Square Post (1080 × 1080)",
    accentColor: "#1E5631",
    bgColor: "#FAF4EA",
    tags: ["christmas", "pine", "square", "border", "social"],
    canvasJson: {
      version: "7.0.0",
      background: "#FAF4EA",
      objects: [
        ...buildPineBorderObjects(1080, 1080, "#1E5631", "#C81E1E", "#D4A843"),
        textObj({
          text: "CHRISTMAS\nAT GRACE",
          left: 160,
          top: 300,
          width: 760,
          fontSize: 68,
          fontFamily: "Cinzel, serif",
          fontWeight: "700",
          fill: "#991B1B",
          textAlign: "center",
        }),
        textObj({
          text: "Join us for carols, candlelight, and a message of hope.",
          left: 180,
          top: 520,
          width: 720,
          fontSize: 28,
          fill: "#374151",
          textAlign: "center",
        }),
        textObj({
          text: "DEC 24 @ 6 PM  |  DEC 25 @ 10 AM",
          left: 180,
          top: 690,
          width: 720,
          fontSize: 24,
          fontWeight: "700",
          fill: "#1E5631",
          textAlign: "center",
        }),
      ],
    },
  },

  // 8. Snowy Baubles Square Frame (1080x1080)
  {
    id: "tpl-xmas-snowy-square-frame",
    name: "Snowy Red Baubles Square Post",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 1080,
    height: 1080,
    orientation: "Square",
    dimensionLabel: "Square Post (1080 × 1080)",
    accentColor: "#DC2626",
    bgColor: "#F8FAFC",
    tags: ["christmas", "snow", "square", "baubles"],
    canvasJson: {
      version: "7.0.0",
      background: "#F8FAFC",
      objects: [
        buildPineSprig(70, -15, 175, 1.1, "#166534"),
        buildPineSprig(340, -15, 175, 1.0, "#15803D"),
        buildPineSprig(620, -15, 185, 1.0, "#166534"),
        buildPineSprig(870, -15, 175, 1.1, "#15803D"),
        ...buildHangingOrnament(180, 140, 38, "#DC2626", "#D4A843"),
        ...buildHangingOrnament(400, 90, 28, "#B91C1C", "#D4A843"),
        ...buildHangingOrnament(690, 100, 30, "#DC2626", "#D4A843"),
        ...buildHangingOrnament(900, 145, 36, "#991B1B", "#D4A843"),
        textObj({
          text: "JOY TO\nTHE WORLD",
          left: 150,
          top: 370,
          width: 780,
          fontSize: 72,
          fontFamily: "Playfair Display, serif",
          fontWeight: "700",
          fill: "#991B1B",
          textAlign: "center",
        }),
        textObj({
          text: "Wishing you a blessed and joyful Christmas!",
          left: 180,
          top: 620,
          width: 720,
          fontSize: 28,
          fill: "#334155",
          textAlign: "center",
        }),
      ],
    },
  },

  // 9. Royal Gold & Charcoal Nativity Program
  buildProgramTemplate({
    id: "tpl-xmas-charcoal-nativity-program",
    name: "Charcoal & Gold Nativity Program",
    bg: "#14181F",
    accent: "#F5B92E",
    ballColor: "#991B1B",
    text: "#FFFFFF",
    muted: "#E5E7EB",
    eyebrow: "Nativity Presentation",
    heading: "CHRISTMAS\nNATIVITY PROGRAM",
    sub: "The Story of Bethlehem Told in Drama & Song",
    rows: [
      ["5:30 PM", "Prelude & Welcome"],
      ["5:40 PM", "Scene 1: The Annunciation"],
      ["5:55 PM", "Scene 2: Journey to Bethlehem"],
      ["6:10 PM", "Scene 3: No Room at the Inn"],
      ["6:25 PM", "Scene 4: The Manger & Shepherds"],
      ["6:40 PM", "Scene 5: Visit of the Wise Men"],
      ["6:55 PM", "Choir Finale: O Come Let Us Adore Him"],
      ["7:10 PM", "Pastor's Christmas Message"],
      ["7:30 PM", "Closing Prayer & Refreshments"],
    ],
    footer: "For Unto Us a Child Is Born — Isaiah 9:6",
    tags: ["christmas", "nativity", "program", "gold", "charcoal"],
  }),

  // 10. Plum & Gold Christmas Eve Choir Program
  buildProgramTemplate({
    id: "tpl-xmas-plum-choir-program",
    name: "Plum & Gold Christmas Choir Program",
    bg: "#2D0A22",
    accent: "#FDE68A",
    ballColor: "#7E1D5E",
    text: "#FFFFFF",
    muted: "#FCE7F3",
    eyebrow: "Annual Choir Night",
    heading: "CHRISTMAS\nCHOIR PROGRAM",
    sub: "A Night of Sacred Christmas Classics",
    rows: [
      ["6:30 PM", "Sanctuary Brass Opening"],
      ["6:40 PM", "Processional: Once in Royal David's City"],
      ["6:50 PM", "Opening Prayer"],
      ["7:00 PM", "Part I: Promise of the Messiah"],
      ["7:20 PM", "Part II: Birth of the King"],
      ["7:40 PM", "Solo & Duet Meditations"],
      ["7:55 PM", "Part III: Hallelujah Chorus"],
      ["8:15 PM", "Closing Carols & Blessing"],
    ],
    footer: "Gloria in Excelsis Deo",
    tags: ["christmas", "choir", "program", "plum", "gold"],
  }),

  // 11. Evergreen Pine & Bow Story Frame (1080x1920)
  {
    id: "tpl-xmas-pine-story-frame",
    name: "Evergreen Pine & Bow Story Frame",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 1080,
    height: 1920,
    orientation: "Portrait",
    dimensionLabel: "Story / Reel (1080 × 1920)",
    accentColor: "#B91C1C",
    bgColor: "#FAF4EA",
    tags: ["christmas", "pine", "story", "frame", "bow"],
    canvasJson: {
      version: "7.0.0",
      background: "#FAF4EA",
      objects: [
        ...buildPineBorderObjects(1080, 1920, "#1E5631", "#C81E1E", "#D4A843"),
        textObj({
          text: "YOU'RE\nINVITED",
          left: 160,
          top: 520,
          width: 760,
          fontSize: 82,
          fontFamily: "Cinzel, serif",
          fontWeight: "700",
          fill: "#991B1B",
          textAlign: "center",
        }),
        textObj({
          text: "Christmas Eve Candlelight\n& Carols Service",
          left: 160,
          top: 820,
          width: 760,
          fontSize: 38,
          fontFamily: "Playfair Display, serif",
          fill: "#1E5631",
          textAlign: "center",
          lineHeight: 1.4,
        }),
        textObj({
          text: "DEC 24  •  7:00 PM\nMain Sanctuary",
          left: 180,
          top: 1120,
          width: 720,
          fontSize: 32,
          fontWeight: "700",
          fill: "#1F2937",
          textAlign: "center",
          lineHeight: 1.5,
        }),
      ],
    },
  },

  // 12. Crimson & Gold Widescreen Christmas Program (1920x1080)
  {
    id: "tpl-xmas-widescreen-program",
    name: "Crimson & Gold Widescreen Program",
    group: "Church Events",
    category: "Christmas Celebration",
    width: 1920,
    height: 1080,
    orientation: "Landscape",
    dimensionLabel: "Widescreen (1920 × 1080)",
    accentColor: "#E8C374",
    bgColor: "#4A090F",
    tags: ["christmas", "widescreen", "program", "burgundy"],
    canvasJson: {
      version: "7.0.0",
      background: "#4A090F",
      objects: [
        ...buildHangingOrnament(140, 140, 34, "#6B111A", "#E8C374"),
        ...buildHangingOrnament(1780, 140, 34, "#6B111A", "#E8C374"),
        rectObj({ left: 90, top: 80, width: 1740, height: 920, fill: "transparent", stroke: "#E8C374", strokeWidth: 2, rx: 16, ry: 16, opacity: 0.5 }),
        textObj({
          text: "CHRISTMAS CONCERT PROGRAM",
          left: 220,
          top: 120,
          width: 1480,
          fontSize: 64,
          fontFamily: "Cinzel, serif",
          fontWeight: "700",
          fill: "#E8C374",
          textAlign: "center",
        }),
        textObj({
          text: "5:30 PM  Opening Prayer & Carols\n6:00 PM  Christmas Choir Performance\n6:30 PM  Children's Nativity Presentation",
          left: 160,
          top: 360,
          width: 760,
          fontSize: 30,
          fill: "#FFFFFF",
          lineHeight: 2.0,
        }),
        textObj({
          text: "7:00 PM  Christmas Message\n7:30 PM  Grand Choir Finale\n8:00 PM  Candlelight Sing-Along",
          left: 1020,
          top: 360,
          width: 760,
          fontSize: 30,
          fill: "#FFFFFF",
          lineHeight: 2.0,
        }),
      ],
    },
  },
];
