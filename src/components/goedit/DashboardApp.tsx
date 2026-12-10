"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Home,
  PlusSquare,
  LayoutTemplate,
  FolderHeart,
  FileEdit,
  Heart,
  Clock,
  Trash2,
  Settings,
  Search,
  Plus,
  Menu,
  X,
  User,
  LogOut,
  FolderPlus,
  Copy,
  RotateCcw,
  Sparkles,
  Image as ImageIcon,
  Upload,
  Check,
  Pencil,
  ShieldCheck,
  Sun,
  Moon,
  BookOpen,
  LayoutGrid,
  Briefcase,
  Maximize2,
  HelpCircle,
} from "lucide-react";
import {
  GOEDIT_TEMPLATES,
  TEMPLATE_CATEGORY_GROUPS,
} from "@/lib/goedit/templates";
import {
  DIMENSION_PRESETS,
  GoEditAssetRecord,
  GoEditDesignRecord,
  GoEditFolderRecord,
  GoEditSiteSettingsData,
  GoEditTemplate,
  GoEditUserProfile,
  TemplateCategoryGroup,
} from "@/lib/goedit/types";
import { guestStorage } from "@/lib/goedit/storage";
import { GoEditLogo } from "./GoEditLogo";
import { TemplatePreview } from "./TemplatePreview";
import { AuthModal } from "./AuthModal";
import { StartFromScratchModal } from "./StartFromScratchModal";

