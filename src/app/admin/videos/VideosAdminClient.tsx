"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Film,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Instagram,
  UploadCloud,
  Save,
  Loader2,
  X,
  Play,
} from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  platform: string;
  embedUrl: string;
  postUrl: string;
  thumbnailUrl: string;
  description: string;
  duration: string | null;
  displayOrder: number;
  isPublished: boolean;
}

export default function VideosAdminClient({
  initialVideos,
}: {
  initialVideos: VideoItem[];
}) {
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [editingVideo, setEditingVideo] = useState<Partial<VideoItem> | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const openModal = (vid?: VideoItem) => {
    if (vid) {
      setEditingVideo(vid);
    } else {
      setEditingVideo({
        title: "",
        platform: "INSTAGRAM_REEL",
        embedUrl: "",
        postUrl: "",
        thumbnailUrl: "/media/videos/golden-jubilee-reel-thumb.jpg",
        description: "",
        duration: "0:45",
        displayOrder: videos.length + 1,
        isPublished: true,
      });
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

      setEditingVideo((prev) => (prev ? { ...prev, thumbnailUrl: data.url } : null));
    } catch (err: any) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo?.title || !editingVideo?.postUrl || !editingVideo?.thumbnailUrl) {
      alert("Title, Post URL, and Thumbnail are required");
      return;
    }

    setSaving(true);
    const payload = {
      title: editingVideo.title,
      platform: editingVideo.platform || "INSTAGRAM_REEL",
      embedUrl:
        editingVideo.embedUrl ||
        (editingVideo.postUrl.endsWith("/")
          ? `${editingVideo.postUrl}embed/`
          : `${editingVideo.postUrl}/embed/`),
      postUrl: editingVideo.postUrl,
      thumbnailUrl: editingVideo.thumbnailUrl,
      description: editingVideo.description || "",
      duration: editingVideo.duration || null,
      displayOrder: Number(editingVideo.displayOrder) || 0,
      isPublished: Boolean(editingVideo.isPublished),
    };

    try {
      const isNew = !editingVideo.id;
      const url = isNew ? "/api/admin/videos" : `/api/admin/videos/${editingVideo.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save video");

      if (isNew) {
        setVideos([...videos, data.video]);
      } else {
        setVideos(videos.map((v) => (v.id === data.video.id ? data.video : v)));
      }
      setEditingVideo(null);
    } catch (err: any) {
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this video?")) return;
    try {
      const res = await fetch(`/api/admin/videos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setVideos(videos.filter((v) => v.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Reels & Videos ({videos.length})</h2>
          <p className="text-xs text-zinc-400">Manage Instagram Reels and soundboard recording previews</p>
        </div>
        <button
          onClick={() => openModal()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Reel / Video</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((vid) => (
          <div
            key={vid.id}
            className="p-4 rounded-2xl bg-zinc-900/40 border border-white/10 flex flex-col justify-between gap-4"
          >
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/5">
              <Image src={vid.thumbnailUrl} alt={vid.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Play className="w-8 h-8 text-white/80" />
              </div>
              <span className="absolute top-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-pink-500/20 text-pink-400 border border-pink-500/30">
                {vid.platform}
              </span>
              {vid.duration && (
                <span className="absolute bottom-2 right-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/70 text-zinc-300">
                  {vid.duration}
                </span>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-white line-clamp-1">{vid.title}</h3>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{vid.description}</p>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between">
              <a
                href={vid.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-pink-400 hover:text-pink-300"
              >
                <Instagram className="w-3 h-3" />
                <span>Original Link</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openModal(vid)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(vid.id)}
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
      {editingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingVideo(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">
              {editingVideo.id ? "Edit Video / Reel" : "Add New Instagram Reel"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Video Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingVideo.title || ""}
                  onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Instagram Post / Reel URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://www.instagram.com/reel/DT-Yqvvkx1x/"
                  value={editingVideo.postUrl || ""}
                  onChange={(e) =>
                    setEditingVideo({
                      ...editingVideo,
                      postUrl: e.target.value,
                      embedUrl: e.target.value.endsWith("/")
                        ? `${e.target.value}embed/`
                        : `${e.target.value}/embed/`,
                    })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                  Thumbnail Preview Image *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={editingVideo.thumbnailUrl || ""}
                    onChange={(e) =>
                      setEditingVideo({ ...editingVideo, thumbnailUrl: e.target.value })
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
                  Description / Performance Details
                </label>
                <textarea
                  rows={3}
                  value={editingVideo.description || ""}
                  onChange={(e) =>
                    setEditingVideo({ ...editingVideo, description: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1 uppercase tracking-wider">
                    Duration (e.g. 0:45)
                  </label>
                  <input
                    type="text"
                    value={editingVideo.duration || ""}
                    onChange={(e) =>
                      setEditingVideo({ ...editingVideo, duration: e.target.value })
                    }
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white font-mono"
                  />
                </div>

                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="isPublished"
                    checked={editingVideo.isPublished ?? true}
                    onChange={(e) =>
                      setEditingVideo({ ...editingVideo, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-amber-400 focus:ring-amber-400"
                  />
                  <label htmlFor="isPublished" className="text-zinc-300 font-semibold">
                    Published on Website
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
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
                  <span>Save Video</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
