"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LayoutTemplate,
  FolderTree,
  Shapes,
  Image as ImageIcon,
  FileText,
  Users,
  Settings,
  ExternalLink,
  Plus,
  LogOut,
  Trash2,
  Eye,
  Paintbrush,
  Check,
  Loader2,
  Menu,
  X,
  Upload,
  Star,
  Globe,
  Lock,
  Building2,
} from "lucide-react";
import { GoEditLogo } from "../GoEditLogo";
import { TemplatePreview } from "../TemplatePreview";
import { FacilitiesAdminTab } from "./FacilitiesAdminTab";
import {
  DIMENSION_PRESETS,
  GoEditSiteSettingsData,
  GoEditUserProfile,
} from "@/lib/goedit/types";

type AdminSection =
  | "dashboard"
  | "templates"
  | "categories"
  | "elements"
  | "media"
  | "facilities"
  | "designs"
  | "users"
  | "settings";

interface AdminTemplateRow {
  id: string;
  slug: string;
  name: string;
  group: string;
  category: string;
  width: number;
  height: number;
  orientation: string;
  dimensionLabel: string;
  accentColor: string;
  bgColor: string;
  tags: string;
  canvasJson: string;
  popular: boolean;
  featured: boolean;
  status: "PUBLISHED" | "DRAFT";
  updatedAt: string;
}

interface AdminCategoryRow {
  id: string;
  name: string;
  group: string;
  sortOrder: number;
}

interface AdminElementRow {
  id: string;
  name: string;
  itemType: "VECTOR" | "VERSE" | "BACKGROUND";
  group: string;
  payloadJson: string;
  isActive: boolean;
}

interface AdminMediaRow {
  id: string;
  name: string;
  category: string;
  mimeType: string;
  dataUrl: string;
  createdAt: string;
}

interface AdminDesignRow {
  id: string;
  title: string;
  category: string;
  width: number;
  height: number;
  dimensionLabel: string;
  canvasJson: string;
  thumbnail?: string | null;
  status: string;
  lastEditedAt: string;
  user?: { name: string; email: string; churchName?: string | null };
}

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  churchName?: string | null;
  createdAt: string;
  _count?: { designs: number; assets: number };
}