type NavSection =
  | "home"
  | "templates"
  | "designs"
  | "drafts"
  | "favourites"
  | "recent"
  | "brandkit"
  | "sizes"
  | "uploads"
  | "learn"
  | "trash"
  | "settings";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function DashboardApp() {
  const router = useRouter();
  const [user, setUser] = useState<GoEditUserProfile | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [cmsTemplates, setCmsTemplates] =
    useState<GoEditTemplate[]>(GOEDIT_TEMPLATES);
  const [cmsSettings, setCmsSettings] = useState<GoEditSiteSettingsData | null>(
    null
  );

  const [activeNav, setActiveNav] = useState<NavSection>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<
    "All" | TemplateCategoryGroup
  >("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [templateFilter, setTemplateFilter] = useState<
    "all" | "popular" | "recent_added" | "recent_used"
  >("all");
  const [recentTemplateIds, setRecentTemplateIds] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [brandColors, setBrandColors] = useState<string[]>([
    "#101C2C",
    "#D4AF37",
    "#A3E635",
    "#FFFFFF",
  ]);
  const [newBrandColor, setNewBrandColor] = useState("#2563EB");
  const [brandLogos, setBrandLogos] = useState<
    { id: string; name: string; dataUrl: string }[]
  >([]);

  const [designs, setDesigns] = useState<GoEditDesignRecord[]>([]);
  const [folders, setFolders] = useState<GoEditFolderRecord[]>([]);
  const [assets, setAssets] = useState<GoEditAssetRecord[]>([]);
  const [favTemplateIds, setFavTemplateIds] = useState<string[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string | "all">("all");
  const [designsSubTab, setDesignsSubTab] = useState<"designs" | "library">(
    "designs"
  );

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "register">(
    "login"
  );
  const [scratchModalOpen, setScratchModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creatingFolder, setCreatingFolder] = useState(false);

  // Settings form state
  const [profileName, setProfileName] = useState("");
  const [profileChurch, setProfileChurch] = useState("");
  const [settingsMessage, setSettingsMessage] = useState<string | null>(null);

  // Load session + CMS data + local preferences
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("goedit_theme");
      if (savedTheme === "dark") setDarkMode(true);
      const savedRecent = JSON.parse(
        localStorage.getItem("goedit_recent_templates") || "[]"
      );
      if (Array.isArray(savedRecent)) setRecentTemplateIds(savedRecent);
      const savedKit = JSON.parse(
        localStorage.getItem("goedit_brand_kit") || "null"
      );
      if (savedKit) {
        if (Array.isArray(savedKit.colors)) setBrandColors(savedKit.colors);
        if (Array.isArray(savedKit.logos)) setBrandLogos(savedKit.logos);
      }
    } catch {
      // ignore storage errors
    }
    let active = true;
    async function init() {
      try {
        const [meRes, cmsRes] = await Promise.all([
          fetch("/api/goedit/auth/me"),
          fetch("/api/goedit/cms"),
        ]);
        const data = await meRes.json();
        if (!active) return;
        if (data.user) {
          setUser(data.user);
          setProfileName(data.user.name || "");
          setProfileChurch(data.user.churchName || "");
        }
        if (cmsRes.ok) {
          const cmsData = await cmsRes.json();
          if (Array.isArray(cmsData.templates) && cmsData.templates.length > 0) {
            setCmsTemplates(cmsData.templates);
          }
          if (cmsData.settings) {
            setCmsSettings(cmsData.settings);
          }
        }
      } catch {
        // Guest fallback
      } finally {
        if (active) setAuthLoaded(true);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!authLoaded) return;
    loadWorkspaceData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoaded, user?.id]);

  async function loadWorkspaceData() {
    if (user) {
      const [dRes, fRes, aRes, favRes] = await Promise.all([
        fetch("/api/goedit/designs"),
        fetch("/api/goedit/folders"),
        fetch("/api/goedit/assets"),
        fetch("/api/goedit/favourites"),
      ]);
      const dTrashRes = await fetch("/api/goedit/designs?status=TRASH");
      const [dJson, dTrashJson, fJson, aJson, favJson] = await Promise.all([
        dRes.json(),
        dTrashRes.json(),
        fRes.json(),
        aRes.json(),
        favRes.json(),
      ]);
      const combined = [
        ...(dJson.designs || []),
        ...(dTrashJson.designs || []),
      ];
      setDesigns(combined);
      setFolders(fJson.folders || []);
      setAssets(aJson.assets || []);
      setFavTemplateIds(favJson.templateIds || []);
    } else {
      setDesigns(guestStorage.listDesigns());
      setFolders(guestStorage.listFolders());
      setAssets(guestStorage.listAssets());
      setFavTemplateIds(guestStorage.listFavouriteTemplateIds());
    }
  }

  async function handleLogout() {
    await fetch("/api/goedit/auth/logout", { method: "POST" });
    setUser(null);
    setDesigns(guestStorage.listDesigns());
    setFolders(guestStorage.listFolders());
    setAssets(guestStorage.listAssets());
    setFavTemplateIds(guestStorage.listFavouriteTemplateIds());
  }

  async function toggleTemplateFavourite(templateId: string) {
    if (user) {
      const res = await fetch("/api/goedit/favourites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId }),
      });
      if (res.ok) {
        const data = await res.json();
        setFavTemplateIds((prev) =>
          data.favourited
            ? [...prev, templateId]
            : prev.filter((id) => id !== templateId)
        );
      }
    } else {
      const favourited = guestStorage.toggleFavouriteTemplate(templateId);
      setFavTemplateIds((prev) =>
        favourited
          ? [...prev, templateId]
          : prev.filter((id) => id !== templateId)
      );
    }
  }

  async function toggleDesignFavourite(design: GoEditDesignRecord) {
    const nextFav = !design.isFavourite;
    if (user) {
      await fetch(`/api/goedit/designs/${design.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFavourite: nextFav }),
      });
    } else {
      guestStorage.updateDesign(design.id, { isFavourite: nextFav });
    }
    setDesigns((prev) =>
      prev.map((d) => (d.id === design.id ? { ...d, isFavourite: nextFav } : d))
    );
  }

  async function renameDesign(design: GoEditDesignRecord) {
    const nextTitle = window.prompt("Rename design:", design.title);
    if (!nextTitle || !nextTitle.trim()) return;
    if (user) {
      await fetch(`/api/goedit/designs/${design.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: nextTitle.trim() }),
      });
    } else {
      guestStorage.updateDesign(design.id, { title: nextTitle.trim() });
    }
    setDesigns((prev) =>
      prev.map((d) =>
        d.id === design.id ? { ...d, title: nextTitle.trim() } : d
      )
    );
  }

  async function duplicateDesign(design: GoEditDesignRecord) {
    if (user) {
      const res = await fetch("/api/goedit/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${design.title} (Copy)`,
          category: design.category,
          templateId: design.templateId,
          width: design.width,
          height: design.height,
          dimensionLabel: design.dimensionLabel,
          canvasJson: design.canvasJson,
          thumbnail: design.thumbnail,
          status: design.status === "TRASH" ? "DRAFT" : design.status,
          folderId: design.folderId,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setDesigns((prev) => [data.design, ...prev]);
      }
    } else {
      const copy = guestStorage.saveDesign({
        title: `${design.title} (Copy)`,
        category: design.category,
        templateId: design.templateId,
        width: design.width,
        height: design.height,
        dimensionLabel: design.dimensionLabel,
        canvasJson: design.canvasJson,
        thumbnail: design.thumbnail,
        status: design.status === "TRASH" ? "DRAFT" : design.status,
        folderId: design.folderId,
      });
      setDesigns((prev) => [copy, ...prev]);
    }
  }

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("goedit_theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  }

  function openTemplateInEditor(tpl: GoEditTemplate) {
    try {
      const nextRecent = [
        tpl.id,
        ...recentTemplateIds.filter((id) => id !== tpl.id),
      ].slice(0, 12);
      setRecentTemplateIds(nextRecent);
      localStorage.setItem(
        "goedit_recent_templates",
        JSON.stringify(nextRecent)
      );
    } catch {
      // ignore
    }
    router.push(`/editor?template=${tpl.id}`);
  }

  async function duplicateTemplateAsDesign(tpl: GoEditTemplate) {
    if (user) {
      const res = await fetch("/api/goedit/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${tpl.name} (Copy)`,
          category: tpl.category,
          templateId: tpl.id,
          width: tpl.width,
          height: tpl.height,
          dimensionLabel: tpl.dimensionLabel,
          canvasJson: JSON.stringify(tpl.canvasJson),
          status: "DRAFT",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        router.push(`/editor/${data.design.id}`);
        return;
      }
    }
    const copy = guestStorage.saveDesign({
      title: `${tpl.name} (Copy)`,
      category: tpl.category,
      templateId: tpl.id,
      width: tpl.width,
      height: tpl.height,
      dimensionLabel: tpl.dimensionLabel,
      canvasJson: JSON.stringify(tpl.canvasJson),
      status: "DRAFT",
    });
    router.push(`/editor/${copy.id}`);
  }

  async function moveDesignToTrash(design: GoEditDesignRecord) {
    if (!window.confirm(`Move "${design.title}" to Trash?`)) return;
    if (user) {
      await fetch(`/api/goedit/designs/${design.id}`, { method: "DELETE" });
    } else {
      guestStorage.deleteDesign(design.id, false);
    }
    setDesigns((prev) =>
      prev.map((d) => (d.id === design.id ? { ...d, status: "TRASH" } : d))
    );
  }

  async function restoreDesign(design: GoEditDesignRecord) {
    if (user) {
      await fetch(`/api/goedit/designs/${design.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "DRAFT" }),
      });
    } else {
      guestStorage.updateDesign(design.id, { status: "DRAFT", trashedAt: null });
    }
    setDesigns((prev) =>
      prev.map((d) => (d.id === design.id ? { ...d, status: "DRAFT" } : d))
    );
  }

  async function permanentlyDeleteDesign(design: GoEditDesignRecord) {
    if (!window.confirm(`Permanently delete "${design.title}"?`)) return;
    if (user) {
      await fetch(`/api/goedit/designs/${design.id}?permanent=true`, {
        method: "DELETE",
      });
    } else {
      guestStorage.deleteDesign(design.id, true);
    }
    setDesigns((prev) => prev.filter((d) => d.id !== design.id));
  }

  async function moveDesignToFolder(designId: string, folderId: string | null) {
    if (user) {
      await fetch(`/api/goedit/designs/${designId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folderId }),
      });
    } else {
      guestStorage.updateDesign(designId, { folderId });
    }
    setDesigns((prev) =>
      prev.map((d) => (d.id === designId ? { ...d, folderId } : d))
    );
  }

  async function handleCreateFolder(e: React.FormEvent) {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    if (user) {
      const res = await fetch("/api/goedit/folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newFolderName.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        setFolders((prev) => [...prev, data.folder]);
      }
    } else {
      const created = guestStorage.createFolder(newFolderName.trim());
      setFolders((prev) => [...prev, created]);
    }
    setNewFolderName("");
    setCreatingFolder(false);
  }

  async function handleAssetUpload(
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
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function handleDeleteAsset(id: string) {
    if (user) {
      await fetch(`/api/goedit/assets?id=${id}`, { method: "DELETE" });
    } else {
      guestStorage.deleteAsset(id);
    }
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSettingsMessage(null);
    const res = await fetch("/api/goedit/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: profileName, churchName: profileChurch }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUser(data.user);
      setSettingsMessage("Profile saved successfully.");
    } else {
      setSettingsMessage(data.error || "Failed to update profile.");
    }
  }

  // Filtered lists
  const q = searchQuery.trim().toLowerCase();

  const filteredTemplates = useMemo(() => {
    let list = cmsTemplates.filter((t) => {
      if (selectedGroup !== "All" && t.group !== selectedGroup) return false;
      if (selectedCategory !== "All" && t.category !== selectedCategory)
        return false;
      if (templateFilter === "popular" && !t.popular) return false;
      if (templateFilter === "recent_used" && !recentTemplateIds.includes(t.id))
        return false;
      if (q) {
        const hay = `${t.name} ${t.category} ${t.group} ${t.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (templateFilter === "recent_added") {
      list = [...list].reverse();
    } else if (templateFilter === "recent_used") {
      list = [...list].sort(
        (a, b) =>
          recentTemplateIds.indexOf(a.id) - recentTemplateIds.indexOf(b.id)
      );
    }
    return list;
  }, [
    cmsTemplates,
    selectedGroup,
    selectedCategory,
    templateFilter,
    recentTemplateIds,
    q,
  ]);

  const activeDesigns = useMemo(
    () =>
      designs.filter((d) => {
        if (d.status === "TRASH") return false;
        if (q && !`${d.title} ${d.category}`.toLowerCase().includes(q))
          return false;
        return true;
      }),
    [designs, q]
  );

  const draftDesigns = useMemo(
    () => activeDesigns.filter((d) => d.status === "DRAFT"),
    [activeDesigns]
  );

  const savedDesigns = useMemo(
    () =>
      activeDesigns.filter(
        (d) =>
          selectedFolderId === "all" || d.folderId === selectedFolderId
      ),
    [activeDesigns, selectedFolderId]
  );

  const favDesigns = useMemo(
    () => activeDesigns.filter((d) => d.isFavourite),
    [activeDesigns]
  );

  const favTemplates = useMemo(
    () => cmsTemplates.filter((t) => favTemplateIds.includes(t.id)),
    [cmsTemplates, favTemplateIds]
  );

  const trashedDesigns = useMemo(
    () => designs.filter((d) => d.status === "TRASH"),
    [designs]
  );

  const popularTemplates = useMemo(
    () => cmsTemplates.filter((t) => t.popular).slice(0, 6),
    [cmsTemplates]
  );

  const navItems: {
    id: NavSection | "create" | "programme" | "collage" | "ai";
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "create", label: "Create New Design", icon: PlusSquare },
    { id: "templates", label: "Templates", icon: LayoutTemplate },
    { id: "programme", label: "Programme Builder", icon: BookOpen },
    { id: "collage", label: "Photo Collage", icon: LayoutGrid },
    { id: "brandkit", label: "Brand Kit", icon: Briefcase },
    { id: "sizes", label: "Canvas Sizes", icon: Maximize2 },
    {
      id: "uploads",
      label: "Media & Uploads",
      icon: ImageIcon,
      badge: assets.length || undefined,
    },
    { id: "ai", label: "AI Design Assist", icon: Sparkles },
    {
      id: "designs",
      label: "My Designs",
      icon: FolderHeart,
      badge: activeDesigns.length || undefined,
    },
    {
      id: "drafts",
      label: "Drafts",
      icon: FileEdit,
      badge: draftDesigns.length || undefined,
    },
    { id: "favourites", label: "Favourites", icon: Heart },
    { id: "recent", label: "Recently Edited", icon: Clock },
    { id: "learn", label: "Tutorials & Shortcuts", icon: HelpCircle },
    {
      id: "trash",
      label: "Trash",
      icon: Trash2,
      badge: trashedDesigns.length || undefined,
    },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  function renderTemplateCard(tpl: GoEditTemplate) {
    const isFav = favTemplateIds.includes(tpl.id);
    return (
      <div
        key={tpl.id}
        className="group flex flex-col rounded-2xl border border-go-border bg-white overflow-hidden shadow-card hover:shadow-card-hover hover:border-go-lime/60 transition-all duration-200"
      >
        <div
          onClick={() => openTemplateInEditor(tpl)}
          className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-go-surfaceAlt p-3"
        >
          <TemplatePreview
            width={tpl.width}
            height={tpl.height}
            canvasJson={tpl.canvasJson}
            bgColor={tpl.bgColor}
            className="w-full h-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleTemplateFavourite(tpl.id);
            }}
            className={`absolute right-4 top-4 rounded-full p-2 shadow-sm backdrop-blur-sm transition ${
              isFav
                ? "bg-rose-500 text-white"
                : "bg-white/90 text-go-muted hover:text-rose-500"
            }`}
            aria-label="Toggle favourite"
          >
            <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
          </button>
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
            <span className="rounded-xl bg-go-charcoal/90 backdrop-blur px-4 py-2 text-xs font-semibold text-white shadow-lg">
              Edit Template
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-go-lime">
                {tpl.category}
              </span>
              <span className="text-[11px] font-medium text-go-muted">
                {tpl.orientation}
              </span>
            </div>
            <h3 className="mt-1 text-sm font-bold text-go-charcoal line-clamp-1">
              {tpl.name}
            </h3>
            <p className="mt-0.5 text-xs text-go-muted">{tpl.dimensionLabel}</p>
          </div>

          <div className="mt-3 flex gap-2">
            <button
              onClick={() => openTemplateInEditor(tpl)}
              className="flex-1 rounded-xl bg-go-surfaceAlt py-2 text-xs font-semibold text-go-charcoal hover:bg-go-charcoal hover:text-white transition"
            >
              Edit Template
            </button>
            <button
              type="button"
              onClick={() => duplicateTemplateAsDesign(tpl)}
              className="rounded-xl bg-go-surfaceAlt p-2 text-go-ink hover:bg-go-border transition"
              title="Duplicate Template"
              aria-label="Duplicate Template"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  function renderDesignCard(design: GoEditDesignRecord, isTrash = false) {
    return (
      <div
        key={design.id}
        className="group flex flex-col rounded-2xl border border-go-border bg-white overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200"
      >
        <div
          onClick={() => !isTrash && router.push(`/editor/${design.id}`)}
          className={`relative aspect-[4/5] w-full overflow-hidden bg-go-surfaceAlt p-3 ${
            isTrash ? "" : "cursor-pointer"
          }`}
        >
          <TemplatePreview
            width={design.width}
            height={design.height}
            canvasJson={design.canvasJson}
            thumbnail={design.thumbnail}
            className="w-full h-full rounded-xl"
          />
          {!isTrash && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleDesignFavourite(design);
              }}
              className={`absolute right-4 top-4 rounded-full p-2 shadow-sm transition ${
                design.isFavourite
                  ? "bg-rose-500 text-white"
                  : "bg-white/90 text-go-muted hover:text-rose-500"
              }`}
              aria-label="Favourite design"
            >
              <Heart
                className={`w-4 h-4 ${design.isFavourite ? "fill-current" : ""}`}
              />
            </button>
          )}
          <span
            className={`absolute left-4 top-4 rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
              design.status === "DRAFT"
                ? "bg-amber-100 text-amber-800"
                : design.status === "TRASH"
                ? "bg-red-100 text-red-700"
                : "bg-lime-100 text-lime-800"
            }`}
          >
            {design.status}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-go-charcoal truncate">
                {design.title}
              </h3>
              {!isTrash && (
                <button
                  onClick={() => renameDesign(design)}
                  className="text-go-muted hover:text-go-charcoal p-1"
                  title="Rename"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="text-xs text-go-muted mt-0.5">
              {design.dimensionLabel}
            </p>
            <p className="text-[11px] text-go-muted mt-1">
              Edited {formatDate(design.lastEditedAt)}
            </p>
          </div>

          {isTrash ? (
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => restoreDesign(design)}
                className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-go-surfaceAlt py-2 text-xs font-semibold text-go-charcoal hover:bg-go-limeSoft transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restore
              </button>
              <button
                onClick={() => permanentlyDeleteDesign(design)}
                className="flex items-center justify-center rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100 transition"
              >
                Delete
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={() => router.push(`/editor/${design.id}`)}
                  className="flex-1 rounded-xl bg-go-charcoal py-2 text-xs font-semibold text-white hover:bg-black transition"
                >
                  Open Editor
                </button>
                <button
                  onClick={() => duplicateDesign(design)}
                  className="rounded-xl bg-go-surfaceAlt p-2 text-go-ink hover:bg-go-border transition"
                  title="Duplicate"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => moveDesignToTrash(design)}
                  className="rounded-xl bg-go-surfaceAlt p-2 text-go-muted hover:bg-red-50 hover:text-red-600 transition"
                  title="Move to Trash"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {folders.length > 0 && (
                <select
                  value={design.folderId || ""}
                  onChange={(e) =>
                    moveDesignToFolder(design.id, e.target.value || null)
                  }
                  className="w-full rounded-lg border border-go-border bg-go-bg px-2.5 py-1.5 text-[11px] text-go-ink focus:outline-none"
                >
                  <option value="">No Folder</option>
                  {folders.map((f) => (
                    <option key={f.id} value={f.id}>
                      Folder: {f.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex transition-colors ${
        darkMode
          ? "bg-slate-950 text-slate-100"
          : "bg-go-bg text-go-charcoal"
      }`}
    >
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-go-border flex flex-col transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-go-border">
          <GoEditLogo size="md" showTagline />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-go-muted hover:bg-go-surfaceAlt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setScratchModalOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-go-charcoal px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black transition"
          >
            <Plus className="w-4 h-4 text-go-limeBright" />
            Create New Design
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (item.id === "create") {
                    setScratchModalOpen(true);
                  } else if (item.id === "programme") {
                    router.push(
                      "/editor?tab=programme&width=1080&height=1350&label=Church%20Programme&title=Church%20Programme"
                    );
                  } else if (item.id === "collage") {
                    router.push(
                      "/editor?tab=collage&width=1080&height=1080&label=Photo%20Collage&title=Photo%20Collage"
                    );
                  } else if (item.id === "ai") {
                    router.push("/editor?tab=ai&title=AI%20Assisted%20Design");
                  } else {
                    setActiveNav(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-go-limeSoft text-go-charcoal font-semibold"
                    : "text-go-muted hover:bg-go-surfaceAlt hover:text-go-charcoal"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-go-lime" : "text-go-muted"
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-go-surfaceAlt px-2 py-0.5 text-[11px] font-semibold text-go-ink">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-go-border space-y-2.5">
          <button
            onClick={() => router.push("/go-admin")}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-go-surfaceAlt py-2 text-xs font-semibold text-go-charcoal hover:bg-go-limeSoft transition"
          >
            <ShieldCheck className="w-4 h-4 text-go-lime" />
            WP-Admin Backend
          </button>
          {user ? (
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-go-charcoal truncate">
                  {user.name}
                </p>
                <p className="text-[11px] text-go-muted truncate">
                  {user.churchName || user.email}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-lg p-2 text-go-muted hover:bg-go-surfaceAlt hover:text-red-600 transition"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthModalMode("login");
                setAuthModalOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-go-border bg-go-bg py-2.5 text-xs font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
            >
              <User className="w-4 h-4" />
              Sign In / Sync Account
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-go-border px-4 sm:px-8 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-xl border border-go-border p-2 text-go-charcoal hover:bg-go-surfaceAlt"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="lg:hidden">
                <GoEditLogo size="sm" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-bold text-go-charcoal">
                  {user
                    ? `Welcome back, ${user.name.split(" ")[0]}`
                    : "Welcome to Go-edit"}
                </h1>
                <p className="text-xs text-go-muted">
                  Create. Customize. Share.
                </p>
              </div>
            </div>

            <div className="flex-1 max-w-md mx-2 hidden md:block">
              <div className="relative">
                <Search className="w-4 h-4 text-go-muted absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates, church programmes, posters..."
                  className="w-full rounded-xl border border-go-border bg-go-bg pl-10 pr-4 py-2 text-sm focus:border-go-lime focus:bg-white focus:outline-none transition"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="rounded-xl border border-go-border bg-white p-2 text-go-charcoal hover:bg-go-surfaceAlt transition"
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle theme"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-500" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
              {!user && (
                <button
                  onClick={() => {
                    setAuthModalMode("login");
                    setAuthModalOpen(true);
                  }}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-go-border bg-white px-3.5 py-2 text-xs font-semibold text-go-charcoal hover:bg-go-surfaceAlt transition"
                >
                  <User className="w-3.5 h-3.5" />
                  Sign In
                </button>
              )}
              <button
                onClick={() => setScratchModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-go-limeBright px-4 py-2 text-xs sm:text-sm font-bold text-go-charcoal shadow-sm hover:bg-go-lime hover:text-white transition"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Create New Design</span>
                <span className="sm:hidden">New</span>
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mt-3 md:hidden">
            <div className="relative">
              <Search className="w-4 h-4 text-go-muted absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates or designs..."
                className="w-full rounded-xl border border-go-border bg-go-bg pl-10 pr-4 py-2 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-10 animate-fade-up">
          {/* HOME VIEW */}
          {activeNav === "home" && (
            <>
              {/* Hero Studio Card */}
              {cmsSettings?.announcementBar && (
                <div className="rounded-2xl bg-go-limeSoft border border-go-lime/40 px-4 py-2.5 text-xs font-semibold text-go-charcoal flex items-center justify-center text-center">
                  {cmsSettings.announcementBar}
                </div>
              )}
              <section className="relative overflow-hidden rounded-3xl bg-go-charcoal p-6 sm:p-10 text-white shadow-xl">
                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-go-limeBright mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    {cmsSettings?.heroBadge || "Church Graphic Design Studio"}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                    {cmsSettings?.heroTitle ||
                      "Design inspiring church programmes, posters & flyers in minutes."}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300">
                    {cmsSettings?.heroSubtitle ||
                      "Start with a curated template or a blank canvas. Customize typography, scripture, colours, and church photos—then export print-ready PDFs or high-res images."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setScratchModalOpen(true)}
                      className="rounded-xl bg-go-limeBright px-5 py-3 text-sm font-bold text-go-charcoal hover:bg-white transition"
                    >
                      Start from Scratch
                    </button>
                    <button
                      onClick={() => setActiveNav("templates")}
                      className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                    >
                      Browse All {cmsTemplates.length} Templates
                    </button>
                  </div>
                </div>
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-go-lime/20 blur-3xl"
                  aria-hidden="true"
                />
              </section>

              {/* Recent Designs */}
              {activeDesigns.length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-go-charcoal">
                      Recent Designs
                    </h2>
                    <button
                      onClick={() => setActiveNav("designs")}
                      className="text-xs font-semibold text-go-muted hover:text-go-charcoal"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {activeDesigns.slice(0, 4).map((d) => renderDesignCard(d))}
                  </div>
                </section>
              )}

              {/* Browse Categories */}
              <section>
                <h2 className="text-lg font-bold text-go-charcoal mb-4">
                  Browse Categories
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {TEMPLATE_CATEGORY_GROUPS.map((g) => (
                    <button
                      key={g.group}
                      onClick={() => {
                        setSelectedGroup(g.group);
                        setSelectedCategory("All");
                        setActiveNav("templates");
                      }}
                      className="group rounded-2xl border border-go-border bg-white p-5 text-left shadow-card hover:border-go-lime hover:shadow-card-hover transition"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-go-lime">
                        {g.categories.length} Subcategories
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-go-charcoal group-hover:text-black">
                        {g.group}
                      </h3>
                      <p className="mt-1.5 text-xs text-go-muted line-clamp-2">
                        {g.categories.slice(0, 4).join(" • ")}
                      </p>
                    </button>
                  ))}
                </div>
              </section>

              {/* Popular Templates */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-go-charcoal">
                    Popular Templates
                  </h2>
                  <button
                    onClick={() => setActiveNav("templates")}
                    className="text-xs font-semibold text-go-muted hover:text-go-charcoal"
                  >
                    Explore library →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {popularTemplates.map((tpl) => renderTemplateCard(tpl))}
                </div>
              </section>

              {/* Your Drafts */}
              {draftDesigns.length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-go-charcoal">
                      Your Drafts
                    </h2>
                    <button
                      onClick={() => setActiveNav("drafts")}
                      className="text-xs font-semibold text-go-muted hover:text-go-charcoal"
                    >
                      Manage drafts →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {draftDesigns.slice(0, 4).map((d) => renderDesignCard(d))}
                  </div>
                </section>
              )}

              {/* Suggested Templates */}
              <section>
                <h2 className="text-lg font-bold text-go-charcoal mb-4">
                  Suggested for Your Ministry
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {GOEDIT_TEMPLATES.slice(6, 10).map((tpl) =>
                    renderTemplateCard(tpl)
                  )}
                </div>
              </section>
            </>
          )}

          {/* TEMPLATES VIEW */}
          {activeNav === "templates" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-go-charcoal">
                    Template Library
                  </h2>
                  <p className="text-sm text-go-muted">
                    Click any template to open and customize it in the Go-edit studio.
                  </p>
                </div>
              </div>

              {/* Quick Template Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "All Templates" },
                    { id: "popular", label: "Popular" },
                    { id: "recent_added", label: "Recently Added" },
                    { id: "recent_used", label: "Recently Used" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setTemplateFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      templateFilter === f.id
                        ? "bg-go-limeBright text-go-charcoal"
                        : "bg-white border border-go-border text-go-muted hover:text-go-charcoal"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Category Group Tabs */}
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "All",
                    "Church Programmes",
                    "Conferences",
                    "Church Events",
                    "Other Designs",
                  ] as const
                ).map((grp) => (
                  <button
                    key={grp}
                    onClick={() => {
                      setSelectedGroup(grp);
                      setSelectedCategory("All");
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      selectedGroup === grp
                        ? "bg-go-charcoal text-white"
                        : "bg-white border border-go-border text-go-ink hover:bg-go-surfaceAlt"
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              {/* Subcategory Pills */}
              {selectedGroup !== "All" && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      selectedCategory === "All"
                        ? "bg-go-limeSoft text-go-charcoal font-semibold"
                        : "bg-white border border-go-border text-go-muted"
                    }`}
                  >
                    All {selectedGroup}
                  </button>
                  {TEMPLATE_CATEGORY_GROUPS.find(
                    (g) => g.group === selectedGroup
                  )?.categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                        selectedCategory === cat
                          ? "bg-go-limeSoft text-go-charcoal font-semibold"
                          : "bg-white border border-go-border text-go-muted hover:text-go-charcoal"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              {filteredTemplates.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    No templates match your filter.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedGroup("All");
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="mt-3 text-xs font-semibold text-go-lime hover:underline"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredTemplates.map((tpl) => renderTemplateCard(tpl))}
                </div>
              )}
            </section>
          )}

          {/* MY DESIGNS & LIBRARY VIEW */}
          {activeNav === "designs" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-go-charcoal">
                    My Designs &amp; Library
                  </h2>
                  <p className="text-sm text-go-muted">
                    {user
                      ? "Synced privately to your Go-edit account."
                      : "Saved locally in this browser. Sign in to sync across devices."}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDesignsSubTab("designs")}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold ${
                      designsSubTab === "designs"
                        ? "bg-go-charcoal text-white"
                        : "bg-white border border-go-border text-go-ink"
                    }`}
                  >
                    Saved Designs ({activeDesigns.length})
                  </button>
                  <button
                    onClick={() => setDesignsSubTab("library")}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold ${
                      designsSubTab === "library"
                        ? "bg-go-charcoal text-white"
                        : "bg-white border border-go-border text-go-ink"
                    }`}
                  >
                    Uploaded Assets ({assets.length})
                  </button>
                </div>
              </div>

              {designsSubTab === "designs" ? (
                <>
                  {/* Folders Bar */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setSelectedFolderId("all")}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                        selectedFolderId === "all"
                          ? "bg-go-limeSoft text-go-charcoal"
                          : "bg-white border border-go-border text-go-muted"
                      }`}
                    >
                      All Folders
                    </button>
                    {folders.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFolderId(f.id)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                          selectedFolderId === f.id
                            ? "bg-go-limeSoft text-go-charcoal"
                            : "bg-white border border-go-border text-go-muted"
                        }`}
                      >
                        {f.name}
                      </button>
                    ))}
                    {creatingFolder ? (
                      <form
                        onSubmit={handleCreateFolder}
                        className="inline-flex items-center gap-1.5"
                      >
                        <input
                          type="text"
                          autoFocus
                          value={newFolderName}
                          onChange={(e) => setNewFolderName(e.target.value)}
                          placeholder="Folder name..."
                          className="rounded-lg border border-go-border bg-white px-2.5 py-1 text-xs focus:border-go-lime focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-lg bg-go-charcoal px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => setCreatingFolder(false)}
                          className="text-xs text-go-muted px-1"
                        >
                          Cancel
                        </button>
                      </form>
                    ) : (
                      <button
                        onClick={() => setCreatingFolder(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-go-border bg-white px-3 py-1.5 text-xs font-semibold text-go-muted hover:text-go-charcoal"
                      >
                        <FolderPlus className="w-3.5 h-3.5" />
                        New Folder
                      </button>
                    )}
                  </div>

                  {savedDesigns.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                      <p className="text-sm font-semibold text-go-charcoal">
                        No designs here yet.
                      </p>
                      <button
                        onClick={() => setScratchModalOpen(true)}
                        className="mt-4 rounded-xl bg-go-charcoal px-5 py-2.5 text-xs font-semibold text-white"
                      >
                        Create Your First Design
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {savedDesigns.map((d) => renderDesignCard(d))}
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    {(
                      [
                        { type: "PHOTO", label: "Upload Photo" },
                        { type: "LOGO", label: "Upload Church Logo" },
                        { type: "BACKGROUND", label: "Upload Background" },
                        { type: "ELEMENT", label: "Upload Graphic" },
                      ] as const
                    ).map((btn) => (
                      <label
                        key={btn.type}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-go-border bg-white px-4 py-2.5 text-xs font-semibold text-go-charcoal hover:border-go-lime transition"
                      >
                        <Upload className="w-3.5 h-3.5 text-go-lime" />
                        {btn.label}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleAssetUpload(e, btn.type)}
                        />
                      </label>
                    ))}
                  </div>

                  {assets.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                      <ImageIcon className="w-8 h-8 text-go-muted mx-auto mb-2" />
                      <p className="text-sm font-semibold text-go-charcoal">
                        Your asset library is empty
                      </p>
                      <p className="text-xs text-go-muted mt-1">
                        Upload church logos, speaker portraits, or backgrounds to reuse across any design.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                      {assets.map((asset) => (
                        <div
                          key={asset.id}
                          className="group relative rounded-xl border border-go-border bg-white p-2 shadow-sm"
                        >
                          <div className="aspect-square rounded-lg overflow-hidden bg-go-surfaceAlt">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={asset.dataUrl}
                              alt={asset.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="mt-1.5 text-[11px] font-semibold text-go-charcoal truncate">
                            {asset.name}
                          </p>
                          <span className="text-[10px] text-go-muted">
                            {asset.assetType}
                          </span>
                          <button
                            onClick={() => handleDeleteAsset(asset.id)}
                            className="absolute top-3 right-3 rounded-lg bg-white/90 p-1.5 text-red-600 opacity-0 group-hover:opacity-100 transition shadow"
                            title="Delete asset"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* DRAFTS VIEW */}
          {activeNav === "drafts" && (
            <section className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">Drafts</h2>
                <p className="text-sm text-go-muted">
                  Unfinished and autosaved designs ready to continue editing.
                </p>
              </div>
              {draftDesigns.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    No drafts yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {draftDesigns.map((d) => renderDesignCard(d))}
                </div>
              )}
            </section>
          )}

          {/* FAVOURITES VIEW */}
          {activeNav === "favourites" && (
            <section className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">
                  Favourites
                </h2>
                <p className="text-sm text-go-muted">
                  Your starred templates and saved designs.
                </p>
              </div>

              {favTemplates.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-go-muted mb-3">
                    Favourite Templates
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {favTemplates.map((tpl) => renderTemplateCard(tpl))}
                  </div>
                </div>
              )}

              {favDesigns.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-go-muted mb-3">
                    Favourite Designs
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {favDesigns.map((d) => renderDesignCard(d))}
                  </div>
                </div>
              )}

              {favTemplates.length === 0 && favDesigns.length === 0 && (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    No favourites yet. Click the heart icon on any template or design.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* RECENTLY EDITED VIEW */}
          {activeNav === "recent" && (
            <section className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">
                  Recently Edited
                </h2>
                <p className="text-sm text-go-muted">
                  Pick up right where you left off.
                </p>
              </div>
              {activeDesigns.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    No recent activity yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {activeDesigns.map((d) => renderDesignCard(d))}
                </div>
              )}
            </section>
          )}

          {/* TRASH VIEW */}
          {activeNav === "trash" && (
            <section className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">Trash</h2>
                <p className="text-sm text-go-muted">
                  Restore deleted designs or remove them permanently.
                </p>
              </div>
              {trashedDesigns.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    Trash is empty.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {trashedDesigns.map((d) => renderDesignCard(d, true))}
                </div>
              )}
            </section>
          )}

          {/* SETTINGS VIEW */}
          {activeNav === "settings" && (
            <section className="max-w-xl space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">
                  Account Settings
                </h2>
                <p className="text-sm text-go-muted">
                  Manage your Go-edit profile and ministry details.
                </p>
              </div>

              {user ? (
                <form
                  onSubmit={handleSaveProfile}
                  className="rounded-2xl border border-go-border bg-white p-6 space-y-4 shadow-card"
                >
                  <div>
                    <label className="block text-xs font-semibold text-go-ink mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="w-full rounded-xl border border-go-border bg-go-surfaceAlt px-3.5 py-2.5 text-sm text-go-muted"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-go-ink mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full rounded-xl border border-go-border bg-go-bg px-3.5 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-go-ink mb-1.5">
                      Church / Ministry Name
                    </label>
                    <input
                      type="text"
                      value={profileChurch}
                      onChange={(e) => setProfileChurch(e.target.value)}
                      placeholder="Grace Community Church"
                      className="w-full rounded-xl border border-go-border bg-go-bg px-3.5 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                    />
                  </div>
                  {settingsMessage && (
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-go-lime">
                      <Check className="w-4 h-4" />
                      {settingsMessage}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="rounded-xl bg-go-charcoal px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition"
                  >
                    Save Changes
                  </button>
                </form>
              ) : (
                <div className="rounded-2xl border border-go-border bg-white p-6 shadow-card">
                  <h3 className="text-base font-bold text-go-charcoal">
                    You are using Go-edit as a Guest
                  </h3>
                  <p className="mt-1 text-sm text-go-muted">
                    Sign in or create a free account to store your church designs, drafts, and uploaded photos in the cloud.
                  </p>
                  <button
                    onClick={() => {
                      setAuthModalMode("register");
                      setAuthModalOpen(true);
                    }}
                    className="mt-4 rounded-xl bg-go-charcoal px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition"
                  >
                    Create Free Account
                  </button>
                </div>
              )}
            </section>
          )}

          {/* BRAND KIT VIEW */}
          {activeNav === "brandkit" && (
            <section className="space-y-6 max-w-4xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-go-charcoal">
                    Brand Kit
                  </h2>
                  <p className="text-sm text-go-muted">
                    Save your church or business colours and logos to reuse across every design in the studio.
                  </p>
                </div>
                <button
                  onClick={() =>
                    router.push("/editor?tab=brandkit&title=Branded%20Design")
                  }
                  className="rounded-xl bg-go-charcoal px-4 py-2.5 text-xs font-semibold text-white hover:bg-black transition"
                >
                  Open in Studio →
                </button>
              </div>

              <div className="rounded-2xl border border-go-border bg-white p-6 shadow-card space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-go-charcoal mb-3">
                    Brand Colours
                  </h3>
                  <div className="flex flex-wrap items-center gap-3">
                    {brandColors.map((c) => (
                      <div key={c} className="group relative flex flex-col items-center gap-1">
                        <div
                          className="w-12 h-12 rounded-xl border border-go-border shadow-sm"
                          style={{ backgroundColor: c }}
                        />
                        <span className="text-[10px] font-mono text-go-muted">
                          {c}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = brandColors.filter((x) => x !== c);
                            setBrandColors(next);
                            try {
                              const prev = JSON.parse(localStorage.getItem("goedit_brand_kit") || "{}");
                              localStorage.setItem("goedit_brand_kit", JSON.stringify({ ...prev, colors: next }));
                            } catch {
                              // ignore
                            }
                          }}
                          className="hidden group-hover:flex absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 text-white items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 ml-2">
                      <input
                        type="color"
                        value={newBrandColor}
                        onChange={(e) => setNewBrandColor(e.target.value)}
                        className="h-10 w-12 rounded-lg border border-go-border cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (brandColors.includes(newBrandColor)) return;
                          const next = [...brandColors, newBrandColor];
                          setBrandColors(next);
                          try {
                            const prev = JSON.parse(localStorage.getItem("goedit_brand_kit") || "{}");
                            localStorage.setItem("goedit_brand_kit", JSON.stringify({ ...prev, colors: next }));
                          } catch {
                            // ignore
                          }
                        }}
                        className="rounded-xl border border-go-border bg-go-bg px-3.5 py-2 text-xs font-semibold text-go-charcoal hover:border-go-lime"
                      >
                        + Add Colour
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-go-border">
                  <h3 className="text-sm font-bold text-go-charcoal mb-3">
                    Saved Brand Logos ({brandLogos.length})
                  </h3>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-go-border bg-go-bg px-4 py-2.5 text-xs font-semibold text-go-charcoal hover:border-go-lime mb-4">
                    <Upload className="w-4 h-4 text-go-lime" />
                    Upload Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const dataUrl = String(reader.result || "");
                          if (!dataUrl) return;
                          const next = [
                            ...brandLogos,
                            { id: `logo-${Date.now()}`, name: file.name, dataUrl },
                          ];
                          setBrandLogos(next);
                          try {
                            const prev = JSON.parse(localStorage.getItem("goedit_brand_kit") || "{}");
                            localStorage.setItem("goedit_brand_kit", JSON.stringify({ ...prev, logos: next }));
                          } catch {
                            // ignore
                          }
                        };
                        reader.readAsDataURL(file);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {brandLogos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {brandLogos.map((logo) => (
                        <div
                          key={logo.id}
                          className="rounded-xl border border-go-border bg-go-bg p-3 flex flex-col items-center gap-2"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={logo.dataUrl}
                            alt={logo.name}
                            className="h-16 object-contain"
                          />
                          <span className="text-[11px] font-medium text-go-ink truncate w-full text-center">
                            {logo.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* CANVAS SIZES VIEW */}
          {activeNav === "sizes" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-go-charcoal">
                    Canvas Sizes & Print Formats
                  </h2>
                  <p className="text-sm text-go-muted">
                    Start a blank design in any standard social media, print, or church format.
                  </p>
                </div>
                <button
                  onClick={() => setScratchModalOpen(true)}
                  className="rounded-xl bg-go-charcoal px-4 py-2.5 text-xs font-semibold text-white hover:bg-black transition"
                >
                  Enter Custom Dimensions
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DIMENSION_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() =>
                      router.push(
                        `/editor?width=${preset.width}&height=${preset.height}&label=${encodeURIComponent(
                          preset.label
                        )}&title=${encodeURIComponent(preset.label)}`
                      )
                    }
                    className="rounded-2xl border border-go-border bg-white p-5 text-left shadow-card hover:border-go-lime hover:shadow-card-hover transition"
                  >
                    <span className="inline-block rounded-lg bg-go-limeSoft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-go-charcoal mb-2">
                      {preset.orientation}
                    </span>
                    <h3 className="text-sm font-bold text-go-charcoal">
                      {preset.label}
                    </h3>
                    <p className="mt-1 text-xs text-go-muted">
                      {preset.width} × {preset.height} px
                    </p>
                    <p className="mt-0.5 text-[11px] text-go-muted">
                      {preset.description}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* MEDIA & UPLOADS VIEW */}
          {activeNav === "uploads" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-go-charcoal">
                    Media & Uploads
                  </h2>
                  <p className="text-sm text-go-muted">
                    Upload photos, church logos, and custom backgrounds to use in your designs.
                  </p>
                </div>
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-go-charcoal px-4 py-2.5 text-xs font-semibold text-white hover:bg-black transition">
                  <Upload className="w-4 h-4 text-go-limeBright" />
                  Upload Media
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleAssetUpload(e, "PHOTO")}
                  />
                </label>
              </div>
              {assets.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-go-border bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-go-charcoal">
                    No uploaded media yet.
                  </p>
                  <p className="text-xs text-go-muted mt-1">
                    Click &ldquo;Upload Media&rdquo; above to add your church photos or logos.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                  {assets.map((asset) => (
                    <div
                      key={asset.id}
                      className="rounded-xl border border-go-border bg-white overflow-hidden shadow-card"
                    >
                      <div className="aspect-square bg-go-bg overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset.dataUrl}
                          alt={asset.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2">
                        <p className="text-[11px] font-semibold text-go-charcoal truncate">
                          {asset.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* TUTORIALS & SHORTCUTS VIEW */}
          {activeNav === "learn" && (
            <section className="space-y-6 max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold text-go-charcoal">
                  Tutorials & Keyboard Shortcuts
                </h2>
                <p className="text-sm text-go-muted">
                  Quick tips to design posters, programmes, and collages faster in Go-Edit.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-go-border bg-white p-6 shadow-card space-y-3">
                  <h3 className="text-base font-bold text-go-charcoal">
                    Keyboard Shortcuts
                  </h3>
                  <ul className="space-y-2 text-xs text-go-ink">
                    <li className="flex justify-between"><span>Undo</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Ctrl / Cmd + Z</kbd></li>
                    <li className="flex justify-between"><span>Redo</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Ctrl / Cmd + Y</kbd></li>
                    <li className="flex justify-between"><span>Copy Element</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Ctrl / Cmd + C</kbd></li>
                    <li className="flex justify-between"><span>Paste Element</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Ctrl / Cmd + V</kbd></li>
                    <li className="flex justify-between"><span>Duplicate</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Ctrl / Cmd + D</kbd></li>
                    <li className="flex justify-between"><span>Delete Selected</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Delete / Backspace</kbd></li>
                    <li className="flex justify-between"><span>Multi-Select Layers</span><kbd className="rounded bg-go-bg px-2 py-0.5 font-mono">Shift + Click</kbd></li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-go-border bg-white p-6 shadow-card space-y-3">
                  <h3 className="text-base font-bold text-go-charcoal">
                    Quick Start Guide
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-go-ink leading-relaxed">
                    <li>Pick a template or use <strong>Programme Builder</strong> for instant church orders of service.</li>
                    <li>Use the <strong>Layers</strong> panel on the right to rename, lock, reorder, or group elements.</li>
                    <li>Select any photo to apply brightness, contrast, saturation, blur, or circle/rounded masks.</li>
                    <li>Export as high-res PNG (with optional transparent background), JPG, or print-ready PDF.</li>
                  </ol>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Modals */}
      <AuthModal
        open={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(u) => {
          setUser(u);
          setProfileName(u.name);
          setProfileChurch(u.churchName || "");
        }}
      />
      <StartFromScratchModal
        open={scratchModalOpen}
        onClose={() => setScratchModalOpen(false)}
      />
    </div>
  );
}
