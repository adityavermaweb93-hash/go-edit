import {
  GoEditAssetRecord,
  GoEditDesignRecord,
  GoEditFolderRecord,
  DesignStatus,
} from "./types";

const GUEST_DESIGNS_KEY = "goedit_guest_designs_v1";
const GUEST_FOLDERS_KEY = "goedit_guest_folders_v1";
const GUEST_ASSETS_KEY = "goedit_guest_assets_v1";
const GUEST_FAVS_KEY = "goedit_guest_favs_v1";

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota exceeded
  }
}

export function generateGuestId(prefix = "guest"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

// Guest localStorage operations
export const guestStorage = {
  listDesigns(): GoEditDesignRecord[] {
    return safeRead<GoEditDesignRecord[]>(GUEST_DESIGNS_KEY, []).sort(
      (a, b) =>
        new Date(b.lastEditedAt).getTime() - new Date(a.lastEditedAt).getTime()
    );
  },

  getDesign(id: string): GoEditDesignRecord | null {
    return this.listDesigns().find((d) => d.id === id) || null;
  },

  saveDesign(
    input: Partial<GoEditDesignRecord> & {
      title: string;
      width: number;
      height: number;
      canvasJson: string;
    }
  ): GoEditDesignRecord {
    const list = this.listDesigns();
    const now = new Date().toISOString();
    if (input.id) {
      const idx = list.findIndex((d) => d.id === input.id);
      if (idx >= 0) {
        const updated: GoEditDesignRecord = {
          ...list[idx],
          ...input,
          lastEditedAt: now,
          updatedAt: now,
        };
        list[idx] = updated;
        safeWrite(GUEST_DESIGNS_KEY, list);
        return updated;
      }
    }

    const created: GoEditDesignRecord = {
      id: input.id || generateGuestId("design"),
      title: input.title,
      category: input.category || "Custom",
      templateId: input.templateId || null,
      width: input.width,
      height: input.height,
      dimensionLabel:
        input.dimensionLabel || `${input.width} × ${input.height}`,
      canvasJson: input.canvasJson,
      thumbnail: input.thumbnail || null,
      status: (input.status as DesignStatus) || "DRAFT",
      isFavourite: Boolean(input.isFavourite),
      folderId: input.folderId || null,
      lastEditedAt: now,
      trashedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    safeWrite(GUEST_DESIGNS_KEY, [created, ...list]);
    return created;
  },

  updateDesign(
    id: string,
    patch: Partial<GoEditDesignRecord>
  ): GoEditDesignRecord | null {
    const list = this.listDesigns();
    const idx = list.findIndex((d) => d.id === id);
    if (idx < 0) return null;
    const now = new Date().toISOString();
    const updated: GoEditDesignRecord = {
      ...list[idx],
      ...patch,
      lastEditedAt:
        patch.canvasJson || patch.title ? now : list[idx].lastEditedAt,
      updatedAt: now,
    };
    list[idx] = updated;
    safeWrite(GUEST_DESIGNS_KEY, list);
    return updated;
  },

  deleteDesign(id: string, permanent = false) {
    const list = this.listDesigns();
    const target = list.find((d) => d.id === id);
    if (!target) return;
    if (permanent || target.status === "TRASH") {
      safeWrite(
        GUEST_DESIGNS_KEY,
        list.filter((d) => d.id !== id)
      );
    } else {
      this.updateDesign(id, {
        status: "TRASH",
        trashedAt: new Date().toISOString(),
      });
    }
  },

  listFolders(): GoEditFolderRecord[] {
    return safeRead<GoEditFolderRecord[]>(GUEST_FOLDERS_KEY, []);
  },

  createFolder(name: string, color = "#84CC16"): GoEditFolderRecord {
    const folders = this.listFolders();
    const folder: GoEditFolderRecord = {
      id: generateGuestId("folder"),
      name,
      color,
      createdAt: new Date().toISOString(),
    };
    safeWrite(GUEST_FOLDERS_KEY, [...folders, folder]);
    return folder;
  },

  deleteFolder(id: string) {
    safeWrite(
      GUEST_FOLDERS_KEY,
      this.listFolders().filter((f) => f.id !== id)
    );
  },

  listAssets(): GoEditAssetRecord[] {
    return safeRead<GoEditAssetRecord[]>(GUEST_ASSETS_KEY, []);
  },

  addAsset(
    asset: Omit<GoEditAssetRecord, "id" | "createdAt">
  ): GoEditAssetRecord {
    const assets = this.listAssets();
    const created: GoEditAssetRecord = {
      ...asset,
      id: generateGuestId("asset"),
      createdAt: new Date().toISOString(),
    };
    safeWrite(GUEST_ASSETS_KEY, [created, ...assets]);
    return created;
  },

  deleteAsset(id: string) {
    safeWrite(
      GUEST_ASSETS_KEY,
      this.listAssets().filter((a) => a.id !== id)
    );
  },

  listFavouriteTemplateIds(): string[] {
    return safeRead<string[]>(GUEST_FAVS_KEY, []);
  },

  toggleFavouriteTemplate(templateId: string): boolean {
    const current = this.listFavouriteTemplateIds();
    const exists = current.includes(templateId);
    const next = exists
      ? current.filter((id) => id !== templateId)
      : [...current, templateId];
    safeWrite(GUEST_FAVS_KEY, next);
    return !exists;
  },
};
