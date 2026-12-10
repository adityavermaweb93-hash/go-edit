"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ActiveSelection,
  Canvas,
  Circle,
  FabricImage,
  FabricObject,
  Gradient,
  Line,
  Path,
  Rect,
  Shadow,
  Textbox,
  Triangle,
  filters,
} from "fabric";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Eye,
  Save,
  Download,
  Share2,
  LayoutTemplate,
  Shapes,
  Type,
  Upload,
  Palette,
  Image as ImageIcon,
  Trash2,
  Copy,
  Layers,
  ArrowUp,
  ArrowDown,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  SlidersHorizontal,
  Check,
  Loader2,
  Crop,
  RotateCw,
  X,
  FlipHorizontal2,
  FlipVertical2,
  Lock,
  Unlock,
  Grid3x3,
  ChevronsUp,
  ChevronsDown,
  LayoutGrid,
  BookOpen,
  Briefcase,
  Sparkles,
} from "lucide-react";
import {
  BACKGROUND_PRESETS,
  BIBLE_VERSE_PRESETS,
  BUILTIN_PHOTOS,
  EDITOR_FONTS,
  VECTOR_ELEMENTS,
  VectorElementItem,
} from "@/lib/goedit/elements";
import { GOEDIT_TEMPLATES } from "@/lib/goedit/templates";
import { guestStorage } from "@/lib/goedit/storage";
import {
  GoEditAssetRecord,
  GoEditTemplate,
  GoEditUserProfile,
} from "@/lib/goedit/types";
import { TemplatePreview } from "../TemplatePreview";
import { ExportModal } from "./ExportModal";
import { PreviewModal } from "./PreviewModal";
import { LayerPanel } from "./LayerPanel";
import { CollageTab } from "./CollageTab";
import { ProgrammeBuilderTab } from "./ProgrammeBuilderTab";
import { BrandKitTab } from "./BrandKitTab";
import { AiAssistantTab } from "./AiAssistantTab";

type LeftTab =
  | "templates"
  | "elements"
  | "text"
  | "uploads"
  | "backgrounds"
  | "photos"
  | "collage"
  | "programme"
  | "brandkit"
  | "ai";

interface DesignEditorProps {
  designId?: string;
  templateId?: string;
  adminTemplateId?: string;
  initialWidth?: number;
  initialHeight?: number;
  initialLabel?: string;
  initialTitle?: string;
  initialTab?: string;
}

interface InspectorState {
  kind: "none" | "text" | "image" | "shape";
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  angle: number;
  // Text
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  fontStyle: string;
  underline: boolean;
  textAlign: string;
  charSpacing: number;
  lineHeight: number;
  textBgColor: string;
  // Shape
  rx: number;
  // Image
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  filterPreset: "none" | "grayscale" | "sepia";
  // Shadow & Lock
  hasShadow: boolean;
  shadowColor: string;
  shadowBlur: number;
  locked: boolean;
}

const DEFAULT_INSPECTOR: InspectorState = {
  kind: "none",
  fill: "#14181F",
  stroke: "#D4A843",
  strokeWidth: 0,
  opacity: 1,
  angle: 0,
  fontFamily: "Plus Jakarta Sans, sans-serif",
  fontSize: 32,
  fontWeight: "normal",
  fontStyle: "normal",
  underline: false,
  textAlign: "left",
  charSpacing: 0,
  lineHeight: 1.25,
  textBgColor: "",
  rx: 0,
  brightness: 0,
  contrast: 0,
  saturation: 0,
  blur: 0,
  filterPreset: "none",
  hasShadow: false,
  shadowColor: "#000000",
  shadowBlur: 12,
  locked: false,
};

