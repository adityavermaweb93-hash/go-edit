"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FolderGit2,
  Plus,
  Trash2,
  Edit2,
  UploadCloud,
  Save,
  Loader2,
  X,
  MapPin,
  Calendar,
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  clientOrChurch: string | null;
  location: string;
  eventDate: string | null;
  description: string;
  highlights: string;
  coverImage: string;
  galleryImages: string;
  displayOrder: number;
  isPublished: boolean;
}

export default function ProjectsAdminClient({
  initialProjects,
}: {
  initialProjects: ProjectItem[];
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [highlightsList, setHighlightsList] = useState<string[]>([]);
  const [newHighlight, setNewHighlight] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const openModal = (proj?: ProjectItem) => {
    if (proj) {
      setEditingProject(proj);
      try {
        setHighlightsList(JSON.parse(proj.highlights));
      } catch (e) {
        setHighlightsList([]);
      }
    } else {
      setEditingProject({
        title: "",
        slug: "",
        category: "Concert",
        clientOrChurch: "",
        location: "Dimapur, Nagaland",
        eventDate: "2026",
        description: "",
        coverImage: "/media/events/golden-jubilee-concert-stage.jpg",
        displayOrder: projects.length + 1,
        isPublished: true,
      });
      setHighlightsList([]);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setEditingProject((prev) => (prev ? { ...prev, coverImage: data.url } : null));
    } catch (err: any) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const addHighlight = () => {
    if (!newHighlight.trim()) return;
    setHighlightsList([...highlightsList, newHighlight.trim()]);
    setNewHighlight("");
  };

  const removeHighlight = (idx: number) => {
    setHighlightsList(highlightsList.filter((_, i) => i !== idx));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject?.slug || !editingProject?.coverImage) {
      alert("Title, Slug, and Cover Image are required");
      return;
    }

    setSaving(true);
    const payload = {
      title: editingProject.title,
      slug: editingProject.slug,
      category: editingProject.category || "Concert",
      clientOrChurch: editingProject.clientOrChurch || null,
      location: editingProject.location || "Nagaland",
      eventDate: editingProject.eventDate || null,
      description: editingProject.description || "",
      highlights: highlightsList,
      coverImage: editingProject.coverImage,
      galleryImages: [],
      displayOrder: Number(editingProject.displayOrder) || 0,
      isPublished: Boolean(editingProject.isPublished),
    };

    try {
      const isNew = !editingProject.id;
      const url = isNew ? "/api/admin/projects" : `/api/admin/projects/${editingProject.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save project");

      if (isNew) {
        setProjects([...projects, data.project]);
      } else {
        setProjects(projects.map((p) => (p.id === data.project.id ? data.project : p)));
      }
      setEditingProject(null);
    } catch (err: any) {
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setProjects(projects.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Documented Projects ({projects.length})</h2>
          <p className="text-xs text-zinc-400">Town Baptist Jubilee, Medziphema Workshops, and live concerts</p>
        </div>
        <button
          onClick={() => openModal()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project / Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-4 rounded-2xl bg-zinc-900/40 border border-white/10 flex flex-col justify-between gap-4"
          >
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/5">
              <Image src={proj.coverImage} alt={proj.title} fill className="object-cover" />
              <span className="absolute top-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                {proj.category}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">{proj.title}</h3>
              <div className="flex items-center gap-3 text-[11px] text-zinc-400 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-zinc-400" />
                  <span>{proj.location}</span>
                </span>
                {proj.eventDate && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    <span>{proj.eventDate}</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{proj.description}</p>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between">
              <span className="text-[11px] font-mono text-zinc-500">/{proj.slug}</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openModal(proj)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(proj.id)}
                  className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">
              {editingProject.id ? "Edit Project" : "Add Project / Case Study"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        title: e.target.value,
                        slug:
                          editingProject.slug ||
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, ""),
                      })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, slug: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.category || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, category: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.location || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Event Date
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. January 2026"
                    value={editingProject.eventDate || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, eventDate: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Client / Church Organization
                </label>
                <input
                  type="text"
                  placeholder="e.g. Town Baptist Church Youth Department"
                  value={editingProject.clientOrChurch || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, clientOrChurch: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Cover Image URL *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={editingProject.coverImage || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, coverImage: e.target.value })
                    }
                    className="flex-1 p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 cursor-pointer flex items-center gap-1.5 transition-colors shrink-0">
                    <UploadCloud className="w-4 h-4" />
                    <span>{uploading ? "Uploading..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingProject.description || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              {/* Highlights */}
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Highlights
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="e.g. Direct multitrack recording direct from Yamaha TF 3"
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addHighlight();
                      }
                    }}
                    className="flex-1 p-2 rounded-xl bg-zinc-950 border border-white/10 text-white"
                  />
                  <button
                    type="button"
                    onClick={addHighlight}
                    className="px-3 py-2 rounded-xl bg-amber-500/20 text-amber-400 font-bold hover:bg-amber-500/30"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {highlightsList.map((h, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-950 text-zinc-300 border border-white/10 text-[11px]"
                    >
                      <span>{h}</span>
                      <button
                        type="button"
                        onClick={() => removeHighlight(idx)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
