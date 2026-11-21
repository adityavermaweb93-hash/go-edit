import { put, head, list } from "@vercel/blob";
import fs from "fs";
import path from "path";
import {
  fallbackSettings,
  fallbackServices,
  fallbackProjects,
  fallbackGallery,
  fallbackVideos,
} from "./fallbackData";

export interface SiteSettings {
  id: string;
  businessName: string;
  tagline: string;
  aboutShort: string;
  aboutStory: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  instagramUrl: string;
  primaryColor: string;
  accentColor: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  features: string;
  imageUrl: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  clientOrChurch?: string | null;
  location: string;
  eventDate?: string | null;
  description: string;
  highlights: string;
  coverImage: string;
  galleryImages: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  thumbUrl?: string | null;
  sourcePostUrl?: string | null;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  platform: string;
  embedUrl: string;
  postUrl: string;
  thumbnailUrl: string;
  description: string;
  duration?: string | null;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: string | null;
  eventLocation?: string | null;
  estimatedBudget?: string | null;
  message: string;
  status: string;
  adminNotes?: string | null;
  ipAddress?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface SeoItem {
  id: string;
  pageKey: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string | null;
  ogImage?: string | null;
  keywords?: string | null;
}

export interface SiteDatabase {
  settings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  enquiries: EnquiryItem[];
  seo: SeoItem[];
}

const BLOB_CONTENT_FILENAME = "ud-sounds-content.json";
const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DATA_FILE = path.join(LOCAL_DATA_DIR, "ud-sounds-content.json");

// Initial Seed Database
const initialDatabase: SiteDatabase = {
  settings: {
    ...fallbackSettings,
    updatedAt: new Date().toISOString(),
  },
  services: fallbackServices.map((s, idx) => ({
    ...s,
    displayOrder: idx + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })),
  projects: fallbackProjects.map((p, idx) => ({
    ...p,
    displayOrder: idx + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })),
  gallery: fallbackGallery.map((g, idx) => ({
    ...g,
    displayOrder: idx + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })),
  videos: fallbackVideos.map((v, idx) => ({
    ...v,
    displayOrder: idx + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })),
  enquiries: [
    {
      id: "enq-sample-1",
      fullName: "Imlong Ao",
      email: "imlong@townbaptist.org",
      phone: "+91 98620 54321",
      serviceType: "Sound System Rental",
      eventDate: "2026-12-10",
      eventLocation: "Town Baptist Church Hall, Dimapur",
      estimatedBudget: "₹75,000",
      message: "Need line array PA system, Yamaha digital mixer, and wireless mics for 3-day regional gospel festival.",
      status: "NEW",
      adminNotes: "Client requested quote for 32-channel console setup.",
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    },
    {
      id: "enq-sample-2",
      fullName: "Ketho Sema",
      email: "ketho.sound@gmail.com",
      phone: "+91 94360 88888",
      serviceType: "Sound System Management Workshop for Churches & Institutions",
      eventDate: "2026-11-28",
      eventLocation: "Mission Centre, Medziphema",
      estimatedBudget: "₹25,000",
      message: "Interested in hosting the 2-day hands-on audio workshop for 15 church audio volunteers and choir team.",
      status: "CONTACTED",
      adminNotes: "Discussed dates with church board, awaiting confirmation.",
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    },
  ],
  seo: [
    {
      id: "seo-home",
      pageKey: "home",
      metaTitle: "UD Sounds | Professional Sound System Rental & Church Audio Workshops in Nagaland",
      metaDescription:
        "Premier live sound system rentals, custom flight cases, and specialized 2-Day Church Sound System Management Workshops across Dimapur, Medziphema & Kohima.",
      keywords: "UD Sounds, sound system rental Nagaland, church sound workshop, Dimapur audio",
      ogImage: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
    },
    {
      id: "seo-services",
      pageKey: "services",
      metaTitle: "Services | Sound System Rental, Flight Cases & Audio Workshops | UD Sounds",
      metaDescription:
        "Tour-grade line arrays, Yamaha TF series digital mixing, custom flight cases, and 2-Day church sound workshops in Nagaland.",
      keywords: "live sound rental, church audio workshop, custom flight cases, FOH mixing console",
      ogImage: "/media/gallery/yamaha-tf3-live-mixing.jpg",
    },
    {
      id: "seo-gallery",
      pageKey: "gallery",
      metaTitle: "Portfolio & Gallery | Live Event Setups & Workshops | UD Sounds",
      metaDescription:
        "Authentic photos and event sound setups from Town Baptist Church Youth Golden Jubilee Concert and pro audio live rigs.",
      keywords: "UD Sounds gallery, event sound pictures, church audio photos",
      ogImage: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
    },
  ],
};

// In-memory cache for fast read within the same execution
let memoryDb: SiteDatabase | null = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 2000; // 2-second in-memory cache

// Load database from Blob or local fallback
export async function getSiteDatabase(): Promise<SiteDatabase> {
  const now = Date.now();
  if (memoryDb && now - lastFetchTime < CACHE_TTL_MS) {
    return memoryDb;
  }

  // 1. Try reading from Vercel Blob
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { blobs } = await list({ prefix: BLOB_CONTENT_FILENAME, limit: 1 });
      const targetBlob = blobs.find((b) => b.pathname === BLOB_CONTENT_FILENAME);

      if (targetBlob && targetBlob.url) {
        // Fetch JSON from public blob URL with cache busting
        const res = await fetch(`${targetBlob.url}?t=${now}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const remoteData = await res.json();
          memoryDb = {
            settings: { ...initialDatabase.settings, ...(remoteData.settings || {}) },
            services: remoteData.services && remoteData.services.length > 0 ? remoteData.services : initialDatabase.services,
            projects: remoteData.projects && remoteData.projects.length > 0 ? remoteData.projects : initialDatabase.projects,
            gallery: remoteData.gallery && remoteData.gallery.length > 0 ? remoteData.gallery : initialDatabase.gallery,
            videos: remoteData.videos && remoteData.videos.length > 0 ? remoteData.videos : initialDatabase.videos,
            enquiries: remoteData.enquiries || initialDatabase.enquiries,
            seo: remoteData.seo && remoteData.seo.length > 0 ? remoteData.seo : initialDatabase.seo,
          };
          lastFetchTime = now;
          return memoryDb!;
        }
      }
    } catch (blobErr) {
      console.warn("[BLOB READ FALLBACK]: Unable to load from Vercel Blob, checking local store.", blobErr);
    }
  }

  // 2. Try reading from local file system (.data/ud-sounds-content.json)
  try {
    if (fs.existsSync(LOCAL_DATA_FILE)) {
      const raw = fs.readFileSync(LOCAL_DATA_FILE, "utf-8");
      const localData = JSON.parse(raw);
      memoryDb = {
        settings: { ...initialDatabase.settings, ...(localData.settings || {}) },
        services: localData.services && localData.services.length > 0 ? localData.services : initialDatabase.services,
        projects: localData.projects && localData.projects.length > 0 ? localData.projects : initialDatabase.projects,
        gallery: localData.gallery && localData.gallery.length > 0 ? localData.gallery : initialDatabase.gallery,
        videos: localData.videos && localData.videos.length > 0 ? localData.videos : initialDatabase.videos,
        enquiries: localData.enquiries || initialDatabase.enquiries,
        seo: localData.seo && localData.seo.length > 0 ? localData.seo : initialDatabase.seo,
      };
      lastFetchTime = now;
      return memoryDb!;
    }
  } catch (fsErr) {
    console.warn("[LOCAL FS READ FALLBACK]:", fsErr);
  }

  // 3. Fallback to initial seed database
  memoryDb = initialDatabase;
  lastFetchTime = now;
  return memoryDb!;
}

// Save database to Vercel Blob and local disk
export async function saveSiteDatabase(data: SiteDatabase): Promise<boolean> {
  memoryDb = data;
  lastFetchTime = Date.now();

  const jsonString = JSON.stringify(data, null, 2);

  // 1. Save to local disk (.data/) if possible
  try {
    if (!fs.existsSync(LOCAL_DATA_DIR)) {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DATA_FILE, jsonString, "utf-8");
  } catch (fsErr) {
    // Read-only filesystem in serverless functions is normal
  }

  // 2. Persist to Vercel Blob
  let blobSuccess = false;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await put(BLOB_CONTENT_FILENAME, jsonString, {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
      });
      blobSuccess = true;
      console.log("[BLOB PERSIST SUCCESS]: Site content updated in Vercel Blob storage.");
    } catch (blobErr) {
      console.error("[BLOB PERSIST ERROR]: Failed to save to Vercel Blob:", blobErr);
    }
  }

  // 3. Revalidate all public and admin pages
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/gallery");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/videos");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/services");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/gallery");
    revalidatePath("/admin/bookings");
  } catch (revalErr) {
    // ignore outside request scope
  }

  return blobSuccess || true;
}

// ============================================================================
// CRUD HELPERS
// ============================================================================

// Settings
export async function getSiteSettings(): Promise<SiteSettings> {
  const db = await getSiteDatabase();
  return db.settings;
}

export async function updateSiteSettings(partialSettings: Partial<SiteSettings>): Promise<SiteSettings> {
  const db = await getSiteDatabase();
  db.settings = {
    ...db.settings,
    ...partialSettings,
    updatedAt: new Date().toISOString(),
  };
  await saveSiteDatabase(db);
  return db.settings;
}

// Services
export async function getServices(): Promise<ServiceItem[]> {
  const db = await getSiteDatabase();
  return db.services.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function saveService(serviceData: Partial<ServiceItem>): Promise<ServiceItem> {
  const db = await getSiteDatabase();
  const now = new Date().toISOString();

  let savedItem: ServiceItem;
  if (serviceData.id) {
    const idx = db.services.findIndex((s) => s.id === serviceData.id);
    if (idx !== -1) {
      db.services[idx] = {
        ...db.services[idx],
        ...serviceData,
        updatedAt: now,
      } as ServiceItem;
      savedItem = db.services[idx];
    } else {
      savedItem = {
        id: serviceData.id,
        title: serviceData.title || "Untitled Service",
        slug: serviceData.slug || "service-" + Date.now(),
        shortDesc: serviceData.shortDesc || "",
        fullDesc: serviceData.fullDesc || "",
        features: serviceData.features || "[]",
        imageUrl: serviceData.imageUrl || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        displayOrder: serviceData.displayOrder || db.services.length + 1,
        isPublished: serviceData.isPublished !== undefined ? serviceData.isPublished : true,
        createdAt: now,
        updatedAt: now,
      };
      db.services.push(savedItem);
    }
  } else {
    savedItem = {
      id: "srv-" + Date.now(),
      title: serviceData.title || "New Service",
      slug: serviceData.slug || "service-" + Date.now(),
      shortDesc: serviceData.shortDesc || "",
      fullDesc: serviceData.fullDesc || "",
      features: serviceData.features || "[]",
      imageUrl: serviceData.imageUrl || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
      displayOrder: serviceData.displayOrder || db.services.length + 1,
      isPublished: serviceData.isPublished !== undefined ? serviceData.isPublished : true,
      createdAt: now,
      updatedAt: now,
    };
    db.services.push(savedItem);
  }

  await saveSiteDatabase(db);
  return savedItem;
}

export async function deleteService(id: string): Promise<boolean> {
  const db = await getSiteDatabase();
  db.services = db.services.filter((s) => s.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// Projects
export async function getProjects(): Promise<ProjectItem[]> {
  const db = await getSiteDatabase();
  return db.projects.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function saveProject(projectData: Partial<ProjectItem>): Promise<ProjectItem> {
  const db = await getSiteDatabase();
  const now = new Date().toISOString();

  let savedItem: ProjectItem;
  if (projectData.id) {
    const idx = db.projects.findIndex((p) => p.id === projectData.id);
    if (idx !== -1) {
      db.projects[idx] = {
        ...db.projects[idx],
        ...projectData,
        updatedAt: now,
      } as ProjectItem;
      savedItem = db.projects[idx];
    } else {
      savedItem = {
        id: projectData.id,
        title: projectData.title || "Untitled Project",
        slug: projectData.slug || "project-" + Date.now(),
        category: projectData.category || "Concert",
        location: projectData.location || "Nagaland",
        description: projectData.description || "",
        highlights: projectData.highlights || "[]",
        coverImage: projectData.coverImage || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        galleryImages: projectData.galleryImages || "[]",
        displayOrder: projectData.displayOrder || db.projects.length + 1,
        isPublished: projectData.isPublished !== undefined ? projectData.isPublished : true,
        createdAt: now,
        updatedAt: now,
      };
      db.projects.push(savedItem);
    }
  } else {
    savedItem = {
      id: "proj-" + Date.now(),
      title: projectData.title || "New Project",
      slug: projectData.slug || "project-" + Date.now(),
      category: projectData.category || "Concert",
      location: projectData.location || "Nagaland",
      description: projectData.description || "",
      highlights: projectData.highlights || "[]",
      coverImage: projectData.coverImage || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
      galleryImages: projectData.galleryImages || "[]",
      displayOrder: projectData.displayOrder || db.projects.length + 1,
      isPublished: projectData.isPublished !== undefined ? projectData.isPublished : true,
      createdAt: now,
      updatedAt: now,
    };
    db.projects.push(savedItem);
  }

  await saveSiteDatabase(db);
  return savedItem;
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = await getSiteDatabase();
  db.projects = db.projects.filter((p) => p.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// Gallery Items
export async function getGalleryItems(): Promise<GalleryItem[]> {
  const db = await getSiteDatabase();
  return db.gallery.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function saveGalleryItem(galleryData: Partial<GalleryItem>): Promise<GalleryItem> {
  const db = await getSiteDatabase();
  const now = new Date().toISOString();

  let savedItem: GalleryItem;
  if (galleryData.id) {
    const idx = db.gallery.findIndex((g) => g.id === galleryData.id);
    if (idx !== -1) {
      db.gallery[idx] = {
        ...db.gallery[idx],
        ...galleryData,
        updatedAt: now,
      } as GalleryItem;
      savedItem = db.gallery[idx];
    } else {
      savedItem = {
        id: galleryData.id,
        title: galleryData.title || "Untitled Gallery Item",
        category: galleryData.category || "live-events",
        caption: galleryData.caption || "",
        imageUrl: galleryData.imageUrl || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
        displayOrder: galleryData.displayOrder || db.gallery.length + 1,
        isFeatured: galleryData.isFeatured || false,
        isPublished: galleryData.isPublished !== undefined ? galleryData.isPublished : true,
        createdAt: now,
        updatedAt: now,
      };
      db.gallery.push(savedItem);
    }
  } else {
    savedItem = {
      id: "gal-" + Date.now(),
      title: galleryData.title || "New Gallery Item",
      category: galleryData.category || "live-events",
      caption: galleryData.caption || "",
      imageUrl: galleryData.imageUrl || "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
      displayOrder: galleryData.displayOrder || db.gallery.length + 1,
      isFeatured: galleryData.isFeatured || false,
      isPublished: galleryData.isPublished !== undefined ? galleryData.isPublished : true,
      createdAt: now,
      updatedAt: now,
    };
    db.gallery.push(savedItem);
  }

  await saveSiteDatabase(db);
  return savedItem;
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  const db = await getSiteDatabase();
  db.gallery = db.gallery.filter((g) => g.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// Bookings / Enquiries
export async function getBookings(): Promise<EnquiryItem[]> {
  const db = await getSiteDatabase();
  return db.enquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createBooking(enquiryData: Omit<EnquiryItem, "id" | "createdAt">): Promise<EnquiryItem> {
  const db = await getSiteDatabase();
  const newBooking: EnquiryItem = {
    ...enquiryData,
    id: "enq-" + Date.now(),
    createdAt: new Date().toISOString(),
    status: enquiryData.status || "NEW",
  };
  db.enquiries.unshift(newBooking);
  await saveSiteDatabase(db);
  return newBooking;
}

export async function updateBookingStatus(
  id: string,
  status: string,
  adminNotes?: string | null
): Promise<EnquiryItem | null> {
  const db = await getSiteDatabase();
  const idx = db.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;

  db.enquiries[idx].status = status;
  if (adminNotes !== undefined) {
    db.enquiries[idx].adminNotes = adminNotes;
  }
  db.enquiries[idx].updatedAt = new Date().toISOString();

  await saveSiteDatabase(db);
  return db.enquiries[idx];
}

export async function deleteBooking(id: string): Promise<boolean> {
  const db = await getSiteDatabase();
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  await saveSiteDatabase(db);
  return true;
}
