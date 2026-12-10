"use client";

import React, { useState } from "react";
import {
  ActiveSelection,
  Canvas,
  FabricObject,
  Group,
} from "fabric";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FolderKanban,
  Layers,
  Lock,
  Pencil,
  Trash2,
  Ungroup,
  Unlock,
} from "lucide-react";

interface LayerPanelProps {
  canvas: Canvas | null;
  revision: number;
  onSync: () => void;
}

export function LayerPanel({ canvas, revision, onSync }: LayerPanelProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draftName, setDraftName] = useState("");

  // revision triggers re-render when canvas objects change
  void revision;

  const objects = canvas ? [...canvas.getObjects()] : [];
  const activeObj = canvas?.getActiveObject() || null;

  function getLabel(obj: FabricObject, idx: number) {
    const customName = (obj as FabricObject & { name?: string }).name;
    if (customName) return customName;
    const t = obj.type?.toLowerCase() || "object";
    if (t.includes("text")) {
      const txt = ((obj as FabricObject & { text?: string }).text || "").trim();
      return txt ? `Text: ${txt.slice(0, 16)}` : `Text ${idx + 1}`;
    }
    if (t === "image") return `Image ${idx + 1}`;
    if (t === "group") return `Group ${idx + 1}`;
    return `${t.charAt(0).toUpperCase() + t.slice(1)} ${idx + 1}`;
  }

  function isSelected(obj: FabricObject) {
    if (!activeObj) return false;
    if (activeObj === obj) return true;
    if (activeObj instanceof ActiveSelection) {
      return activeObj.getObjects().includes(obj);
    }
    return false;
  }

  function selectLayer(obj: FabricObject, shiftKey: boolean) {
    if (!canvas) return;
    if (shiftKey && activeObj && activeObj !== obj) {
      const current =
        activeObj instanceof ActiveSelection
          ? activeObj.getObjects()
          : [activeObj];
      const next = current.includes(obj)
        ? current.filter((o) => o !== obj)
        : [...current, obj];
      if (next.length > 1) {
        const sel = new ActiveSelection(next, { canvas });
        canvas.setActiveObject(sel);
      } else if (next.length === 1) {
        canvas.setActiveObject(next[0]);
      } else {
        canvas.discardActiveObject();
      }
    } else {
      canvas.setActiveObject(obj);
    }
    canvas.requestRenderAll();
    onSync();
  }

  function commitRename(obj: FabricObject) {
    if (draftName.trim()) {
      (obj as FabricObject & { name?: string }).name = draftName.trim();
    }
    setEditingIndex(null);
    onSync();
  }

  function toggleVisibility(obj: FabricObject) {
    if (!canvas) return;
    obj.set("visible", !obj.visible);
    if (!obj.visible && canvas.getActiveObject() === obj) {
      canvas.discardActiveObject();
    }
    canvas.requestRenderAll();
    onSync();
  }

  function toggleLock(obj: FabricObject) {
    if (!canvas) return;
    const locked = !(obj.lockMovementX && obj.lockMovementY);
    obj.set({
      lockMovementX: locked,
      lockMovementY: locked,
      lockScalingX: locked,
      lockScalingY: locked,
      lockRotation: locked,
      hasControls: !locked,
    });
    canvas.requestRenderAll();
    onSync();
  }

  function reorder(obj: FabricObject, dir: "up" | "down") {
    if (!canvas) return;
    if (dir === "up") canvas.bringObjectForward(obj);
    else canvas.sendObjectBackwards(obj);
    canvas.requestRenderAll();
    onSync();
  }

  async function duplicateLayer(obj: FabricObject) {
    if (!canvas) return;
    const cloned = await obj.clone();
    cloned.set({
      left: (obj.left || 0) + 20,
      top: (obj.top || 0) + 20,
    });
    canvas.add(cloned);
    canvas.setActiveObject(cloned);
    canvas.requestRenderAll();
    onSync();
  }

  function deleteLayer(obj: FabricObject) {
    if (!canvas) return;
    canvas.remove(obj);
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    onSync();
  }

  function groupSelected() {
    if (!canvas) return;
    const sel = canvas.getActiveObject();
    if (!(sel instanceof ActiveSelection)) return;
    const items = sel.getObjects();
    if (items.length < 2) return;
    canvas.discardActiveObject();
    items.forEach((item) => canvas.remove(item));
    const grp = new Group(items, { canvas });
    (grp as FabricObject & { name?: string }).name = "Grouped Layer";
    canvas.add(grp);
    canvas.setActiveObject(grp);
    canvas.requestRenderAll();
    onSync();
  }

  function ungroupSelected() {
    if (!canvas) return;
    const sel = canvas.getActiveObject();
    if (!(sel instanceof Group)) return;
    const items = sel.removeAll();
    canvas.remove(sel);
    items.forEach((item) => canvas.add(item));
    if (items.length > 0) {
      const nextSel = new ActiveSelection(items, { canvas });
      canvas.setActiveObject(nextSel);
    }
    canvas.requestRenderAll();
    onSync();
  }

  const canGroup = activeObj instanceof ActiveSelection;
  const canUngroup = activeObj instanceof Group;

  return (
    <div className="border-t border-go-border bg-white">
      <div className="flex items-center justify-between px-4 py-2.5">
        <button
          type="button"
          onClick={() => setCollapsed((p) => !p)}
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-go-charcoal"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
          <Layers className="w-3.5 h-3.5 text-go-lime" />
          Layers ({objects.length})
        </button>
        <div className="flex items-center gap-1">
          {canGroup && (
            <button
              type="button"
              onClick={groupSelected}
              className="rounded-md bg-go-limeSoft px-2 py-1 text-[10px] font-bold text-go-charcoal hover:bg-go-limeBright"
              title="Group selected layers"
            >
              <FolderKanban className="w-3 h-3 inline mr-1" />
              Group
            </button>
          )}
          {canUngroup && (
            <button
              type="button"
              onClick={ungroupSelected}
              className="rounded-md bg-go-surfaceAlt px-2 py-1 text-[10px] font-bold text-go-charcoal hover:bg-go-border"
              title="Ungroup layer"
            >
              <Ungroup className="w-3 h-3 inline mr-1" />
              Ungroup
            </button>
          )}
        </div>
      </div>

      {!collapsed && (
        <div className="max-h-56 overflow-y-auto px-3 pb-3 space-y-1">
          {objects.length === 0 ? (
            <p className="text-[11px] text-go-muted px-2 py-2">
              No layers yet. Add text, shapes, or images.
            </p>
          ) : (
            [...objects].reverse().map((obj, revIdx) => {
              const origIdx = objects.length - 1 - revIdx;
              const selected = isSelected(obj);
              const locked = Boolean(obj.lockMovementX && obj.lockMovementY);
              const visible = obj.visible !== false;
              const label = getLabel(obj, origIdx);

              return (
                <div
                  key={origIdx}
                  onClick={(e) => selectLayer(obj, e.shiftKey)}
                  className={`flex items-center justify-between gap-1 rounded-lg border px-2 py-1.5 text-[11px] cursor-pointer transition ${
                    selected
                      ? "border-go-lime bg-go-limeSoft/40 font-semibold text-go-charcoal"
                      : "border-go-border/70 bg-go-bg/50 text-go-ink hover:bg-go-surfaceAlt"
                  }`}
                >
                  <div className="min-w-0 flex-1 flex items-center gap-1.5">
                    {editingIndex === origIdx ? (
                      <input
                        autoFocus
                        value={draftName}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setDraftName(e.target.value)}
                        onBlur={() => commitRename(obj)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") commitRename(obj);
                        }}
                        className="w-full rounded border border-go-lime bg-white px-1.5 py-0.5 text-[11px] focus:outline-none"
                      />
                    ) : (
                      <span
                        className={`truncate ${!visible ? "opacity-45 line-through" : ""}`}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          setEditingIndex(origIdx);
                          setDraftName(label);
                        }}
                      >
                        {label}
                      </span>
                    )}
                  </div>

                  <div
                    className="flex items-center gap-0.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setEditingIndex(origIdx);
                        setDraftName(label);
                      }}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title="Rename"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => reorder(obj, "up")}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => reorder(obj, "down")}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleVisibility(obj)}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title={visible ? "Hide" : "Show"}
                    >
                      {visible ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <EyeOff className="w-3 h-3 text-amber-600" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleLock(obj)}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title={locked ? "Unlock" : "Lock"}
                    >
                      {locked ? (
                        <Lock className="w-3 h-3 text-amber-600" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateLayer(obj)}
                      className="p-1 rounded hover:bg-white text-go-muted hover:text-go-charcoal"
                      title="Duplicate"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteLayer(obj)}
                      className="p-1 rounded hover:bg-red-50 text-go-muted hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
          <p className="text-[10px] text-go-muted pt-1">
            Tip: Shift+Click layers to multi-select & group.
          </p>
        </div>
      )}
    </div>
  );
}