export function DesignEditor({
  designId: initialDesignId,
  templateId,
  adminTemplateId,
  initialWidth = 794,
  initialHeight = 1123,
  initialLabel = "A4 Portrait (794 × 1123)",
  initialTitle = "Untitled Church Design",
  initialTab,
}: DesignEditorProps) {
  const router = useRouter();
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<Canvas | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const [user, setUser] = useState<GoEditUserProfile | null>(null);
  const [currentDesignId, setCurrentDesignId] = useState<string | undefined>(
    initialDesignId
  );
  const [title, setTitle] = useState(initialTitle);
  const [category, setCategory] = useState("Custom");
  const [docWidth, setDocWidth] = useState(initialWidth);
  const [docHeight, setDocHeight] = useState(initialHeight);
  const [dimensionLabel, setDimensionLabel] = useState(initialLabel);
  const [canvasBg, setCanvasBg] = useState("#FFFFFF");

  const validTabs: LeftTab[] = [
    "templates",
    "elements",
    "text",
    "uploads",
    "backgrounds",
    "photos",
    "collage",
    "programme",
    "brandkit",
    "ai",
  ];
  const resolvedInitialTab: LeftTab =
    initialTab && validTabs.includes(initialTab as LeftTab)
      ? (initialTab as LeftTab)
      : "elements";

  const [zoom, setZoom] = useState(0.55);
  const [leftTab, setLeftTab] = useState<LeftTab>(resolvedInitialTab);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);

  const [inspector, setInspector] = useState<InspectorState>(DEFAULT_INSPECTOR);
  const [saveStatus, setSaveStatus] = useState<
    "Saved" | "Saving..." | "Unsaved changes"
  >("Saved");
  const [assets, setAssets] = useState<GoEditAssetRecord[]>([]);
  const [cmsTemplates, setCmsTemplates] =
    useState<GoEditTemplate[]>(GOEDIT_TEMPLATES);
  const [cmsVerses, setCmsVerses] = useState(BIBLE_VERSE_PRESETS);
  const [cmsBackgrounds, setCmsBackgrounds] = useState(BACKGROUND_PRESETS);

  const [exportOpen, setExportOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [showFrameGallery, setShowFrameGallery] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const snapToGridRef = useRef(false);
  snapToGridRef.current = snapToGrid;
  const [layerRevision, setLayerRevision] = useState(0);
  const [customFonts, setCustomFonts] = useState<{ label: string; value: string }[]>([]);

  // Undo / Redo history
  const historyRef = useRef<string[]>([]);
  const historyIdxRef = useRef<number>(-1);
  const isRestoringRef = useRef(false);
  const clipboardRef = useRef<FabricObject | null>(null);
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync inspector from active Fabric object
  const syncInspector = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const obj = canvas.getActiveObject();
    if (!obj) {
      setInspector(DEFAULT_INSPECTOR);
      return;
    }

    const type = (obj.type || "").toLowerCase();
    const sh = obj.shadow as Shadow | null | undefined;
    const commonShadow = {
      hasShadow: Boolean(sh),
      shadowColor: sh?.color || "#000000",
      shadowBlur: sh?.blur ?? 12,
      locked: Boolean(obj.lockMovementX && obj.lockMovementY),
    };

    if (type === "textbox" || type === "i-text" || type === "text") {
      const tb = obj as Textbox;
      setInspector({
        ...DEFAULT_INSPECTOR,
        ...commonShadow,
        kind: "text",
        fill: typeof tb.fill === "string" ? tb.fill : "#14181F",
        stroke: typeof tb.stroke === "string" ? tb.stroke : "#000000",
        strokeWidth: tb.strokeWidth ?? 0,
        opacity: tb.opacity ?? 1,
        angle: Math.round(tb.angle ?? 0),
        fontFamily: tb.fontFamily || "Plus Jakarta Sans, sans-serif",
        fontSize: Math.round(tb.fontSize || 28),
        fontWeight: String(tb.fontWeight || "normal"),
        fontStyle: tb.fontStyle || "normal",
        underline: Boolean(tb.underline),
        textAlign: tb.textAlign || "left",
        charSpacing: tb.charSpacing || 0,
        lineHeight: tb.lineHeight || 1.25,
        textBgColor: typeof tb.backgroundColor === "string" ? tb.backgroundColor : "",
      });
    } else if (type === "image") {
      const img = obj as FabricImage;
      setInspector({
        ...DEFAULT_INSPECTOR,
        ...commonShadow,
        kind: "image",
        stroke: typeof img.stroke === "string" ? img.stroke : "#D4A843",
        strokeWidth: img.strokeWidth ?? 0,
        opacity: img.opacity ?? 1,
        angle: Math.round(img.angle ?? 0),
      });
    } else {
      setInspector({
        ...DEFAULT_INSPECTOR,
        ...commonShadow,
        kind: "shape",
        fill: typeof obj.fill === "string" ? obj.fill : "#14181F",
        stroke: typeof obj.stroke === "string" ? obj.stroke : "#D4A843",
        strokeWidth: obj.strokeWidth ?? 0,
        opacity: obj.opacity ?? 1,
        angle: Math.round(obj.angle ?? 0),
        rx: (obj as Rect).rx ?? 0,
      });
    }
  }, []);

  // Compute responsive fit zoom
  const fitCanvasToViewport = useCallback(
    (w: number, h: number) => {
      const el = workspaceRef.current;
      if (!el) return;
      const padX = window.innerWidth < 768 ? 32 : 80;
      const padY = window.innerWidth < 768 ? 48 : 80;
      const availW = Math.max(240, el.clientWidth - padX);
      const availH = Math.max(240, el.clientHeight - padY);
      const nextZoom = Math.min(availW / w, availH / h, 1);
      setZoom(Number(Math.max(0.18, nextZoom).toFixed(2)));
    },
    []
  );

  // Apply zoom to Fabric canvas
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setZoom(zoom);
    canvas.setDimensions({
      width: Math.round(docWidth * zoom),
      height: Math.round(docHeight * zoom),
    });
    canvas.requestRenderAll();
  }, [zoom, docWidth, docHeight]);

  // Generate clean export DataURL at full resolution
  const getExportDataUrl = useCallback(
    (options: {
      format: "png" | "jpeg";
      multiplier: number;
      quality: number;
      transparent?: boolean;
    }) => {
      const canvas = fabricRef.current;
      if (!canvas) return null;
      const prevZoom = canvas.getZoom();
      const prevBg = canvas.backgroundColor;
      const active = canvas.getActiveObject();
      canvas.discardActiveObject();
      if (options.transparent && options.format === "png") {
        canvas.backgroundColor = "transparent";
      }
      canvas.setZoom(1);
      canvas.setDimensions({ width: docWidth, height: docHeight });
      canvas.requestRenderAll();

      const dataUrl = canvas.toDataURL({
        format: options.format,
        multiplier: options.multiplier,
        quality: options.quality,
      });

      if (options.transparent && options.format === "png") {
        canvas.backgroundColor = prevBg;
      }
      canvas.setZoom(prevZoom);
      canvas.setDimensions({
        width: Math.round(docWidth * prevZoom),
        height: Math.round(docHeight * prevZoom),
      });
      if (active) canvas.setActiveObject(active);
      canvas.requestRenderAll();
      return dataUrl;
    },
    [docWidth, docHeight]
  );

  // Save design (manual or autosave)
  const persistDesign = useCallback(
    async (targetStatus?: "DRAFT" | "SAVED") => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      setSaveStatus("Saving...");

      const jsonStr = JSON.stringify(canvas.toJSON());
      const thumb = getExportDataUrl({
        format: "jpeg",
        multiplier: Math.min(0.4, 360 / Math.max(docWidth, docHeight)),
        quality: 0.72,
      });

      try {
        if (adminTemplateId) {
          const res = await fetch(`/api/goedit/admin/templates/${adminTemplateId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: title,
              width: docWidth,
              height: docHeight,
              dimensionLabel,
              bgColor: canvasBg,
              canvasJson: jsonStr,
            }),
          });
          if (!res.ok) throw new Error("Admin template save failed");
          setSaveStatus("Saved");
          return;
        }
        if (user) {
          if (currentDesignId && !currentDesignId.startsWith("guest_")) {
            const res = await fetch(`/api/goedit/designs/${currentDesignId}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                title,
                category,
                width: docWidth,
                height: docHeight,
                dimensionLabel,
                canvasJson: jsonStr,
                thumbnail: thumb,
                ...(targetStatus ? { status: targetStatus } : {}),
              }),
            });
            if (!res.ok) throw new Error("Save failed");
          } else {
            const res = await fetch("/api/goedit/designs", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                title,
                category,
                templateId: templateId || null,
                width: docWidth,
                height: docHeight,
                dimensionLabel,
                canvasJson: jsonStr,
                thumbnail: thumb,
                status: targetStatus || "DRAFT",
              }),
            });
            if (res.ok) {
              const data = await res.json();
              setCurrentDesignId(data.design.id);
              window.history.replaceState(null, "", `/editor/${data.design.id}`);
            }
          }
        } else {
          const saved = guestStorage.saveDesign({
            id: currentDesignId,
            title,
            category,
            templateId: templateId || null,
            width: docWidth,
            height: docHeight,
            dimensionLabel,
            canvasJson: jsonStr,
            thumbnail: thumb,
            status: targetStatus || "DRAFT",
          });
          if (!currentDesignId) {
            setCurrentDesignId(saved.id);
            window.history.replaceState(null, "", `/editor/${saved.id}`);
          }
        }
        setSaveStatus("Saved");
      } catch {
        setSaveStatus("Unsaved changes");
      }
    },
    [
      adminTemplateId,
      canvasBg,
      user,
      currentDesignId,
      title,
      category,
      docWidth,
      docHeight,
      dimensionLabel,
      templateId,
      getExportDataUrl,
    ]
  );

  // Push history & schedule autosave
  const recordChange = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || isRestoringRef.current) return;
    const snap = JSON.stringify(canvas.toJSON());
    const nextHistory = historyRef.current.slice(0, historyIdxRef.current + 1);
    nextHistory.push(snap);
    if (nextHistory.length > 40) nextHistory.shift();
    historyRef.current = nextHistory;
    historyIdxRef.current = nextHistory.length - 1;

    setSaveStatus("Unsaved changes");
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(() => {
      persistDesign();
    }, 2500);
  }, [persistDesign]);

  // Initialize Canvas, Auth & Load Initial Document
  useEffect(() => {
    let mounted = true;
    let fabricCanvas: Canvas | null = null;

    async function bootstrap() {
      // 1. Check auth & load CMS data
      let sessionUser: GoEditUserProfile | null = null;
      let loadedCmsTemplates: GoEditTemplate[] = GOEDIT_TEMPLATES;
      try {
        const [res, cmsRes] = await Promise.all([
          fetch("/api/goedit/auth/me"),
          fetch("/api/goedit/cms"),
        ]);
        const data = await res.json();
        sessionUser = data.user || null;
        if (mounted) setUser(sessionUser);
        if (cmsRes.ok) {
          const cmsData = await cmsRes.json();
          if (Array.isArray(cmsData.templates) && cmsData.templates.length > 0) {
            loadedCmsTemplates = cmsData.templates;
            if (mounted) setCmsTemplates(cmsData.templates);
          }
          if (Array.isArray(cmsData.verses) && cmsData.verses.length > 0 && mounted) {
            setCmsVerses(cmsData.verses);
          }
          if (
            Array.isArray(cmsData.backgrounds) &&
            cmsData.backgrounds.length > 0 &&
            mounted
          ) {
            setCmsBackgrounds(cmsData.backgrounds);
          }
        }
      } catch {
        // guest
      }

      // 2. Load assets
      if (sessionUser) {
        try {
          const aRes = await fetch("/api/goedit/assets");
          const aData = await aRes.json();
          if (mounted) setAssets(aData.assets || []);
        } catch {
          // ignore
        }
      } else if (mounted) {
        setAssets(guestStorage.listAssets());
      }

      // 3. Determine initial document JSON & dimensions
      let w = initialWidth;
      let h = initialHeight;
      let bg = "#FFFFFF";
      let jsonToLoad: Record<string, unknown> | null = null;

      if (adminTemplateId) {
        const tRes = await fetch(`/api/goedit/admin/templates/${adminTemplateId}`);
        if (tRes.ok && mounted) {
          const tData = await tRes.json();
          const tpl = tData.template;
          if (tpl) {
            w = tpl.width;
            h = tpl.height;
            bg = tpl.bgColor;
            setDocWidth(w);
            setDocHeight(h);
            setTitle(tpl.name);
            setCategory(tpl.category);
            setDimensionLabel(tpl.dimensionLabel);
            try {
              jsonToLoad = JSON.parse(tpl.canvasJson);
            } catch {
              jsonToLoad = null;
            }
          }
        }
      } else if (initialDesignId) {
        let found = null;
        if (sessionUser && !initialDesignId.startsWith("guest_")) {
          const dRes = await fetch(`/api/goedit/designs/${initialDesignId}`);
          if (dRes.ok) {
            const dData = await dRes.json();
            found = dData.design;
          }
        }
        if (!found) {
          found = guestStorage.getDesign(initialDesignId);
        }
        if (found && mounted) {
          w = found.width;
          h = found.height;
          setDocWidth(w);
          setDocHeight(h);
          setTitle(found.title);
          setCategory(found.category);
          setDimensionLabel(found.dimensionLabel);
          try {
            jsonToLoad = JSON.parse(found.canvasJson);
            if (typeof jsonToLoad?.background === "string") {
              bg = jsonToLoad.background;
            }
          } catch {
            jsonToLoad = null;
          }
        }
      } else if (templateId) {
        const tpl = loadedCmsTemplates.find((t) => t.id === templateId);
        if (tpl && mounted) {
          w = tpl.width;
          h = tpl.height;
          bg = tpl.bgColor;
          setDocWidth(w);
          setDocHeight(h);
          setTitle(tpl.name);
          setCategory(tpl.category);
          setDimensionLabel(tpl.dimensionLabel);
          jsonToLoad = tpl.canvasJson;
        }
      }

      if (!mounted || !canvasElRef.current) return;

      fabricCanvas = new Canvas(canvasElRef.current, {
        width: w,
        height: h,
        backgroundColor: bg,
        preserveObjectStacking: true,
        selection: true,
      });

      fabricRef.current = fabricCanvas;
      setCanvasBg(bg);

      if (jsonToLoad) {
        isRestoringRef.current = true;
        await fabricCanvas.loadFromJSON(jsonToLoad);
        isRestoringRef.current = false;
      }

      fitCanvasToViewport(w, h);
      fabricCanvas.requestRenderAll();

      // Seed undo history
      historyRef.current = [JSON.stringify(fabricCanvas.toJSON())];
      historyIdxRef.current = 0;

      // Listeners
      fabricCanvas.on("selection:created", syncInspector);
      fabricCanvas.on("selection:updated", syncInspector);
      fabricCanvas.on("selection:cleared", syncInspector);
      fabricCanvas.on("object:moving", (opt) => {
        if (!snapToGridRef.current || !opt.target) return;
        const grid = 20;
        opt.target.set({
          left: Math.round((opt.target.left || 0) / grid) * grid,
          top: Math.round((opt.target.top || 0) / grid) * grid,
        });
      });
      fabricCanvas.on("object:modified", () => {
        syncInspector();
        recordChange();
        setLayerRevision((r) => r + 1);
      });
      fabricCanvas.on("object:added", () => {
        if (!isRestoringRef.current) recordChange();
        setLayerRevision((r) => r + 1);
      });
      fabricCanvas.on("object:removed", () => {
        if (!isRestoringRef.current) recordChange();
        setLayerRevision((r) => r + 1);
      });

      if (mounted) setIsReady(true);
    }

    bootstrap();

    return () => {
      mounted = false;
      if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
      if (fabricCanvas) {
        fabricCanvas.dispose();
        fabricRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDesignId, templateId]);

  // Undo & Redo
  const handleUndo = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas || historyIdxRef.current <= 0) return;
    historyIdxRef.current -= 1;
    const snap = JSON.parse(historyRef.current[historyIdxRef.current]);
    isRestoringRef.current = true;
    await canvas.loadFromJSON(snap);
    isRestoringRef.current = false;
    canvas.requestRenderAll();
    syncInspector();
  }, [syncInspector]);

  const handleRedo = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas || historyIdxRef.current >= historyRef.current.length - 1)
      return;
    historyIdxRef.current += 1;
    const snap = JSON.parse(historyRef.current[historyIdxRef.current]);
    isRestoringRef.current = true;
    await canvas.loadFromJSON(snap);
    isRestoringRef.current = false;
    canvas.requestRenderAll();
    syncInspector();
  }, [syncInspector]);

  // Delete / Duplicate / Copy / Paste
  const deleteSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (!active.length) return;
    active.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    syncInspector();
  }, [syncInspector]);

  const duplicateSelected = useCallback(async () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (!active) return;
    const cloned = await active.clone();
    cloned.set({
      left: (active.left || 0) + 24,
      top: (active.top || 0) + 24,
    });
    canvas.add(cloned);
    canvas.setActiveObject(cloned);
    canvas.requestRenderAll();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT";
      if (inInput) return;

      const canvas = fabricRef.current;
      if (!canvas) return;
      const active = canvas.getActiveObject();
      // Do not intercept keys while editing IText/Textbox
      if (active && (active as Textbox).isEditing) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "c") {
        if (active) {
          active.clone().then((c) => {
            clipboardRef.current = c;
          });
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "v") {
        if (clipboardRef.current) {
          clipboardRef.current.clone().then((c) => {
            c.set({ left: (c.left || 0) + 24, top: (c.top || 0) + 24 });
            canvas.add(c);
            canvas.setActiveObject(c);
            canvas.requestRenderAll();
          });
        }
      } else if (e.key === "Delete" || e.key === "Backspace") {
        if (active) {
          e.preventDefault();
          deleteSelected();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndo, handleRedo, deleteSelected]);

  // Add Text
  function addText(preset: {
    text: string;
    fontSize: number;
    fontFamily?: string;
    fontWeight?: string;
    fontStyle?: string;
  }) {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const tb = new Textbox(preset.text, {
      left: docWidth * 0.15,
      top: docHeight * 0.35,
      width: docWidth * 0.7,
      fontSize: preset.fontSize,
      fontFamily: preset.fontFamily || "Plus Jakarta Sans, sans-serif",
      fontWeight: preset.fontWeight || "normal",
      fontStyle: (preset.fontStyle as "" | "normal" | "italic" | "oblique") || "normal",
      fill: canvasBg === "#0B0E11" || canvasBg === "#14181F" ? "#FFFFFF" : "#14181F",
      textAlign: "center",
    });
    canvas.add(tb);
    canvas.setActiveObject(tb);
    canvas.requestRenderAll();
    setMobileDrawerOpen(false);
  }

  // Add Vector Element
  function addElement(el: VectorElementItem) {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const cx = docWidth / 2 - (el.width || 100) / 2;
    const cy = docHeight / 2 - (el.height || 100) / 2;
    let obj: FabricObject;

    if (el.kind === "rect" || el.kind === "roundedRect") {
      obj = new Rect({
        left: cx,
        top: cy,
        width: el.width || 180,
        height: el.height || 120,
        fill: el.fill || "#14181F",
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth || 0,
        rx: el.kind === "roundedRect" ? 20 : 0,
        ry: el.kind === "roundedRect" ? 20 : 0,
      });
    } else if (el.kind === "circle") {
      obj = new Circle({
        left: cx,
        top: cy,
        radius: (el.width || 140) / 2,
        fill: el.fill || "#D4A843",
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth || 0,
      });
    } else if (el.kind === "triangle") {
      obj = new Triangle({
        left: cx,
        top: cy,
        width: el.width || 140,
        height: el.height || 130,
        fill: el.fill || "#1E2430",
      });
    } else if (el.kind === "line") {
      obj = new Line([0, 0, el.width || 300, 0], {
        left: docWidth / 2 - (el.width || 300) / 2,
        top: docHeight / 2,
        stroke: el.stroke || "#D4A843",
        strokeWidth: el.strokeWidth || 3,
      });
    } else {
      obj = new Path(el.path || "M10 10 H90 V90 H10 Z", {
        left: docWidth / 2 - 60,
        top: docHeight / 2 - 60,
        scaleX: 1.4,
        scaleY: 1.4,
        fill: el.fill || "#D4A843",
      });
    }

    canvas.add(obj);
    canvas.setActiveObject(obj);
    canvas.requestRenderAll();
    setMobileDrawerOpen(false);
  }

  // Add Image to canvas (or fill selected frame if a Rect/Circle is selected)
  async function fillSelectedFrameWithImage(url: string) {
    const canvas = fabricRef.current;
    if (!canvas) return false;
    const active = canvas.getActiveObject();
    const activeType = active?.type?.toLowerCase();
    if (!active || (activeType !== "rect" && activeType !== "circle")) {
      return false;
    }

    const frameLeft = active.left || 0;
    const frameTop = active.top || 0;
    const frameW = active.getScaledWidth();
    const frameH = active.getScaledHeight();
    const rx = (active as Rect).rx || 0;
    const stroke = typeof active.stroke === "string" ? active.stroke : undefined;
    const strokeWidth = active.strokeWidth || 0;

    // Remove any placeholder text sitting inside this frame box
    const allObjs = canvas.getObjects();
    for (const o of allObjs) {
      const t = o.type?.toLowerCase();
      if (t === "textbox" || t === "i-text" || t === "text") {
        const txt = ((o as Textbox).text || "").toLowerCase();
        const ox = (o.left || 0) + o.getScaledWidth() / 2;
        const oy = (o.top || 0) + o.getScaledHeight() / 2;
        const insideFrame =
          ox >= frameLeft &&
          ox <= frameLeft + frameW &&
          oy >= frameTop &&
          oy <= frameTop + frameH;
        if (
          insideFrame &&
          (txt.includes("photo") ||
            txt.includes("frame") ||
            txt.includes("replace") ||
            txt.includes("drop image"))
        ) {
          canvas.remove(o);
        }
      }
    }

    const img = await FabricImage.fromURL(url, { crossOrigin: "anonymous" });
    const imgW = img.width || frameW;
    const imgH = img.height || frameH;
    const scale = Math.max(frameW / imgW, frameH / imgH);

    const clip =
      activeType === "circle"
        ? new Circle({
            radius: Math.min(frameW, frameH) / 2 / scale,
            originX: "center",
            originY: "center",
          })
        : new Rect({
            width: frameW / scale,
            height: frameH / scale,
            rx: rx / scale,
            ry: rx / scale,
            originX: "center",
            originY: "center",
          });

    img.set({
      left: frameLeft + frameW / 2,
      top: frameTop + frameH / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
      clipPath: clip,
      ...(stroke && strokeWidth ? { stroke, strokeWidth: strokeWidth / scale } : {}),
    });

    const idx = canvas.getObjects().indexOf(active);
    canvas.remove(active);
    canvas.insertAt(Math.max(0, idx), img);
    canvas.setActiveObject(img);
    canvas.requestRenderAll();
    setShowFrameGallery(false);
    syncInspector();
    recordChange();
    return true;
  }

  async function addImageFromUrl(url: string) {
    const filled = await fillSelectedFrameWithImage(url);
    if (filled) {
      setMobileDrawerOpen(false);
      return;
    }

    const canvas = fabricRef.current;
    if (!canvas) return;
    const img = await FabricImage.fromURL(url, { crossOrigin: "anonymous" });
    const maxW = docWidth * 0.65;
    if ((img.width || 400) > maxW) {
      img.scaleToWidth(maxW);
    }
    img.set({
      left: docWidth * 0.175,
      top: docHeight * 0.25,
    });
    canvas.add(img);
    canvas.setActiveObject(img);
    canvas.requestRenderAll();
    setMobileDrawerOpen(false);
  }

  // Handle Upload
  async function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    assetType: "PHOTO" | "LOGO" | "BACKGROUND" | "ELEMENT"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      if (!dataUrl) return;
      if (user) {
        const res = await fetch("/api/goedit/assets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: file.name,
            assetType,
            mimeType: file.type || "image/png",
            dataUrl,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setAssets((prev) => [data.asset, ...prev]);
        }
      } else {
        const created = guestStorage.addAsset({
          name: file.name,
          assetType,
          mimeType: file.type || "image/png",
          dataUrl,
        });
        setAssets((prev) => [created, ...prev]);
      }
      await addImageFromUrl(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  // Apply Template onto current canvas
  async function applyTemplate(tplId: string) {
    const tpl = cmsTemplates.find((t) => t.id === tplId);
    const canvas = fabricRef.current;
    if (!tpl || !canvas) return;
    setDocWidth(tpl.width);
    setDocHeight(tpl.height);
    setDimensionLabel(tpl.dimensionLabel);
    setCategory(tpl.category);
    setCanvasBg(tpl.bgColor);

    isRestoringRef.current = true;
    await canvas.loadFromJSON(tpl.canvasJson);
    isRestoringRef.current = false;
    fitCanvasToViewport(tpl.width, tpl.height);
    canvas.requestRenderAll();
    recordChange();
    setMobileDrawerOpen(false);
  }

  // Apply Background
  function applyBackground(color: string, gradient?: { from: string; to: string }) {
    const canvas = fabricRef.current;
    if (!canvas) return;
    if (gradient) {
      canvas.backgroundColor = new Gradient({
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: docHeight },
        colorStops: [
          { offset: 0, color: gradient.from },
          { offset: 1, color: gradient.to },
        ],
      });
      setCanvasBg(gradient.from);
    } else {
      canvas.backgroundColor = color;
      setCanvasBg(color);
    }
    canvas.requestRenderAll();
    recordChange();
  }

  // Update active object property
  function updateActiveProp(patch: Partial<InspectorState>) {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const obj = canvas.getActiveObject();
    if (!obj) return;

    const next = { ...inspector, ...patch };
    setInspector(next);

    if (patch.fill !== undefined) {
      if (obj.type?.toLowerCase() === "line") obj.set("stroke", patch.fill);
      else obj.set("fill", patch.fill);
    }
    if (patch.stroke !== undefined) obj.set("stroke", patch.stroke);
    if (patch.strokeWidth !== undefined)
      obj.set("strokeWidth", patch.strokeWidth);
    if (patch.opacity !== undefined) obj.set("opacity", patch.opacity);
    if (patch.angle !== undefined) obj.set("angle", patch.angle);
    if (patch.rx !== undefined && obj.type?.toLowerCase() === "rect") {
      obj.set({ rx: patch.rx, ry: patch.rx });
    }

    // Shadow
    if (
      patch.hasShadow !== undefined ||
      patch.shadowColor !== undefined ||
      patch.shadowBlur !== undefined
    ) {
      if (next.hasShadow) {
        obj.set(
          "shadow",
          new Shadow({
            color: next.shadowColor || "#000000",
            blur: next.shadowBlur ?? 12,
            offsetX: 0,
            offsetY: 4,
          })
        );
      } else {
        obj.set("shadow", null);
      }
    }

    // Text specific
    if (next.kind === "text") {
      const tb = obj as Textbox;
      if (patch.fontFamily !== undefined) tb.set("fontFamily", patch.fontFamily);
      if (patch.fontSize !== undefined) tb.set("fontSize", patch.fontSize);
      if (patch.fontWeight !== undefined) tb.set("fontWeight", patch.fontWeight);
      if (patch.fontStyle !== undefined) tb.set("fontStyle", patch.fontStyle);
      if (patch.underline !== undefined) tb.set("underline", patch.underline);
      if (patch.textAlign !== undefined) tb.set("textAlign", patch.textAlign);
      if (patch.charSpacing !== undefined)
        tb.set("charSpacing", patch.charSpacing);
      if (patch.lineHeight !== undefined) tb.set("lineHeight", patch.lineHeight);
    }

    // Image filters
    if (
      next.kind === "image" &&
      (patch.brightness !== undefined ||
        patch.contrast !== undefined ||
        patch.saturation !== undefined ||
        patch.blur !== undefined ||
        patch.filterPreset !== undefined)
    ) {
      const img = obj as FabricImage;
      const list = [];
      if (next.filterPreset === "grayscale") list.push(new filters.Grayscale());
      if (next.filterPreset === "sepia") list.push(new filters.Sepia());
      if (next.brightness !== 0)
        list.push(new filters.Brightness({ brightness: next.brightness }));
      if (next.contrast !== 0)
        list.push(new filters.Contrast({ contrast: next.contrast }));
      if (next.saturation !== 0)
        list.push(new filters.Saturation({ saturation: next.saturation }));
      if (next.blur > 0)
        list.push(new filters.Blur({ blur: next.blur }));
      img.filters = list;
      img.applyFilters();
    }

    canvas.requestRenderAll();
    recordChange();
  }

  // Crop selected image (center 15% inset crop)
  function cropSelectedImage() {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const obj = canvas.getActiveObject();
    if (!obj || obj.type?.toLowerCase() !== "image") return;
    const img = obj as FabricImage;
    const w = img.width || 200;
    const h = img.height || 200;
    const nextCropX = (img.cropX || 0) + w * 0.08;
    const nextCropY = (img.cropY || 0) + h * 0.08;
    img.set({
      cropX: nextCropX,
      cropY: nextCropY,
      width: Math.max(40, w * 0.84),
      height: Math.max(40, h * 0.84),
    });
    canvas.requestRenderAll();
    recordChange();
  }

  // Replace selected image
  function replaceSelectedImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      const canvas = fabricRef.current;
      const obj = canvas?.getActiveObject();
      if (!canvas || !obj || obj.type?.toLowerCase() !== "image") return;
      const img = obj as FabricImage;
      await img.setSrc(dataUrl, { crossOrigin: "anonymous" });
      canvas.requestRenderAll();
      recordChange();
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  // Alignment & Layering
  function alignActive(pos: "left" | "center" | "right" | "top" | "middle" | "bottom") {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    const bw = obj.getScaledWidth();
    const bh = obj.getScaledHeight();
    if (pos === "left") obj.set("left", 0);
    if (pos === "center") obj.set("left", (docWidth - bw) / 2);
    if (pos === "right") obj.set("left", docWidth - bw);
    if (pos === "top") obj.set("top", 0);
    if (pos === "middle") obj.set("top", (docHeight - bh) / 2);
    if (pos === "bottom") obj.set("top", docHeight - bh);
    obj.setCoords();
    canvas.requestRenderAll();
    recordChange();
  }

  function distributeSelected(axis: "horizontal" | "vertical") {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const sel = canvas.getActiveObject();
    if (!(sel instanceof ActiveSelection)) return;
    const objs = [...sel.getObjects()];
    if (objs.length < 3) return;
    if (axis === "horizontal") {
      objs.sort((a, b) => (a.left || 0) - (b.left || 0));
      const minX = objs[0].left || 0;
      const maxX = objs[objs.length - 1].left || 0;
      const step = (maxX - minX) / (objs.length - 1);
      objs.forEach((o, i) => {
        o.set("left", minX + step * i);
        o.setCoords();
      });
    } else {
      objs.sort((a, b) => (a.top || 0) - (b.top || 0));
      const minY = objs[0].top || 0;
      const maxY = objs[objs.length - 1].top || 0;
      const step = (maxY - minY) / (objs.length - 1);
      objs.forEach((o, i) => {
        o.set("top", minY + step * i);
        o.setCoords();
      });
    }
    canvas.requestRenderAll();
    recordChange();
  }

  function applyTextGradient(from: string, to: string) {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    const w = obj.width || 240;
    const h = obj.height || 80;
    const grad = new Gradient({
      type: "linear",
      coords: { x1: 0, y1: 0, x2: w, y2: h },
      colorStops: [
        { offset: 0, color: from },
        { offset: 1, color: to },
      ],
    });
    obj.set("fill", grad);
    canvas.requestRenderAll();
    recordChange();
  }

  function applyImageMask(shape: "none" | "circle" | "rounded") {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj || obj.type?.toLowerCase() !== "image") return;
    if (shape === "none") {
      obj.set("clipPath", undefined);
    } else if (shape === "circle") {
      const r = Math.min(obj.width || 200, obj.height || 200) / 2;
      obj.set(
        "clipPath",
        new Circle({ radius: r, originX: "center", originY: "center" })
      );
    } else {
      obj.set(
        "clipPath",
        new Rect({
          width: obj.width || 200,
          height: obj.height || 200,
          rx: 40,
          ry: 40,
          originX: "center",
          originY: "center",
        })
      );
    }
    canvas.requestRenderAll();
    recordChange();
  }

  async function handleCustomFontUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fontName = file.name.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9 _-]/g, "");
    const buf = await file.arrayBuffer();
    const face = new FontFace(fontName, buf);
    await face.load();
    document.fonts.add(face);
    setCustomFonts((prev) => [
      ...prev.filter((f) => f.value !== fontName),
      { label: `${fontName} (Custom)`, value: fontName },
    ]);
    e.target.value = "";
  }

  function moveLayer(dir: "forward" | "backward" | "front" | "back") {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    if (dir === "forward") canvas.bringObjectForward(obj);
    else if (dir === "backward") canvas.sendObjectBackwards(obj);
    else if (dir === "front") canvas.bringObjectToFront(obj);
    else canvas.sendObjectToBack(obj);
    canvas.requestRenderAll();
    recordChange();
  }

  function flipActive(axis: "X" | "Y") {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    if (axis === "X") obj.set("flipX", !obj.flipX);
    else obj.set("flipY", !obj.flipY);
    canvas.requestRenderAll();
    recordChange();
  }

  function toggleLockActive() {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    const nextLocked = !(obj.lockMovementX && obj.lockMovementY);
    obj.set({
      lockMovementX: nextLocked,
      lockMovementY: nextLocked,
      lockScalingX: nextLocked,
      lockScalingY: nextLocked,
      lockRotation: nextLocked,
      hasControls: !nextLocked,
    });
    setInspector((prev) => ({ ...prev, locked: nextLocked }));
    canvas.requestRenderAll();
    recordChange();
  }

  function transformTextCase(mode: "upper" | "lower" | "title") {
    const canvas = fabricRef.current;
    const obj = canvas?.getActiveObject();
    if (!canvas || !obj) return;
    const tb = obj as Textbox;
    const raw = tb.text || "";
    const nextText =
      mode === "upper"
        ? raw.toUpperCase()
        : mode === "lower"
        ? raw.toLowerCase()
        : raw.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    tb.set("text", nextText);
    canvas.requestRenderAll();
    recordChange();
  }

  async function handleShare() {
    await persistDesign("SAVED");
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareToast("Design saved & link copied!");
    setTimeout(() => setShareToast(null), 2600);
  }

  const leftTabs: {
    id: LeftTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "templates", label: "Templates", icon: LayoutTemplate },
    { id: "elements", label: "Elements", icon: Shapes },
    { id: "text", label: "Text", icon: Type },
    { id: "uploads", label: "Uploads", icon: Upload },
    { id: "backgrounds", label: "Background", icon: Palette },
    { id: "photos", label: "Photos", icon: ImageIcon },
    { id: "collage", label: "Collage", icon: LayoutGrid },
    { id: "programme", label: "Programme", icon: BookOpen },
    { id: "brandkit", label: "Brand Kit", icon: Briefcase },
    { id: "ai", label: "AI Assist", icon: Sparkles },
  ];

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-go-bg text-go-charcoal select-none">
      {/* TOP TOOLBAR */}
      <header className="h-14 shrink-0 bg-white border-b border-go-border px-3 sm:px-4 flex items-center justify-between gap-2 z-30 shadow-toolbar">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => router.push(adminTemplateId ? "/go-admin" : "/")}
            className="rounded-xl p-2 text-go-ink hover:bg-go-surfaceAlt transition"
            title={adminTemplateId ? "Back to WP-Admin" : "Back to Dashboard"}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          {adminTemplateId && (
            <span className="hidden sm:inline-flex items-center rounded-md bg-go-charcoal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-go-limeBright">
              Admin Template
            </span>
          )}
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setSaveStatus("Unsaved changes");
            }}
            onBlur={() => persistDesign()}
            className="w-32 sm:w-52 rounded-lg border border-transparent hover:border-go-border focus:border-go-lime bg-transparent focus:bg-white px-2 py-1 text-sm font-bold text-go-charcoal focus:outline-none truncate"
          />
          <span className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-go-muted">
            {saveStatus === "Saving..." && (
              <Loader2 className="w-3 h-3 animate-spin" />
            )}
            {saveStatus === "Saved" && (
              <Check className="w-3 h-3 text-go-lime" />
            )}
            {saveStatus}
          </span>
        </div>

        {/* Center Undo/Redo + Zoom */}
        <div className="hidden sm:flex items-center gap-1">
          <button
            onClick={handleUndo}
            className="rounded-lg p-2 text-go-ink hover:bg-go-surfaceAlt"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            className="rounded-lg p-2 text-go-ink hover:bg-go-surfaceAlt"
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-go-border mx-1" />
          <button
            onClick={() =>
              setZoom((z) => Number(Math.max(0.15, z - 0.1).toFixed(2)))
            }
            className="rounded-lg p-1.5 text-go-ink hover:bg-go-surfaceAlt"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => fitCanvasToViewport(docWidth, docHeight)}
            className="rounded-lg px-2 py-1 text-xs font-semibold text-go-ink hover:bg-go-surfaceAlt min-w-[52px]"
            title="Fit to screen"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={() =>
              setZoom((z) => Number(Math.min(2, z + 0.1).toFixed(2)))
            }
            className="rounded-lg p-1.5 text-go-ink hover:bg-go-surfaceAlt"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowGrid((g) => !g)}
            className={`rounded-lg p-1.5 transition ${
              showGrid
                ? "bg-go-charcoal text-white"
                : "text-go-ink hover:bg-go-surfaceAlt"
            }`}
            title="Toggle alignment grid"
            aria-pressed={showGrid}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              const url = getExportDataUrl({
                format: "png",
                multiplier: 1,
                quality: 1,
              });
              setPreviewUrl(url);
              setPreviewOpen(true);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-go-border bg-white px-3 py-1.5 text-xs font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            onClick={() => persistDesign("SAVED")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-go-border bg-white px-3 py-1.5 text-xs font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
          >
            <Save className="w-3.5 h-3.5 text-go-lime" />
            <span className="hidden sm:inline">Save</span>
          </button>
          <button
            onClick={() => setExportOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-go-charcoal px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-black transition"
          >
            <Download className="w-3.5 h-3.5 text-go-limeBright" />
            <span>Export</span>
          </button>
          <button
            onClick={handleShare}
            className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-go-limeSoft px-3 py-1.5 text-xs font-semibold text-go-charcoal hover:bg-go-limeBright transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </header>

      {shareToast && (
        <div className="fixed top-16 right-4 z-50 rounded-xl bg-go-charcoal px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {shareToast}
        </div>
      )}

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex min-h-0 relative">
        {/* DESKTOP LEFT ICON RAIL */}
        <div className="hidden md:flex w-[72px] shrink-0 bg-white border-r border-go-border flex-col items-center py-3 gap-1.5 z-20">
          {leftTabs.map((t) => {
            const Icon = t.icon;
            const active = leftTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setLeftTab(t.id)}
                className={`w-14 py-2.5 rounded-xl flex flex-col items-center gap-1 text-[10px] font-semibold transition ${
                  active
                    ? "bg-go-limeSoft text-go-charcoal"
                    : "text-go-muted hover:bg-go-surfaceAlt hover:text-go-charcoal"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-go-lime" : ""}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* LEFT TOOL PANEL (Desktop static, Mobile drawer) */}
        <aside
          className={`${
            mobileDrawerOpen
              ? "fixed inset-x-0 bottom-14 top-20 z-40 flex"
              : "hidden md:flex"
          } w-full md:w-72 shrink-0 bg-white border-r border-go-border flex-col overflow-hidden`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-go-border">
            <h2 className="text-xs font-bold uppercase tracking-wider text-go-charcoal">
              {leftTabs.find((t) => t.id === leftTab)?.label}
            </h2>
            <button
              onClick={() => setMobileDrawerOpen(false)}
              className="md:hidden rounded-lg p-1 text-go-muted"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {/* TEMPLATES TAB */}
            {leftTab === "templates" && (
              <div className="grid grid-cols-2 gap-2.5">
                {cmsTemplates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => applyTemplate(tpl.id)}
                    className="group rounded-xl border border-go-border bg-white p-1.5 text-left hover:border-go-lime transition"
                  >
                    <div className="aspect-[4/5] rounded-lg overflow-hidden">
                      <TemplatePreview
                        width={tpl.width}
                        height={tpl.height}
                        canvasJson={tpl.canvasJson}
                        bgColor={tpl.bgColor}
                        className="w-full h-full"
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-semibold text-go-charcoal truncate">
                      {tpl.name}
                    </p>
                  </button>
                ))}
              </div>
            )}

            {/* ELEMENTS TAB */}
            {leftTab === "elements" &&
              (
                [
                  "Shapes",
                  "Lines",
                  "Floral",
                  "Christian",
                  "Borders",
                  "Icons",
                ] as const
              ).map((grp) => (
                <div key={grp}>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
                    {grp}
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {VECTOR_ELEMENTS.filter((e) => e.group === grp).map(
                      (el) => (
                        <button
                          key={el.id}
                          onClick={() => addElement(el)}
                          className="flex flex-col items-center justify-center rounded-xl border border-go-border bg-go-bg p-2.5 hover:border-go-lime hover:bg-white transition"
                          title={el.name}
                        >
                          <div className="w-9 h-9 flex items-center justify-center">
                            {el.kind === "path" && el.path ? (
                              <svg viewBox="0 0 100 100" className="w-7 h-7">
                                <path d={el.path} fill={el.fill || "#D4A843"} />
                              </svg>
                            ) : el.kind === "triangle" ? (
                              <svg viewBox="0 0 100 100" className="w-7 h-7">
                                <polygon
                                  points="50,10 92,88 8,88"
                                  fill={el.fill || "#1E2430"}
                                />
                              </svg>
                            ) : el.kind === "circle" ? (
                              <div
                                className="w-7 h-7 rounded-full border-2"
                                style={{
                                  backgroundColor: el.fill || "transparent",
                                  borderColor: el.stroke || "transparent",
                                }}
                              />
                            ) : el.kind === "line" ? (
                              <div
                                className="w-8 h-0.5"
                                style={{
                                  backgroundColor: el.stroke || "#14181F",
                                }}
                              />
                            ) : (
                              <div
                                className={`w-7 ${
                                  el.height && el.height <= 20 ? "h-1.5" : "h-5"
                                } border-2 ${
                                  el.kind === "roundedRect" ? "rounded-md" : ""
                                }`}
                                style={{
                                  backgroundColor: el.fill || "transparent",
                                  borderColor: el.stroke || "transparent",
                                }}
                              />
                            )}
                          </div>
                          <span className="mt-1 text-[10px] font-medium text-go-ink truncate w-full text-center">
                            {el.name}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              ))}

            {/* TEXT TAB */}
            {leftTab === "text" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <button
                    onClick={() =>
                      addText({
                        text: "Add a Heading",
                        fontSize: 64,
                        fontFamily: "Playfair Display, Georgia, serif",
                        fontWeight: "700",
                      })
                    }
                    className="w-full rounded-xl border border-go-border bg-go-bg p-3 text-left text-lg font-bold text-go-charcoal hover:border-go-lime hover:bg-white transition"
                  >
                    Add a Heading
                  </button>
                  <button
                    onClick={() =>
                      addText({
                        text: "Add a Subheading",
                        fontSize: 36,
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: "600",
                      })
                    }
                    className="w-full rounded-xl border border-go-border bg-go-bg p-3 text-left text-sm font-semibold text-go-charcoal hover:border-go-lime hover:bg-white transition"
                  >
                    Add a Subheading
                  </button>
                  <button
                    onClick={() =>
                      addText({
                        text: "Add body text or service details here. Click twice to edit.",
                        fontSize: 22,
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                      })
                    }
                    className="w-full rounded-xl border border-go-border bg-go-bg p-3 text-left text-xs text-go-ink hover:border-go-lime hover:bg-white transition"
                  >
                    Add Paragraph / Body Text
                  </button>
                </div>

                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
                    Bible Verses
                  </h3>
                  <div className="space-y-2">
                    {cmsVerses.map((v) => (
                      <button
                        key={v.id}
                        onClick={() =>
                          addText({
                            text: v.text,
                            fontSize: 24,
                            fontFamily: "Lora, Georgia, serif",
                            fontStyle: "italic",
                          })
                        }
                        className="w-full rounded-xl border border-go-border bg-white p-3 text-left hover:border-go-lime transition"
                      >
                        <p className="text-xs font-bold text-go-lime">
                          {v.reference}
                        </p>
                        <p className="text-[11px] text-go-muted line-clamp-2 mt-0.5">
                          {v.text}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                    <button
                      type="button"
                      onClick={() => distributeSelected("horizontal")}
                      className="rounded-lg border border-go-border py-1 text-[10px] font-medium hover:bg-go-surfaceAlt"
                      title="Select 3+ objects to distribute evenly"
                    >
                      Distribute H
                    </button>
                    <button
                      type="button"
                      onClick={() => distributeSelected("vertical")}
                      className="rounded-lg border border-go-border py-1 text-[10px] font-medium hover:bg-go-surfaceAlt"
                      title="Select 3+ objects to distribute evenly"
                    >
                      Distribute V
                    </button>
                  </div>
                  <label className="mt-2 flex items-center justify-between rounded-lg border border-go-border bg-go-bg px-2.5 py-1.5 text-[11px] font-medium cursor-pointer">
                    <span>Snap to Grid (20px)</span>
                    <input
                      type="checkbox"
                      checked={snapToGrid}
                      onChange={(e) => setSnapToGrid(e.target.checked)}
                      className="accent-go-lime"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* UPLOADS TAB */}
            {leftTab === "uploads" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { type: "PHOTO", label: "Upload Photo" },
                      { type: "LOGO", label: "Church Logo" },
                      { type: "BACKGROUND", label: "Background" },
                      { type: "ELEMENT", label: "Graphic" },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.type}
                      className="cursor-pointer flex flex-col items-center justify-center rounded-xl border border-dashed border-go-border bg-go-bg p-3 text-center hover:border-go-lime hover:bg-white transition"
                    >
                      <Upload className="w-4 h-4 text-go-lime mb-1" />
                      <span className="text-[11px] font-semibold text-go-charcoal">
                        {item.label}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, item.type)}
                      />
                    </label>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {assets.map((asset) => (
                    <button
                      key={asset.id}
                      onClick={() => addImageFromUrl(asset.dataUrl)}
                      className="group relative aspect-square rounded-xl border border-go-border overflow-hidden bg-go-surfaceAlt hover:border-go-lime"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset.dataUrl}
                        alt={asset.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* COLLAGE TAB */}
            {leftTab === "collage" && (
              <CollageTab
                canvas={fabricRef.current}
                docWidth={docWidth}
                docHeight={docHeight}
                onDone={() => {
                  setLayerRevision((r) => r + 1);
                  recordChange();
                  setMobileDrawerOpen(false);
                }}
              />
            )}

            {/* CHURCH PROGRAMME BUILDER TAB */}
            {leftTab === "programme" && (
              <ProgrammeBuilderTab
                canvas={fabricRef.current}
                docWidth={docWidth}
                docHeight={docHeight}
                onDone={() => {
                  setLayerRevision((r) => r + 1);
                  recordChange();
                  setMobileDrawerOpen(false);
                }}
              />
            )}

            {/* BRAND KIT TAB */}
            {leftTab === "brandkit" && (
              <BrandKitTab
                canvas={fabricRef.current}
                onApplyColor={(hex) => updateActiveProp({ fill: hex })}
                onApplyFont={(font) => updateActiveProp({ fontFamily: font })}
                onDone={() => {
                  setLayerRevision((r) => r + 1);
                  recordChange();
                  setMobileDrawerOpen(false);
                }}
              />
            )}

            {/* AI ASSISTANT TAB */}
            {leftTab === "ai" && (
              <AiAssistantTab
                onInsertText={(txt) =>
                  addText({
                    text: txt.slice(0, 260),
                    fontSize: 28,
                    fontWeight: "normal",
                  })
                }
              />
            )}

            {/* BACKGROUNDS TAB */}
            {leftTab === "backgrounds" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-go-muted mb-2">
                    Custom Background Colour
                  </label>
                  <input
                    type="color"
                    value={canvasBg}
                    onChange={(e) => applyBackground(e.target.value)}
                    className="w-full h-10 rounded-xl border border-go-border cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {cmsBackgrounds.map((bg) => (
                    <button
                      key={bg.id}
                      onClick={() => applyBackground(bg.color, bg.gradient)}
                      className="rounded-xl border border-go-border p-1.5 text-left hover:border-go-lime transition"
                    >
                      <div
                        className="h-12 w-full rounded-lg border border-black/5"
                        style={{
                          background: bg.gradient
                            ? `linear-gradient(180deg, ${bg.gradient.from}, ${bg.gradient.to})`
                            : bg.color,
                        }}
                      />
                      <p className="mt-1 text-[11px] font-semibold text-go-charcoal truncate">
                        {bg.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PHOTOS TAB */}
            {leftTab === "photos" && (
              <div className="space-y-3">
                <p className="text-xs text-go-muted">
                  Click any curated background or sanctuary visual to add it to your canvas.
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {BUILTIN_PHOTOS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => addImageFromUrl(p.url)}
                      className="rounded-xl border border-go-border overflow-hidden bg-white text-left hover:border-go-lime transition"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.url}
                        alt={p.name}
                        className="w-full h-24 object-cover"
                      />
                      <p className="px-2.5 py-1.5 text-[11px] font-semibold text-go-charcoal">
                        {p.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* CENTRE CANVAS WORKSPACE */}
        <main
          ref={workspaceRef}
          className="flex-1 canvas-workspace-bg flex items-center justify-center overflow-auto p-4 sm:p-8 relative"
        >
          {!isReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-go-bg/80 z-10">
              <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-card text-sm font-semibold">
                <Loader2 className="w-4 h-4 animate-spin text-go-lime" />
                Loading studio canvas...
              </div>
            </div>
          )}
          <div className="relative shadow-2xl ring-1 ring-black/10 bg-white">
            <canvas ref={canvasElRef} />
            {showGrid && (
              <div
                className="pointer-events-none absolute inset-0 z-10"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(212,168,67,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,168,67,0.35) 1px, transparent 1px)",
                  backgroundSize: "33.333% 33.333%",
                }}
              >
                <div className="absolute inset-y-0 left-1/2 w-px bg-sky-400/60" />
                <div className="absolute inset-x-0 top-1/2 h-px bg-sky-400/60" />
              </div>
            )}
          </div>
        </main>

        {/* RIGHT INSPECTOR SIDEBAR */}
        <aside
          className={`${
            mobileInspectorOpen
              ? "fixed inset-x-0 bottom-14 top-20 z-40 flex"
              : "hidden lg:flex"
          } w-full lg:w-72 shrink-0 bg-white border-l border-go-border flex-col overflow-hidden`}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-go-border">
            <h2 className="text-xs font-bold uppercase tracking-wider text-go-charcoal flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-go-lime" />
              {inspector.kind === "none"
                ? "Canvas Properties"
                : `${inspector.kind} Properties`}
            </h2>
            <button
              onClick={() => setMobileInspectorOpen(false)}
              className="lg:hidden rounded-lg p-1 text-go-muted"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
            {inspector.kind === "none" ? (
              <div className="space-y-4">
                <div className="rounded-xl bg-go-bg p-3 border border-go-border">
                  <p className="font-bold text-go-charcoal">{dimensionLabel}</p>
                  <p className="text-go-muted mt-0.5">
                    {docWidth} × {docHeight} px
                  </p>
                </div>
                <div>
                  <label className="block font-semibold text-go-ink mb-1.5">
                    Canvas Background
                  </label>
                  <input
                    type="color"
                    value={canvasBg}
                    onChange={(e) => applyBackground(e.target.value)}
                    className="w-full h-10 rounded-xl border border-go-border cursor-pointer"
                  />
                </div>
                <p className="text-go-muted leading-relaxed">
                  Click any text, shape, or image on the canvas to customize its styling, alignment, and layers.
                </p>
              </div>
            ) : (
              <>
                {/* Quick Actions: Duplicate, Delete, Layers, Lock */}
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    onClick={duplicateSelected}
                    className="flex flex-col items-center rounded-lg border border-go-border p-2 hover:bg-go-surfaceAlt"
                    title="Duplicate"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Copy</span>
                  </button>
                  <button
                    onClick={() => moveLayer("forward")}
                    className="flex flex-col items-center rounded-lg border border-go-border p-2 hover:bg-go-surfaceAlt"
                    title="Bring Forward"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Up</span>
                  </button>
                  <button
                    onClick={() => moveLayer("backward")}
                    className="flex flex-col items-center rounded-lg border border-go-border p-2 hover:bg-go-surfaceAlt"
                    title="Send Backward"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Down</span>
                  </button>
                  <button
                    onClick={deleteSelected}
                    className="flex flex-col items-center rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Delete</span>
                  </button>
                  <button
                    onClick={() => moveLayer("front")}
                    className="flex flex-col items-center rounded-lg border border-go-border p-2 hover:bg-go-surfaceAlt"
                    title="Bring to Front"
                  >
                    <ChevronsUp className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Front</span>
                  </button>
                  <button
                    onClick={() => moveLayer("back")}
                    className="flex flex-col items-center rounded-lg border border-go-border p-2 hover:bg-go-surfaceAlt"
                    title="Send to Back"
                  >
                    <ChevronsDown className="w-3.5 h-3.5" />
                    <span className="text-[10px] mt-1">Back</span>
                  </button>
                  <button
                    onClick={toggleLockActive}
                    className={`col-span-2 flex items-center justify-center gap-1.5 rounded-lg border p-2 text-[11px] font-semibold ${
                      inspector.locked
                        ? "bg-amber-50 border-amber-400 text-amber-800"
                        : "border-go-border hover:bg-go-surfaceAlt"
                    }`}
                    title="Lock or unlock position"
                  >
                    {inspector.locked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        Lock
                      </>
                    )}
                  </button>
                </div>

                {/* Alignment */}
                <div>
                  <label className="block font-semibold text-go-ink mb-1.5 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-go-muted" />
                    Align on Canvas
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ["left", "Left"],
                        ["center", "Center"],
                        ["right", "Right"],
                        ["top", "Top"],
                        ["middle", "Middle"],
                        ["bottom", "Bottom"],
                      ] as const
                    ).map(([pos, label]) => (
                      <button
                        key={pos}
                        onClick={() => alignActive(pos)}
                        className="rounded-lg border border-go-border py-1.5 text-[11px] font-medium hover:bg-go-surfaceAlt"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                    <button
                      type="button"
                      onClick={() => distributeSelected("horizontal")}
                      className="rounded-lg border border-go-border py-1 text-[10px] font-medium hover:bg-go-surfaceAlt"
                      title="Select 3+ objects to distribute evenly"
                    >
                      Distribute H
                    </button>
                    <button
                      type="button"
                      onClick={() => distributeSelected("vertical")}
                      className="rounded-lg border border-go-border py-1 text-[10px] font-medium hover:bg-go-surfaceAlt"
                      title="Select 3+ objects to distribute evenly"
                    >
                      Distribute V
                    </button>
                  </div>
                  <label className="mt-2 flex items-center justify-between rounded-lg border border-go-border bg-go-bg px-2.5 py-1.5 text-[11px] font-medium cursor-pointer">
                    <span>Snap to Grid (20px)</span>
                    <input
                      type="checkbox"
                      checked={snapToGrid}
                      onChange={(e) => setSnapToGrid(e.target.checked)}
                      className="accent-go-lime"
                    />
                  </label>
                </div>

                {/* TEXT INSPECTOR */}
                {inspector.kind === "text" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block font-semibold text-go-ink mb-1">
                        Font Family
                      </label>
                      <select
                        value={inspector.fontFamily}
                        onChange={(e) =>
                          updateActiveProp({ fontFamily: e.target.value })
                        }
                        className="w-full rounded-xl border border-go-border bg-go-bg px-2.5 py-2 text-xs focus:border-go-lime focus:outline-none"
                      >
                        {[...EDITOR_FONTS, ...customFonts].map((f) => (
                          <option key={f.value} value={f.value}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                      <label className="mt-1.5 block cursor-pointer rounded-lg border border-dashed border-go-border bg-go-bg px-2 py-1 text-center text-[10px] font-semibold text-go-muted hover:border-go-lime hover:text-go-charcoal">
                        + Upload Custom Font (.ttf / .otf / .woff2)
                        <input
                          type="file"
                          accept=".ttf,.otf,.woff,.woff2"
                          className="hidden"
                          onChange={handleCustomFontUpload}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-go-ink mb-1">
                          Text Highlight
                        </label>
                        <div className="flex gap-1">
                          <input
                            type="color"
                            value={inspector.textBgColor || "#FFFFFF"}
                            onChange={(e) => {
                              const canvas = fabricRef.current;
                              const obj = canvas?.getActiveObject();
                              if (!canvas || !obj) return;
                              obj.set("backgroundColor", e.target.value);
                              setInspector((p) => ({ ...p, textBgColor: e.target.value }));
                              canvas.requestRenderAll();
                              recordChange();
                            }}
                            className="flex-1 h-8 rounded-lg border border-go-border cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const canvas = fabricRef.current;
                              const obj = canvas?.getActiveObject();
                              if (!canvas || !obj) return;
                              obj.set("backgroundColor", "");
                              setInspector((p) => ({ ...p, textBgColor: "" }));
                              canvas.requestRenderAll();
                              recordChange();
                            }}
                            className="rounded-lg border border-go-border px-2 text-[10px] font-semibold hover:bg-go-surfaceAlt"
                            title="Clear highlight"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block font-semibold text-go-ink mb-1">
                          Text Gradient
                        </label>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            type="button"
                            onClick={() => applyTextGradient("#F59E0B", "#EF4444")}
                            className="h-8 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 text-[10px] font-bold text-white"
                          >
                            Gold
                          </button>
                          <button
                            type="button"
                            onClick={() => applyTextGradient("#38BDF8", "#6366F1")}
                            className="h-8 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 text-[10px] font-bold text-white"
                          >
                            Sky
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-go-ink mb-1">
                          Font Size
                        </label>
                        <input
                          type="number"
                          min={8}
                          max={240}
                          value={inspector.fontSize}
                          onChange={(e) =>
                            updateActiveProp({
                              fontSize: Number(e.target.value) || 16,
                            })
                          }
                          className="w-full rounded-xl border border-go-border bg-go-bg px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-go-ink mb-1">
                          Colour
                        </label>
                        <input
                          type="color"
                          value={inspector.fill}
                          onChange={(e) =>
                            updateActiveProp({ fill: e.target.value })
                          }
                          className="w-full h-8 rounded-lg border border-go-border cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        onClick={() =>
                          updateActiveProp({
                            fontWeight:
                              inspector.fontWeight === "bold" ||
                              inspector.fontWeight === "700"
                                ? "normal"
                                : "bold",
                          })
                        }
                        className={`flex-1 rounded-lg border py-2 flex justify-center ${
                          inspector.fontWeight === "bold" ||
                          inspector.fontWeight === "700"
                            ? "bg-go-charcoal text-white border-go-charcoal"
                            : "border-go-border"
                        }`}
                      >
                        <Bold className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          updateActiveProp({
                            fontStyle:
                              inspector.fontStyle === "italic"
                                ? "normal"
                                : "italic",
                          })
                        }
                        className={`flex-1 rounded-lg border py-2 flex justify-center ${
                          inspector.fontStyle === "italic"
                            ? "bg-go-charcoal text-white border-go-charcoal"
                            : "border-go-border"
                        }`}
                      >
                        <Italic className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          updateActiveProp({ underline: !inspector.underline })
                        }
                        className={`flex-1 rounded-lg border py-2 flex justify-center ${
                          inspector.underline
                            ? "bg-go-charcoal text-white border-go-charcoal"
                            : "border-go-border"
                        }`}
                      >
                        <Underline className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex gap-1.5">
                      {(
                        [
                          ["left", AlignLeft],
                          ["center", AlignCenter],
                          ["right", AlignRight],
                        ] as const
                      ).map(([al, Icon]) => (
                        <button
                          key={al}
                          onClick={() => updateActiveProp({ textAlign: al })}
                          className={`flex-1 rounded-lg border py-2 flex justify-center ${
                            inspector.textAlign === al
                              ? "bg-go-limeSoft border-go-lime"
                              : "border-go-border"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Letter Spacing</span>
                        <span>{inspector.charSpacing}</span>
                      </div>
                      <input
                        type="range"
                        min={-50}
                        max={400}
                        value={inspector.charSpacing}
                        onChange={(e) =>
                          updateActiveProp({
                            charSpacing: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Line Spacing</span>
                        <span>{inspector.lineHeight.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={0.8}
                        max={2.6}
                        step={0.05}
                        value={inspector.lineHeight}
                        onChange={(e) =>
                          updateActiveProp({
                            lineHeight: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    {/* Text Case Transform */}
                    <div>
                      <label className="block font-semibold mb-1.5">Text Case</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => transformTextCase("upper")}
                          className="rounded-lg border border-go-border py-1.5 text-[11px] font-bold hover:bg-go-surfaceAlt"
                        >
                          AA
                        </button>
                        <button
                          type="button"
                          onClick={() => transformTextCase("lower")}
                          className="rounded-lg border border-go-border py-1.5 text-[11px] font-bold hover:bg-go-surfaceAlt"
                        >
                          aa
                        </button>
                        <button
                          type="button"
                          onClick={() => transformTextCase("title")}
                          className="rounded-lg border border-go-border py-1.5 text-[11px] font-bold hover:bg-go-surfaceAlt"
                        >
                          Aa
                        </button>
                      </div>
                    </div>

                    {/* Text Outline */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <label className="block font-semibold mb-1">Outline</label>
                        <input
                          type="color"
                          value={inspector.stroke}
                          onChange={(e) =>
                            updateActiveProp({ stroke: e.target.value })
                          }
                          className="w-full h-8 rounded-lg border border-go-border cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Width ({inspector.strokeWidth}px)
                        </label>
                        <input
                          type="range"
                          min={0}
                          max={10}
                          value={inspector.strokeWidth}
                          onChange={(e) =>
                            updateActiveProp({
                              strokeWidth: Number(e.target.value),
                            })
                          }
                          className="w-full accent-go-lime mt-2"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* SHAPE INSPECTOR */}
                {inspector.kind === "shape" && (
                  <div className="space-y-4">
                    {/* Insert Photo into Frame */}
                    <div className="rounded-xl border border-go-lime/50 bg-go-limeSoft/40 p-3 space-y-2.5">
                      <p className="text-[11px] font-bold text-go-charcoal flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-go-lime" />
                        Use as Photo Frame
                      </p>
                      <label className="cursor-pointer w-full flex items-center justify-center gap-1.5 rounded-lg bg-go-charcoal py-2 text-[11px] font-semibold text-white hover:bg-black transition">
                        <Upload className="w-3.5 h-3.5 text-go-limeBright" />
                        Upload Photo from Device
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, "PHOTO")}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowFrameGallery((v) => !v)}
                        className="w-full rounded-lg border border-go-border bg-white py-1.5 text-[11px] font-semibold text-go-charcoal hover:border-go-lime transition"
                      >
                        {showFrameGallery
                          ? "Hide Gallery"
                          : "Choose from Uploads / Gallery"}
                      </button>

                      {showFrameGallery && (
                        <div className="grid grid-cols-3 gap-1.5 pt-1 max-h-40 overflow-y-auto">
                          {assets.map((asset) => (
                            <button
                              key={asset.id}
                              type="button"
                              onClick={() =>
                                fillSelectedFrameWithImage(asset.dataUrl)
                              }
                              className="aspect-square rounded-lg overflow-hidden border border-go-border hover:border-go-lime"
                              title={asset.name}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={asset.dataUrl}
                                alt={asset.name}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                          {BUILTIN_PHOTOS.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => fillSelectedFrameWithImage(p.url)}
                              className="aspect-square rounded-lg overflow-hidden border border-go-border hover:border-go-lime"
                              title={p.name}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={p.url}
                                alt={p.name}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold mb-1">
                          Fill Colour
                        </label>
                        <input
                          type="color"
                          value={inspector.fill}
                          onChange={(e) =>
                            updateActiveProp({ fill: e.target.value })
                          }
                          className="w-full h-9 rounded-lg border border-go-border cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Border Colour
                        </label>
                        <input
                          type="color"
                          value={inspector.stroke}
                          onChange={(e) =>
                            updateActiveProp({ stroke: e.target.value })
                          }
                          className="w-full h-9 rounded-lg border border-go-border cursor-pointer"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Border Width</span>
                        <span>{inspector.strokeWidth} px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        value={inspector.strokeWidth}
                        onChange={(e) =>
                          updateActiveProp({
                            strokeWidth: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Corner Radius</span>
                        <span>{inspector.rx} px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={80}
                        value={inspector.rx}
                        onChange={(e) =>
                          updateActiveProp({ rx: Number(e.target.value) })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>
                  </div>
                )}

                {/* IMAGE INSPECTOR */}
                {inspector.kind === "image" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <label className="cursor-pointer rounded-xl border border-go-border bg-go-bg py-2 text-center font-semibold hover:border-go-lime">
                        Replace Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={replaceSelectedImage}
                        />
                      </label>
                      <button
                        onClick={cropSelectedImage}
                        className="flex items-center justify-center gap-1 rounded-xl border border-go-border bg-go-bg py-2 font-semibold hover:border-go-lime"
                      >
                        <Crop className="w-3.5 h-3.5" />
                        Crop Inset
                      </button>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">
                        Filter
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["none", "grayscale", "sepia"] as const).map((f) => (
                          <button
                            key={f}
                            onClick={() => updateActiveProp({ filterPreset: f })}
                            className={`rounded-lg border py-1.5 capitalize font-medium ${
                              inspector.filterPreset === f
                                ? "bg-go-charcoal text-white border-go-charcoal"
                                : "border-go-border"
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Brightness</span>
                        <span>{Math.round(inspector.brightness * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-0.5}
                        max={0.5}
                        step={0.05}
                        value={inspector.brightness}
                        onChange={(e) =>
                          updateActiveProp({
                            brightness: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Contrast</span>
                        <span>{Math.round(inspector.contrast * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-0.5}
                        max={0.5}
                        step={0.05}
                        value={inspector.contrast}
                        onChange={(e) =>
                          updateActiveProp({
                            contrast: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Saturation</span>
                        <span>{Math.round(inspector.saturation * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={-1}
                        max={1}
                        step={0.05}
                        value={inspector.saturation}
                        onChange={(e) =>
                          updateActiveProp({
                            saturation: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-semibold">Blur</span>
                        <span>{Math.round(inspector.blur * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={0.8}
                        step={0.05}
                        value={inspector.blur}
                        onChange={(e) =>
                          updateActiveProp({
                            blur: Number(e.target.value),
                          })
                        }
                        className="w-full accent-go-lime"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">
                        Shape Mask
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["none", "circle", "rounded"] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => applyImageMask(m)}
                            className="rounded-lg border border-go-border bg-go-bg py-1.5 capitalize text-[11px] font-medium hover:border-go-lime"
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* COMMON: Opacity & Rotation */}
                <div className="space-y-3 pt-2 border-t border-go-border">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold">Transparency</span>
                      <span>{Math.round(inspector.opacity * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={1}
                      step={0.05}
                      value={inspector.opacity}
                      onChange={(e) =>
                        updateActiveProp({ opacity: Number(e.target.value) })
                      }
                      className="w-full accent-go-lime"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold flex items-center gap-1">
                        <RotateCw className="w-3 h-3" />
                        Rotation
                      </span>
                      <span>{inspector.angle}°</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={360}
                      value={inspector.angle}
                      onChange={(e) =>
                        updateActiveProp({ angle: Number(e.target.value) })
                      }
                      className="w-full accent-go-lime"
                    />
                  </div>

                  {/* Flip Horizontal / Vertical */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => flipActive("X")}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-go-border py-2 text-[11px] font-semibold hover:bg-go-surfaceAlt"
                    >
                      <FlipHorizontal2 className="w-3.5 h-3.5" />
                      Flip H
                    </button>
                    <button
                      type="button"
                      onClick={() => flipActive("Y")}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-go-border py-2 text-[11px] font-semibold hover:bg-go-surfaceAlt"
                    >
                      <FlipVertical2 className="w-3.5 h-3.5" />
                      Flip V
                    </button>
                  </div>

                  {/* Drop Shadow */}
                  <div className="pt-2 border-t border-go-border space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Drop Shadow</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateActiveProp({ hasShadow: !inspector.hasShadow })
                        }
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                          inspector.hasShadow
                            ? "bg-go-charcoal text-white border-go-charcoal"
                            : "border-go-border text-go-muted"
                        }`}
                      >
                        {inspector.hasShadow ? "On" : "Off"}
                      </button>
                    </div>
                    {inspector.hasShadow && (
                      <div className="grid grid-cols-2 gap-2 items-center">
                        <div>
                          <label className="block text-[10px] font-semibold mb-1">
                            Color
                          </label>
                          <input
                            type="color"
                            value={inspector.shadowColor}
                            onChange={(e) =>
                              updateActiveProp({ shadowColor: e.target.value })
                            }
                            className="w-full h-8 rounded-lg border border-go-border cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold mb-1">
                            Blur ({inspector.shadowBlur}px)
                          </label>
                          <input
                            type="range"
                            min={0}
                            max={36}
                            value={inspector.shadowBlur}
                            onChange={(e) =>
                              updateActiveProp({
                                shadowBlur: Number(e.target.value),
                              })
                            }
                            className="w-full accent-go-lime"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
          <LayerPanel
            canvas={fabricRef.current}
            revision={layerRevision}
            onSync={() => {
              syncInspector();
              setLayerRevision((r) => r + 1);
            }}
          />
        </aside>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden h-14 shrink-0 bg-white border-t border-go-border flex items-center justify-around px-1 z-30">
        {leftTabs.slice(0, 5).map((t) => {
          const Icon = t.icon;
          const active = mobileDrawerOpen && leftTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                setLeftTab(t.id);
                setMobileInspectorOpen(false);
                setMobileDrawerOpen((prev) => (leftTab === t.id ? !prev : true));
              }}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-semibold ${
                active ? "text-go-lime" : "text-go-muted"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
        <button
          onClick={() => {
            setMobileDrawerOpen(false);
            setMobileInspectorOpen((prev) => !prev);
          }}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-semibold ${
            mobileInspectorOpen ? "text-go-lime" : "text-go-charcoal"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Edit
        </button>
      </nav>

      {/* Modals */}
      <ExportModal
        open={exportOpen}
        title={title}
        width={docWidth}
        height={docHeight}
        onClose={() => setExportOpen(false)}
        getExportDataUrl={getExportDataUrl}
      />
      <PreviewModal
        open={previewOpen}
        title={title}
        previewDataUrl={previewUrl}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