export function WpAdminApp() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [hasAdmin, setHasAdmin] = useState(true);
  const [currentUser, setCurrentUser] = useState<GoEditUserProfile | null>(
    null
  );

  // Auth / Setup form state
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authChurch, setAuthChurch] = useState("Go-edit Studio");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // WP-Admin navigation & data
  const [section, setSection] = useState<AdminSection>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [stats, setStats] = useState<Record<string, number>>({});
  const [recentDesigns, setRecentDesigns] = useState<AdminDesignRow[]>([]);
  const [recentUsers, setRecentUsers] = useState<AdminUserRow[]>([]);
  const [templates, setTemplates] = useState<AdminTemplateRow[]>([]);
  const [categories, setCategories] = useState<AdminCategoryRow[]>([]);
  const [elements, setElements] = useState<AdminElementRow[]>([]);
  const [media, setMedia] = useState<AdminMediaRow[]>([]);
  const [allDesigns, setAllDesigns] = useState<AdminDesignRow[]>([]);
  const [allUsers, setAllUsers] = useState<AdminUserRow[]>([]);
  const [settings, setSettings] = useState<GoEditSiteSettingsData | null>(null);

  // Template filter & quick-create
  const [tplStatusFilter, setTplStatusFilter] = useState<
    "ALL" | "PUBLISHED" | "DRAFT"
  >("ALL");
  const [tplSearch, setTplSearch] = useState("");
  const [newTplOpen, setNewTplOpen] = useState(false);
  const [newTplName, setNewTplName] = useState("");
  const [newTplGroup, setNewTplGroup] = useState("Church Programmes");
  const [newTplCategory, setNewTplCategory] = useState(
    "Sunday Worship Service"
  );
  const [newTplPreset, setNewTplPreset] = useState("a4-portrait");
  const [newTplBg, setNewTplBg] = useState("#FAF6EE");

  // Category create form
  const [newCatName, setNewCatName] = useState("");
  const [newCatGroup, setNewCatGroup] = useState("Church Programmes");

  // Element / Verse / Background create form
  const [newElemType, setNewElemType] = useState<"VERSE" | "BACKGROUND">(
    "VERSE"
  );
  const [newVerseRef, setNewVerseRef] = useState("");
  const [newVerseText, setNewVerseText] = useState("");
  const [newBgName, setNewBgName] = useState("");
  const [newBgColor, setNewBgColor] = useState("#FAF6EE");

  // New user form
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPass, setNewUserPass] = useState("");
  const [newUserRole, setNewUserRole] = useState<"ADMIN" | "EDITOR" | "USER">(
    "EDITOR"
  );

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  useEffect(() => {
    checkSessionAndSetup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function checkSessionAndSetup() {
    setCheckingAuth(true);
    try {
      const [setupRes, meRes] = await Promise.all([
        fetch("/api/goedit/admin/setup"),
        fetch("/api/goedit/auth/me"),
      ]);
      const setupData = await setupRes.json();
      const meData = await meRes.json();
      setHasAdmin(Boolean(setupData.hasAdmin));
      if (
        meData.user &&
        (meData.user.role === "ADMIN" || meData.user.role === "EDITOR")
      ) {
        setCurrentUser(meData.user);
        await loadAllAdminData();
      } else {
        setCurrentUser(null);
      }
    } catch {
      // ignore
    } finally {
      setCheckingAuth(false);
    }
  }

  async function loadAllAdminData() {
    const [ovRes, tplRes, catRes, elRes, medRes, desRes, usrRes, setRes] =
      await Promise.all([
        fetch("/api/goedit/admin/overview"),
        fetch("/api/goedit/admin/templates"),
        fetch("/api/goedit/admin/categories"),
        fetch("/api/goedit/admin/elements"),
        fetch("/api/goedit/admin/media"),
        fetch("/api/goedit/admin/designs"),
        fetch("/api/goedit/admin/users"),
        fetch("/api/goedit/admin/settings"),
      ]);

    if (ovRes.ok) {
      const d = await ovRes.json();
      setStats(d.stats || {});
      setRecentDesigns(d.recentDesigns || []);
      setRecentUsers(d.recentUsers || []);
    }
    if (tplRes.ok) setTemplates((await tplRes.json()).templates || []);
    if (catRes.ok) setCategories((await catRes.json()).categories || []);
    if (elRes.ok) setElements((await elRes.json()).elements || []);
    if (medRes.ok) setMedia((await medRes.json()).media || []);
    if (desRes.ok) setAllDesigns((await desRes.json()).designs || []);
    if (usrRes.ok) setAllUsers((await usrRes.json()).users || []);
    if (setRes.ok) setSettings((await setRes.json()).settings || null);
  }

  async function handleSetupOrLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      if (!hasAdmin) {
        const res = await fetch("/api/goedit/admin/setup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: authName,
            email: authEmail,
            password: authPassword,
            churchName: authChurch,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Setup failed");
        setHasAdmin(true);
        setCurrentUser(data.user);
        await loadAllAdminData();
      } else {
        const res = await fetch("/api/goedit/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authEmail, password: authPassword }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Login failed");
        if (data.user.role !== "ADMIN" && data.user.role !== "EDITOR") {
          throw new Error(
            "This account does not have Admin or Editor permissions."
          );
        }
        setCurrentUser(data.user);
        await loadAllAdminData();
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleCreateTemplate(e: React.FormEvent) {
    e.preventDefault();
    const preset =
      DIMENSION_PRESETS.find((p) => p.id === newTplPreset) ||
      DIMENSION_PRESETS[0];
    const res = await fetch("/api/goedit/admin/templates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newTplName.trim(),
        group: newTplGroup,
        category: newTplCategory,
        width: preset.width,
        height: preset.height,
        orientation: preset.orientation,
        dimensionLabel: preset.label,
        bgColor: newTplBg,
        status: "PUBLISHED",
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setTemplates((prev) => [data.template, ...prev]);
      setNewTplName("");
      setNewTplOpen(false);
      notify("Template created! Click 'Edit Visually' to design it.");
    }
  }

  async function toggleTemplateField(
    tpl: AdminTemplateRow,
    field: "status" | "popular" | "featured"
  ) {
    const patch =
      field === "status"
        ? { status: tpl.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED" }
        : { [field]: !tpl[field] };
    const res = await fetch(`/api/goedit/admin/templates/${tpl.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setTemplates((prev) =>
        prev.map((t) => (t.id === tpl.id ? data.template : t))
      );
      notify("Template updated.");
    }
  }

  async function deleteTemplate(id: string) {
    if (!window.confirm("Delete this template permanently?")) return;
    const res = await fetch(`/api/goedit/admin/templates/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      notify("Template deleted.");
    }
  }

  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/goedit/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName.trim(), group: newCatGroup }),
    });
    if (res.ok) {
      const data = await res.json();
      setCategories((prev) => [...prev, data.category]);
      setNewCatName("");
      notify("Category added.");
    }
  }

  async function handleDeleteCategory(id: string) {
    await fetch(`/api/goedit/admin/categories?id=${id}`, { method: "DELETE" });
    setCategories((prev) => prev.filter((c) => c.id !== id));
    notify("Category removed.");
  }

  async function handleCreateElement(e: React.FormEvent) {
    e.preventDefault();
    if (newElemType === "VERSE") {
      if (!newVerseRef.trim() || !newVerseText.trim()) return;
      const payload = {
        id: `verse-${Date.now()}`,
        reference: newVerseRef.trim(),
        text: `“${newVerseText.trim()}”\n— ${newVerseRef.trim()}`,
      };
      const res = await fetch("/api/goedit/admin/elements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newVerseRef.trim(),
          itemType: "VERSE",
          group: "Scripture",
          payloadJson: JSON.stringify(payload),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setElements((prev) => [data.element, ...prev]);
        setNewVerseRef("");
        setNewVerseText("");
        notify("Bible verse preset added.");
      }
    } else {
      if (!newBgName.trim()) return;
      const payload = {
        id: `bg-${Date.now()}`,
        name: newBgName.trim(),
        group: "Solid",
        color: newBgColor,
      };
      const res = await fetch("/api/goedit/admin/elements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newBgName.trim(),
          itemType: "BACKGROUND",
          group: "Solid",
          payloadJson: JSON.stringify(payload),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setElements((prev) => [data.element, ...prev]);
        setNewBgName("");
        notify("Background preset added.");
      }
    }
  }

  async function handleDeleteElement(id: string) {
    await fetch(`/api/goedit/admin/elements?id=${id}`, { method: "DELETE" });
    setElements((prev) => prev.filter((el) => el.id !== id));
    notify("Element deleted.");
  }

  async function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      const res = await fetch("/api/goedit/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: file.name,
          category: "Uploaded Media",
          mimeType: file.type || "image/png",
          dataUrl,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMedia((prev) => [data.asset, ...prev]);
        notify("Media uploaded to library.");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function handleDeleteMedia(id: string) {
    await fetch(`/api/goedit/admin/media?id=${id}`, { method: "DELETE" });
    setMedia((prev) => prev.filter((m) => m.id !== id));
    notify("Media deleted.");
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/goedit/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newUserName,
        email: newUserEmail,
        password: newUserPass,
        role: newUserRole,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setAllUsers((prev) => [data.user, ...prev]);
      setNewUserName("");
      setNewUserEmail("");
      setNewUserPass("");
      notify("User created.");
    } else {
      notify(data.error || "Failed to create user");
    }
  }

  async function handleRoleChange(userId: string, role: string) {
    const res = await fetch("/api/goedit/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: userId, role }),
    });
    if (res.ok) {
      const data = await res.json();
      setAllUsers((prev) => prev.map((u) => (u.id === userId ? data.user : u)));
      notify("User role updated.");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/goedit/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings);
      notify("Site settings saved & published!");
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1D2327] text-white">
        <Loader2 className="w-6 h-6 animate-spin text-go-limeBright" />
      </div>
    );
  }

  // WP-Admin Login / First-time Setup Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0F0F1] p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-go-border">
          <div className="flex flex-col items-center text-center mb-6">
            <GoEditLogo size="lg" showTagline />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-go-charcoal px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-go-limeBright">
              <Lock className="w-3 h-3" />
              {hasAdmin ? "WP-Admin Backend Login" : "First-Time Backend Setup"}
            </div>
            <p className="mt-2 text-xs text-go-muted">
              {hasAdmin
                ? "Sign in with your Administrator or Editor account."
                : "Create your primary Administrator account to manage templates, media, users, and site settings."}
            </p>
          </div>

          {authError && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleSetupOrLogin} className="space-y-3.5">
            {!hasAdmin && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-go-ink mb-1">
                    Admin Name
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Admin Name"
                    className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-go-ink mb-1">
                    Organization / Church Name
                  </label>
                  <input
                    type="text"
                    value={authChurch}
                    onChange={(e) => setAuthChurch(e.target.value)}
                    className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-go-ink mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="admin@go-edit.church"
                className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-go-ink mb-1">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-go-border bg-go-bg px-3 py-2.5 text-sm focus:border-go-lime focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-go-charcoal py-3 text-sm font-semibold text-white hover:bg-black transition"
            >
              {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {hasAdmin ? "Log In to Backend" : "Install & Launch Backend"}
            </button>
          </form>

          <button
            onClick={() => router.push("/")}
            className="mt-5 w-full text-center text-xs font-medium text-go-muted hover:text-go-charcoal"
          >
            ← Back to Go-edit Studio
          </button>
        </div>
      </div>
    );
  }

  const menuItems: {
    id: AdminSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "templates", label: "Templates", icon: LayoutTemplate },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "elements", label: "Elements & Verses", icon: Shapes },
    { id: "media", label: "Media Library", icon: ImageIcon },
    { id: "facilities", label: "Facilities", icon: Building2 },
    { id: "designs", label: "User Designs", icon: FileText },
    { id: "users", label: "Users & Roles", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const filteredTemplates = templates.filter((t) => {
    if (tplStatusFilter !== "ALL" && t.status !== tplStatusFilter) return false;
    if (
      tplSearch.trim() &&
      !`${t.name} ${t.category} ${t.group}`
        .toLowerCase()
        .includes(tplSearch.trim().toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F0F1] text-[#1D2327]">
      {/* WORDPRESS-STYLE TOP ADMIN BAR */}
      <header className="h-11 bg-[#1D2327] text-white px-3 sm:px-5 flex items-center justify-between text-xs sticky top-0 z-40 border-b border-white/10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="md:hidden p-1 text-slate-300 hover:text-white"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-bold tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-go-limeBright" />
            Go-edit WP-Admin
          </span>
          <button
            onClick={() => router.push("/")}
            className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-go-limeBright transition"
          >
            <Globe className="w-3.5 h-3.5" />
            Visit Site
          </button>
          <button
            onClick={() => {
              setSection("templates");
              setNewTplOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 hover:bg-go-lime hover:text-black transition font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            New Template
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-slate-300">
            Howdy, <strong className="text-white">{currentUser.name}</strong> (
            {currentUser.role})
          </span>
          <button
            onClick={async () => {
              await fetch("/api/goedit/auth/logout", { method: "POST" });
              setCurrentUser(null);
            }}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-rose-400"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Log Out</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-[#1D2327] px-4 py-3 text-xs font-semibold text-white shadow-xl border border-go-lime/40">
          <Check className="w-4 h-4 text-go-limeBright" />
          {toast}
        </div>
      )}

      <div className="flex-1 flex min-h-0">
        {/* WP-ADMIN DARK SIDEBAR */}
        <aside
          className={`${
            mobileNavOpen ? "fixed inset-y-11 left-0 z-30 flex" : "hidden md:flex"
          } w-56 shrink-0 bg-[#1D2327] text-slate-300 flex-col py-3`}
        >
          <nav className="space-y-0.5 px-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSection(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                    active
                      ? "bg-go-lime text-go-charcoal font-bold"
                      : "hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* MAIN ADMIN CONTENT */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6 max-w-7xl">
          {/* 1. DASHBOARD */}
          {section === "dashboard" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">Dashboard</h1>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Published Templates",
                    value: stats.publishedTemplates ?? templates.length,
                    sub: `${stats.draftTemplates ?? 0} drafts`,
                  },
                  {
                    label: "User Designs",
                    value: stats.totalDesigns ?? allDesigns.length,
                    sub: "Active projects",
                  },
                  {
                    label: "Registered Users",
                    value: stats.totalUsers ?? allUsers.length,
                    sub: "Admins, Editors & Users",
                  },
                  {
                    label: "Media & Elements",
                    value:
                      (stats.totalMedia ?? 0) + (stats.totalElements ?? 0),
                    sub: `${stats.totalCategories ?? 0} categories`,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl bg-white p-5 border border-go-border shadow-sm"
                  >
                    <p className="text-xs font-semibold text-go-muted">
                      {card.label}
                    </p>
                    <p className="mt-1 text-3xl font-bold text-go-charcoal">
                      {card.value}
                    </p>
                    <p className="mt-1 text-[11px] text-go-lime font-semibold">
                      {card.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent User Designs */}
                <div className="rounded-xl bg-white p-5 border border-go-border shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold">Recent Activity</h2>
                    <button
                      onClick={() => setSection("designs")}
                      className="text-xs font-semibold text-go-lime hover:underline"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="divide-y divide-go-border">
                    {recentDesigns.length === 0 ? (
                      <p className="text-xs text-go-muted py-4">
                        No user designs saved yet.
                      </p>
                    ) : (
                      recentDesigns.map((d) => (
                        <div
                          key={d.id}
                          className="py-2.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-go-charcoal">
                              {d.title}
                            </p>
                            <p className="text-[11px] text-go-muted">
                              by {d.user?.name || "User"} • {d.dimensionLabel}
                            </p>
                          </div>
                          <span className="rounded bg-go-surfaceAlt px-2 py-0.5 text-[10px] font-bold">
                            {d.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Recent Users */}
                <div className="rounded-xl bg-white p-5 border border-go-border shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold">Recent Users</h2>
                    <button
                      onClick={() => setSection("users")}
                      className="text-xs font-semibold text-go-lime hover:underline"
                    >
                      Manage users →
                    </button>
                  </div>
                  <div className="divide-y divide-go-border">
                    {recentUsers.map((u) => (
                      <div
                        key={u.id}
                        className="py-2.5 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold">{u.name}</p>
                          <p className="text-[11px] text-go-muted">{u.email}</p>
                        </div>
                        <span className="rounded-full bg-go-limeSoft px-2.5 py-0.5 text-[10px] font-bold text-go-charcoal">
                          {u.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. TEMPLATES (POSTS-STYLE TABLE) */}
          {section === "templates" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold">Templates</h1>
                <button
                  onClick={() => setNewTplOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-go-charcoal px-4 py-2 text-xs font-semibold text-white hover:bg-black"
                >
                  <Plus className="w-4 h-4 text-go-limeBright" />
                  Add New Template
                </button>
              </div>

              {newTplOpen && (
                <form
                  onSubmit={handleCreateTemplate}
                  className="rounded-xl bg-white p-5 border border-go-lime shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold">Create New Template</h2>
                    <button
                      type="button"
                      onClick={() => setNewTplOpen(false)}
                      className="text-go-muted"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newTplName}
                      onChange={(e) => setNewTplName(e.target.value)}
                      placeholder="Template Name (e.g. Easter Dawn Service)"
                      className="rounded-lg border border-go-border px-3 py-2 text-xs"
                    />
                    <select
                      value={newTplGroup}
                      onChange={(e) => setNewTplGroup(e.target.value)}
                      className="rounded-lg border border-go-border px-3 py-2 text-xs"
                    >
                      <option>Church Programmes</option>
                      <option>Conferences</option>
                      <option>Church Events</option>
                      <option>Other Designs</option>
                    </select>
                    <input
                      type="text"
                      value={newTplCategory}
                      onChange={(e) => setNewTplCategory(e.target.value)}
                      placeholder="Subcategory"
                      className="rounded-lg border border-go-border px-3 py-2 text-xs"
                    />
                    <select
                      value={newTplPreset}
                      onChange={(e) => setNewTplPreset(e.target.value)}
                      className="rounded-lg border border-go-border px-3 py-2 text-xs"
                    >
                      {DIMENSION_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-go-muted">Bg:</span>
                      <input
                        type="color"
                        value={newTplBg}
                        onChange={(e) => setNewTplBg(e.target.value)}
                        className="h-8 w-16 rounded border border-go-border cursor-pointer"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-lg bg-go-lime px-4 py-2 text-xs font-bold text-go-charcoal hover:bg-go-limeBright"
                    >
                      Save &amp; Publish Template
                    </button>
                  </div>
                </form>
              )}

              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2 text-xs">
                  {(["ALL", "PUBLISHED", "DRAFT"] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setTplStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg font-semibold ${
                        tplStatusFilter === st
                          ? "bg-go-charcoal text-white"
                          : "bg-white border border-go-border text-go-muted"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={tplSearch}
                  onChange={(e) => setTplSearch(e.target.value)}
                  placeholder="Search templates..."
                  className="rounded-lg border border-go-border bg-white px-3 py-1.5 text-xs w-60"
                />
              </div>

              <div className="rounded-xl bg-white border border-go-border overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-go-surfaceAlt border-b border-go-border text-go-muted uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Preview</th>
                      <th className="p-3">Title</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Dimensions</th>
                      <th className="p-3">Flags</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-go-border">
                    {filteredTemplates.map((tpl) => (
                      <tr key={tpl.id} className="hover:bg-go-bg/50">
                        <td className="p-3 w-16">
                          <div className="w-12 h-14 rounded overflow-hidden border border-go-border">
                            <TemplatePreview
                              width={tpl.width}
                              height={tpl.height}
                              canvasJson={tpl.canvasJson}
                              bgColor={tpl.bgColor}
                              className="w-full h-full"
                            />
                          </div>
                        </td>
                        <td className="p-3 font-bold text-go-charcoal">
                          {tpl.name}
                          <div className="text-[10px] font-normal text-go-muted">
                            {tpl.slug}
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="font-medium">{tpl.category}</span>
                          <div className="text-[10px] text-go-muted">
                            {tpl.group}
                          </div>
                        </td>
                        <td className="p-3 text-go-muted">
                          {tpl.dimensionLabel}
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => toggleTemplateField(tpl, "popular")}
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold ${
                              tpl.popular
                                ? "bg-amber-100 text-amber-800"
                                : "bg-go-surfaceAlt text-go-muted"
                            }`}
                          >
                            <Star className="w-3 h-3" />
                            Popular
                          </button>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => toggleTemplateField(tpl, "status")}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              tpl.status === "PUBLISHED"
                                ? "bg-lime-100 text-lime-800"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {tpl.status}
                          </button>
                        </td>
                        <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            onClick={() =>
                              router.push(`/editor?adminTemplate=${tpl.id}`)
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-go-charcoal px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-black"
                            title="Open in Canvas Editor"
                          >
                            <Paintbrush className="w-3 h-3 text-go-limeBright" />
                            Edit Visually
                          </button>
                          <button
                            onClick={() => deleteTemplate(tpl.id)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. CATEGORIES (WP SPLIT SCREEN) */}
          {section === "categories" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold">Categories</h1>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <form
                  onSubmit={handleCreateCategory}
                  className="rounded-xl bg-white p-5 border border-go-border space-y-4 h-fit shadow-sm"
                >
                  <h2 className="text-sm font-bold">Add New Category</h2>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Category Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="e.g. Choir Rehearsal"
                      className="w-full rounded-lg border border-go-border px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Parent Group
                    </label>
                    <select
                      value={newCatGroup}
                      onChange={(e) => setNewCatGroup(e.target.value)}
                      className="w-full rounded-lg border border-go-border px-3 py-2 text-xs"
                    >
                      <option>Church Programmes</option>
                      <option>Conferences</option>
                      <option>Church Events</option>
                      <option>Other Designs</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-go-charcoal py-2.5 text-xs font-semibold text-white"
                  >
                    Add New Category
                  </button>
                </form>

                <div className="lg:col-span-2 rounded-xl bg-white border border-go-border overflow-hidden shadow-sm">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-go-surfaceAlt border-b border-go-border text-go-muted uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Group</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-go-border">
                      {categories.map((cat) => (
                        <tr key={cat.id}>
                          <td className="p-3 font-semibold">{cat.name}</td>
                          <td className="p-3 text-go-muted">{cat.group}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteCategory(cat.id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 4. ELEMENTS & BIBLE VERSES */}
          {section === "elements" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">
                Elements, Bible Verses &amp; Backgrounds
              </h1>

              <form
                onSubmit={handleCreateElement}
                className="rounded-xl bg-white p-5 border border-go-border shadow-sm space-y-3"
              >
                <div className="flex items-center gap-3">
                  <h2 className="text-sm font-bold">Add Preset to Editor:</h2>
                  <button
                    type="button"
                    onClick={() => setNewElemType("VERSE")}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                      newElemType === "VERSE"
                        ? "bg-go-charcoal text-white"
                        : "bg-go-surfaceAlt"
                    }`}
                  >
                    Bible Verse
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewElemType("BACKGROUND")}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                      newElemType === "BACKGROUND"
                        ? "bg-go-charcoal text-white"
                        : "bg-go-surfaceAlt"
                    }`}
                  >
                    Background Colour
                  </button>
                </div>

                {newElemType === "VERSE" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newVerseRef}
                      onChange={(e) => setNewVerseRef(e.target.value)}
                      placeholder="Reference (e.g. John 3:16)"
                      className="rounded-lg border border-go-border px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={newVerseText}
                      onChange={(e) => setNewVerseText(e.target.value)}
                      placeholder="Scripture text..."
                      className="sm:col-span-2 rounded-lg border border-go-border px-3 py-2 text-xs"
                    />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      required
                      value={newBgName}
                      onChange={(e) => setNewBgName(e.target.value)}
                      placeholder="Background Name (e.g. Olive Sage)"
                      className="rounded-lg border border-go-border px-3 py-2 text-xs flex-1 min-w-[200px]"
                    />
                    <input
                      type="color"
                      value={newBgColor}
                      onChange={(e) => setNewBgColor(e.target.value)}
                      className="h-9 w-16 rounded border border-go-border cursor-pointer"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="rounded-lg bg-go-charcoal px-4 py-2 text-xs font-semibold text-white"
                >
                  Save Preset
                </button>
              </form>

              <div className="rounded-xl bg-white border border-go-border overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-go-surfaceAlt border-b border-go-border text-go-muted uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Group</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-go-border">
                    {elements.map((el) => (
                      <tr key={el.id}>
                        <td className="p-3 font-semibold">{el.name}</td>
                        <td className="p-3">{el.itemType}</td>
                        <td className="p-3 text-go-muted">{el.group}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDeleteElement(el.id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. MEDIA LIBRARY */}
          {section === "media" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Media Library</h1>
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-go-charcoal px-4 py-2 text-xs font-semibold text-white">
                  <Upload className="w-4 h-4 text-go-limeBright" />
                  Upload Media
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleMediaUpload}
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                {media.map((m) => (
                  <div
                    key={m.id}
                    className="group relative rounded-xl border border-go-border bg-white p-2 shadow-sm"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-go-surfaceAlt">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.dataUrl}
                        alt={m.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-semibold truncate">
                      {m.name}
                    </p>
                    <button
                      onClick={() => handleDeleteMedia(m.id)}
                      className="absolute top-3 right-3 rounded-lg bg-white/90 p-1.5 text-red-600 opacity-0 group-hover:opacity-100 transition shadow"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. ALL USER DESIGNS */}
          {section === "designs" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold">All User Designs</h1>
              <div className="rounded-xl bg-white border border-go-border overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-go-surfaceAlt border-b border-go-border text-go-muted uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Title</th>
                      <th className="p-3">Author</th>
                      <th className="p-3">Dimensions</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-go-border">
                    {allDesigns.map((d) => (
                      <tr key={d.id}>
                        <td className="p-3 font-semibold">{d.title}</td>
                        <td className="p-3 text-go-muted">
                          {d.user?.name} ({d.user?.email})
                        </td>
                        <td className="p-3">{d.dimensionLabel}</td>
                        <td className="p-3">{d.status}</td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => router.push(`/editor/${d.id}`)}
                            className="inline-flex items-center gap-1 text-go-charcoal font-semibold hover:underline"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Open
                          </button>
                          <button
                            onClick={async () => {
                              await fetch(
                                `/api/goedit/admin/designs?id=${d.id}`,
                                { method: "DELETE" }
                              );
                              setAllDesigns((prev) =>
                                prev.filter((x) => x.id !== d.id)
                              );
                              notify("Design removed.");
                            }}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. USERS & ROLES */}
          {section === "users" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">Users &amp; Roles</h1>
              <form
                onSubmit={handleCreateUser}
                className="rounded-xl bg-white p-5 border border-go-border shadow-sm grid grid-cols-1 sm:grid-cols-5 gap-3"
              >
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Full Name"
                  className="rounded-lg border border-go-border px-3 py-2 text-xs"
                />
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="Email"
                  className="rounded-lg border border-go-border px-3 py-2 text-xs"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newUserPass}
                  onChange={(e) => setNewUserPass(e.target.value)}
                  placeholder="Password"
                  className="rounded-lg border border-go-border px-3 py-2 text-xs"
                />
                <select
                  value={newUserRole}
                  onChange={(e) =>
                    setNewUserRole(
                      e.target.value as "ADMIN" | "EDITOR" | "USER"
                    )
                  }
                  className="rounded-lg border border-go-border px-3 py-2 text-xs"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="EDITOR">EDITOR</option>
                  <option value="USER">USER</option>
                </select>
                <button
                  type="submit"
                  className="rounded-lg bg-go-charcoal text-xs font-semibold text-white py-2"
                >
                  Add New User
                </button>
              </form>

              <div className="rounded-xl bg-white border border-go-border overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-go-surfaceAlt border-b border-go-border text-go-muted uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Designs</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-go-border">
                    {allUsers.map((u) => (
                      <tr key={u.id}>
                        <td className="p-3 font-semibold">{u.name}</td>
                        <td className="p-3 text-go-muted">{u.email}</td>
                        <td className="p-3">
                          <select
                            value={u.role}
                            onChange={(e) =>
                              handleRoleChange(u.id, e.target.value)
                            }
                            className="rounded border border-go-border bg-go-bg px-2 py-1 text-xs font-semibold"
                          >
                            <option value="ADMIN">ADMIN</option>
                            <option value="EDITOR">EDITOR</option>
                            <option value="USER">USER</option>
                          </select>
                        </td>
                        <td className="p-3">{u._count?.designs ?? 0}</td>
                        <td className="p-3 text-right">
                          {u.id !== currentUser.id && (
                            <button
                              onClick={async () => {
                                await fetch(
                                  `/api/goedit/admin/users?id=${u.id}`,
                                  { method: "DELETE" }
                                );
                                setAllUsers((prev) =>
                                  prev.filter((x) => x.id !== u.id)
                                );
                                notify("User deleted.");
                              }}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6b. FACILITIES */}
          {section === "facilities" && (
            <FacilitiesAdminTab onNotify={notify} />
          )}

          {/* 8. SETTINGS (WP CUSTOMIZER) */}
          {section === "settings" && settings && (
            <div className="max-w-2xl space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                  General &amp; Appearance Settings
                </h1>
                <button
                  onClick={() => router.push("/")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-go-lime hover:underline"
                >
                  Preview Live Site
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="rounded-xl bg-white p-6 border border-go-border shadow-sm space-y-4 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">App Name</label>
                    <input
                      type="text"
                      value={settings.appName}
                      onChange={(e) =>
                        setSettings({ ...settings, appName: e.target.value })
                      }
                      className="w-full rounded-lg border border-go-border px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Tagline</label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={(e) =>
                        setSettings({ ...settings, tagline: e.target.value })
                      }
                      className="w-full rounded-lg border border-go-border px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Hero Badge Text
                  </label>
                  <input
                    type="text"
                    value={settings.heroBadge}
                    onChange={(e) =>
                      setSettings({ ...settings, heroBadge: e.target.value })
                    }
                    className="w-full rounded-lg border border-go-border px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={settings.heroTitle}
                    onChange={(e) =>
                      setSettings({ ...settings, heroTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-go-border px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Hero Subtitle
                  </label>
                  <textarea
                    rows={3}
                    value={settings.heroSubtitle}
                    onChange={(e) =>
                      setSettings({ ...settings, heroSubtitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-go-border px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">
                    Announcement Banner (optional)
                  </label>
                  <input
                    type="text"
                    value={settings.announcementBar || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        announcementBar: e.target.value || null,
                      })
                    }
                    placeholder="e.g. New Christmas & Advent Templates Added!"
                    className="w-full rounded-lg border border-go-border px-3 py-2"
                  />
                </div>

                <div className="flex flex-wrap gap-6 pt-2">
                  <label className="flex items-center gap-2 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.allowGuestMode}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          allowGuestMode: e.target.checked,
                        })
                      }
                      className="accent-go-lime"
                    />
                    Allow Guest Mode
                  </label>
                  <label className="flex items-center gap-2 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.allowSignup}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          allowSignup: e.target.checked,
                        })
                      }
                      className="accent-go-lime"
                    />
                    Allow Public Signups
                  </label>
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-go-charcoal px-6 py-2.5 text-xs font-semibold text-white hover:bg-black"
                >
                  Save &amp; Publish Settings
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
