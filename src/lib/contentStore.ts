import { put, list } from "@vercel/blob";
import fs from "fs";
import path from "path";
import { prisma } from "./prisma";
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
  referenceNumber?: string;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  eventLocation?: string | null;
  venue?: string | null;
  city?: string | null;
  estimatedAudience?: string | null;
  estimatedBudget?: string | null;
  message: string;
  status: string;
  adminNotes?: string | null;
  assignedAdminId?: string | null;
  ipAddress?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface CustomerItem {
  id: string;
  fullName: string;
  email?: string | null;
  phone: string;
  whatsappNumber?: string | null;
  organization?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  notes?: string | null;
  totalBookings: number;
  totalQuotations: number;
  totalInvoices: number;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentCategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  iconName?: string | null;
  displayOrder: number;
  equipmentCount?: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  slug: string;
  brand: string;
  model?: string | null;
  categoryId: string;
  category?: EquipmentCategoryItem;
  description: string;
  specifications: string; // JSON array of string specs
  mainImage: string;
  additionalImages?: string; // JSON array of string image URLs
  totalQuantity: number;
  availableQuantity: number;
  rentalPrice?: number | null;
  showPrice: boolean;
  status: string; // AVAILABLE | RENTED | MAINTENANCE
  isFeatured: boolean;
  displayOrder: number;
  metaTitle?: string | null;
  metaDescription?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface QuotationItemRecord {
  id: string;
  itemType: string; // EQUIPMENT | SERVICE | LOGISTICS | LABOUR
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface QuotationRecord {
  id: string;
  quotationNumber: string;
  bookingId?: string | null;
  customerId?: string | null;
  clientName: string;
  clientPhone: string;
  clientEmail?: string | null;
  eventName?: string | null;
  eventDate?: string | null;
  eventVenue?: string | null;
  status: string; // DRAFT | SENT | ACCEPTED | REJECTED | EXPIRED
  subtotal: number;
  discount: number;
  transportFee: number;
  technicianFee: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  validUntil?: string | null;
  terms?: string | null;
  notes?: string | null;
  pdfUrl?: string | null;
  items: QuotationItemRecord[];
  createdAt: string;
  updatedAt?: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  quotationId?: string | null;
  bookingId?: string | null;
  customerId?: string | null;
  clientName: string;
  clientPhone: string;
  clientEmail?: string | null;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  status: string; // PENDING | PARTIALLY_PAID | PAID | CANCELLED
  dueDate?: string | null;
  paymentDate?: string | null;
  paymentMethod?: string | null;
  notes?: string | null;
  pdfUrl?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  organization?: string | null;
  role?: string | null;
  content: string;
  rating: number;
  avatarUrl?: string | null;
  isVerified: boolean;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface PageContentItem {
  id: string;
  pageKey: string;
  headline: string;
  subheadline?: string | null;
  bodyText?: string | null;
  ctaText?: string | null;
  ctaLink?: string | null;
  mediaUrl?: string | null;
  updatedAt?: string;
}

export interface BlockedDateItem {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  equipmentId?: string | null;
  isFullBlock: boolean;
  createdAt?: string;
}

export interface ActivityLogItem {
  id: string;
  adminId?: string | null;
  adminName?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  description: string;
  ipAddress?: string | null;
  createdAt: string;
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

// Backward compatibility aliases
export const saveService = async (service: any) => {
  if (service.id) {
    const existing = await getServices();
    if (existing.some((s) => s.id === service.id)) {
      return await updateService(service.id, service);
    }
  }
  return await createService(service);
};

export const saveProject = async (project: any) => {
  if (project.id) {
    const existing = await getProjects();
    if (existing.some((p) => p.id === project.id)) {
      return await updateProject(project.id, project);
    }
  }
  return await createProject(project);
};

export const saveGalleryItem = async (item: any) => {
  if (item.id) {
    const existing = await getGalleryItems();
    if (existing.some((g) => g.id === item.id)) {
      return await updateGalleryItem(item.id, item);
    }
  }
  return await createGalleryItem(item);
};

export const updateBookingStatus = async (id: string, status: string, adminNotes?: string) => {
  return await updateBooking(id, { status, adminNotes });
};


export async function getSiteDatabase(): Promise<SiteDatabase> {
  try {
    // 1. Try reading from PostgreSQL
    const [settingsRow, servicesRows, projectsRows, galleryRows, videoRows, bookingRows, seoRows] =
      await Promise.all([
        prisma.siteSetting.findUnique({ where: { id: "default" } }),
        prisma.service.findMany({ orderBy: { displayOrder: "asc" } }),
        prisma.project.findMany({ orderBy: { displayOrder: "asc" } }),
        prisma.galleryItem.findMany({ orderBy: { displayOrder: "asc" } }),
        prisma.video.findMany({ orderBy: { displayOrder: "asc" } }),
        prisma.booking.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.seoMetadata.findMany(),
      ]);

    if (settingsRow && servicesRows.length > 0) {
      return {
        settings: {
          id: settingsRow.id,
          businessName: settingsRow.businessName,
          tagline: settingsRow.tagline,
          aboutShort: settingsRow.aboutShort,
          aboutStory: settingsRow.aboutStory,
          email: settingsRow.email,
          phone: settingsRow.phone,
          whatsappNumber: settingsRow.whatsappNumber,
          address: settingsRow.address,
          city: settingsRow.city,
          state: settingsRow.state,
          country: settingsRow.country,
          instagramUrl: settingsRow.instagramUrl,
          primaryColor: settingsRow.primaryColor,
          accentColor: settingsRow.accentColor,
          updatedAt: settingsRow.updatedAt.toISOString(),
        },
        services: servicesRows.map((s) => ({
          id: s.id,
          title: s.title,
          slug: s.slug,
          shortDesc: s.shortDesc,
          fullDesc: s.fullDesc,
          features: s.features,
          imageUrl: s.imageUrl,
          displayOrder: s.displayOrder,
          isPublished: s.isPublished,
          createdAt: s.createdAt.toISOString(),
          updatedAt: s.updatedAt.toISOString(),
        })),
        projects: projectsRows.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          category: p.category,
          clientOrChurch: p.clientOrChurch,
          location: p.location,
          eventDate: p.eventDate,
          description: p.description,
          highlights: p.highlights,
          coverImage: p.coverImage,
          galleryImages: p.galleryImages,
          displayOrder: p.displayOrder,
          isPublished: p.isPublished,
          createdAt: p.createdAt.toISOString(),
          updatedAt: p.updatedAt.toISOString(),
        })),
        gallery: galleryRows.map((g) => ({
          id: g.id,
          title: g.title,
          category: g.category,
          caption: g.caption,
          imageUrl: g.imageUrl,
          thumbUrl: g.thumbUrl,
          sourcePostUrl: g.sourcePostUrl,
          displayOrder: g.displayOrder,
          isFeatured: g.isFeatured,
          isPublished: g.isPublished,
          createdAt: g.createdAt.toISOString(),
          updatedAt: g.updatedAt.toISOString(),
        })),
        videos: videoRows.map((v) => ({
          id: v.id,
          title: v.title,
          platform: v.platform,
          embedUrl: v.embedUrl,
          postUrl: v.postUrl,
          thumbnailUrl: v.thumbnailUrl,
          description: v.description,
          duration: v.duration,
          displayOrder: v.displayOrder,
          isPublished: v.isPublished,
          createdAt: v.createdAt.toISOString(),
          updatedAt: v.updatedAt.toISOString(),
        })),
        enquiries: bookingRows.map((b) => ({
          id: b.id,
          referenceNumber: b.referenceNumber,
          fullName: b.fullName,
          email: b.email,
          phone: b.phone,
          serviceType: b.serviceType,
          eventDate: b.eventDate,
          startTime: b.startTime,
          endTime: b.endTime,
          eventLocation: b.venue,
          venue: b.venue,
          city: b.city,
          estimatedAudience: b.estimatedAudience,
          estimatedBudget: b.estimatedBudget,
          message: b.message,
          status: b.status,
          adminNotes: b.adminNotes,
          assignedAdminId: b.assignedAdminId,
          ipAddress: b.ipAddress,
          createdAt: b.createdAt.toISOString(),
          updatedAt: b.updatedAt.toISOString(),
        })),
        seo: seoRows.map((sm) => ({
          id: sm.id,
          pageKey: sm.pageKey,
          metaTitle: sm.metaTitle,
          metaDescription: sm.metaDescription,
          canonicalUrl: sm.canonicalUrl,
          ogImage: sm.ogImage,
          keywords: sm.keywords,
        })),
      };
    }
  } catch (err) {
    console.warn("[POSTGRES READ FALLBACK]:", err);
  }

  // 2. Blob fallback if database read fails
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { blobs } = await list({ prefix: BLOB_CONTENT_FILENAME, limit: 1 });
      const targetBlob = blobs.find((b) => b.pathname === BLOB_CONTENT_FILENAME);
      if (targetBlob?.url) {
        const res = await fetch(`${targetBlob.url}?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          return await res.json();
        }
      }
    } catch (blobErr) {
      console.warn("[BLOB READ FALLBACK]:", blobErr);
    }
  }

  // 3. Local filesystem fallback
  try {
    if (fs.existsSync(LOCAL_DATA_FILE)) {
      return JSON.parse(fs.readFileSync(LOCAL_DATA_FILE, "utf-8"));
    }
  } catch (fsErr) {
    console.warn("[LOCAL DATA FALLBACK]:", fsErr);
  }

  // 4. Default hardcoded fallback
  return {
    settings: { ...fallbackSettings, updatedAt: new Date().toISOString() },
    services: fallbackServices.map((s, idx) => ({ ...s, displayOrder: idx + 1, isPublished: true })),
    projects: fallbackProjects.map((p, idx) => ({ ...p, displayOrder: idx + 1, isPublished: true })),
    gallery: fallbackGallery.map((g, idx) => ({ ...g, displayOrder: idx + 1, isFeatured: false, isPublished: true })),
    videos: fallbackVideos.map((v, idx) => ({ ...v, displayOrder: idx + 1, isPublished: true })),
    enquiries: [],
    seo: [],
  };
}

export async function saveSiteDatabase(data: SiteDatabase): Promise<boolean> {
  const jsonString = JSON.stringify(data, null, 2);

  // 1. Save to local disk cache if possible
  try {
    if (!fs.existsSync(LOCAL_DATA_DIR)) {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DATA_FILE, jsonString, "utf-8");
  } catch (e) {
    // normal in read-only serverless environment
  }

  // 2. Persist to Vercel Blob for backup sync
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await put(BLOB_CONTENT_FILENAME, jsonString, {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
      });
    } catch (blobErr) {
      console.warn("[BLOB BACKUP ERROR]:", blobErr);
    }
  }

  // 3. Revalidate frontend paths
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/services");
    revalidatePath("/equipment");
    revalidatePath("/gallery");
    revalidatePath("/videos");
    revalidatePath("/contact");
    revalidatePath("/quote");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    revalidatePath("/admin/services");
    revalidatePath("/admin/equipment");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/gallery");
    revalidatePath("/admin/bookings");
    revalidatePath("/admin/calendar");
    revalidatePath("/admin/quotations");
  } catch (e) {
    // normal outside request context
  }

  return true;
}

// ============================================================================
// SETTINGS
// ============================================================================

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const s = await prisma.siteSetting.findUnique({ where: { id: "default" } });
    if (s) {
      return {
        id: s.id,
        businessName: s.businessName,
        tagline: s.tagline,
        aboutShort: s.aboutShort,
        aboutStory: s.aboutStory,
        email: s.email,
        phone: s.phone,
        whatsappNumber: s.whatsappNumber,
        address: s.address,
        city: s.city,
        state: s.state,
        country: s.country,
        instagramUrl: s.instagramUrl,
        primaryColor: s.primaryColor,
        accentColor: s.accentColor,
        updatedAt: s.updatedAt.toISOString(),
      };
    }
  } catch (e) {
    console.warn("[PRISMA SETTINGS GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.settings;
}

export async function updateSiteSettings(partial: Partial<SiteSettings>): Promise<SiteSettings> {
  try {
    const updated = await prisma.siteSetting.upsert({
      where: { id: "default" },
      update: {
        ...(partial.businessName && { businessName: partial.businessName }),
        ...(partial.tagline && { tagline: partial.tagline }),
        ...(partial.aboutShort && { aboutShort: partial.aboutShort }),
        ...(partial.aboutStory && { aboutStory: partial.aboutStory }),
        ...(partial.email && { email: partial.email }),
        ...(partial.phone && { phone: partial.phone }),
        ...(partial.whatsappNumber && { whatsappNumber: partial.whatsappNumber }),
        ...(partial.address && { address: partial.address }),
        ...(partial.city && { city: partial.city }),
        ...(partial.state && { state: partial.state }),
        ...(partial.country && { country: partial.country }),
        ...(partial.instagramUrl && { instagramUrl: partial.instagramUrl }),
        ...(partial.primaryColor && { primaryColor: partial.primaryColor }),
        ...(partial.accentColor && { accentColor: partial.accentColor }),
      },
      create: {
        id: "default",
        businessName: partial.businessName || "UD Sounds",
        tagline: partial.tagline || "Tour-Grade Sound System Rentals & Church Audio Workshops in Nagaland",
        aboutShort: partial.aboutShort || "",
        aboutStory: partial.aboutStory || "",
        email: partial.email || "adityavermaweb93@gmail.com",
        phone: partial.phone || "+91 94360 12345",
        whatsappNumber: partial.whatsappNumber || "919436012345",
        address: partial.address || "Ward 5, Near Daily Market",
        city: partial.city || "Medziphema",
        state: partial.state || "Nagaland",
        country: partial.country || "India",
        instagramUrl: partial.instagramUrl || "https://instagram.com/ud_sounds",
        primaryColor: partial.primaryColor || "#d97706",
        accentColor: partial.accentColor || "#111827",
      },
    });

    const db = await getSiteDatabase();
    db.settings = {
      ...db.settings,
      ...partial,
      updatedAt: updated.updatedAt.toISOString(),
    };
    await saveSiteDatabase(db);

    return db.settings;
  } catch (e) {
    console.error("[SETTINGS UPDATE ERROR]:", e);
    const db = await getSiteDatabase();
    db.settings = { ...db.settings, ...partial, updatedAt: new Date().toISOString() };
    await saveSiteDatabase(db);
    return db.settings;
  }
}

// ============================================================================
// SERVICES
// ============================================================================

export async function getServices(): Promise<ServiceItem[]> {
  try {
    const list = await prisma.service.findMany({ orderBy: { displayOrder: "asc" } });
    if (list.length > 0) {
      return list.map((s) => ({
        id: s.id,
        title: s.title,
        slug: s.slug,
        shortDesc: s.shortDesc,
        fullDesc: s.fullDesc,
        features: s.features,
        imageUrl: s.imageUrl,
        displayOrder: s.displayOrder,
        isPublished: s.isPublished,
        createdAt: s.createdAt.toISOString(),
        updatedAt: s.updatedAt.toISOString(),
      }));
    }
  } catch (e) {
    console.warn("[PRISMA SERVICES GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.services;
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const all = await getServices();
  return all.find((s) => s.slug === slug) || null;
}

export async function createService(data: Omit<ServiceItem, "id" | "createdAt" | "updatedAt">): Promise<ServiceItem> {
  const created = await prisma.service.create({
    data: {
      title: data.title,
      slug: data.slug,
      shortDesc: data.shortDesc,
      fullDesc: data.fullDesc,
      features: data.features,
      imageUrl: data.imageUrl,
      displayOrder: data.displayOrder || 0,
      isPublished: data.isPublished !== false,
    },
  });

  const item: ServiceItem = {
    id: created.id,
    title: created.title,
    slug: created.slug,
    shortDesc: created.shortDesc,
    fullDesc: created.fullDesc,
    features: created.features,
    imageUrl: created.imageUrl,
    displayOrder: created.displayOrder,
    isPublished: created.isPublished,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  db.services.push(item);
  await saveSiteDatabase(db);
  return item;
}

export async function updateService(id: string, partial: Partial<ServiceItem>): Promise<ServiceItem | null> {
  const updated = await prisma.service.update({
    where: { id },
    data: {
      ...(partial.title && { title: partial.title }),
      ...(partial.slug && { slug: partial.slug }),
      ...(partial.shortDesc && { shortDesc: partial.shortDesc }),
      ...(partial.fullDesc && { fullDesc: partial.fullDesc }),
      ...(partial.features && { features: partial.features }),
      ...(partial.imageUrl && { imageUrl: partial.imageUrl }),
      ...(typeof partial.displayOrder === "number" && { displayOrder: partial.displayOrder }),
      ...(typeof partial.isPublished === "boolean" && { isPublished: partial.isPublished }),
    },
  });

  const item: ServiceItem = {
    id: updated.id,
    title: updated.title,
    slug: updated.slug,
    shortDesc: updated.shortDesc,
    fullDesc: updated.fullDesc,
    features: updated.features,
    imageUrl: updated.imageUrl,
    displayOrder: updated.displayOrder,
    isPublished: updated.isPublished,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  const idx = db.services.findIndex((s) => s.id === id);
  if (idx !== -1) {
    db.services[idx] = item;
  }
  await saveSiteDatabase(db);
  return item;
}

export async function deleteService(id: string): Promise<boolean> {
  await prisma.service.delete({ where: { id } });
  const db = await getSiteDatabase();
  db.services = db.services.filter((s) => s.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// ============================================================================
// EQUIPMENT & CATEGORIES
// ============================================================================

export async function getEquipmentCategories(): Promise<EquipmentCategoryItem[]> {
  try {
    const list = await prisma.equipmentCategory.findMany({
      include: {
        _count: { select: { equipment: true } },
      },
      orderBy: { displayOrder: "asc" },
    });
    return list.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      iconName: c.iconName,
      displayOrder: c.displayOrder,
      equipmentCount: c._count.equipment,
    }));
  } catch (e) {
    console.warn("[EQUIPMENT CATEGORIES FALLBACK]:", e);
    return [];
  }
}

export async function getEquipmentList(options?: {
  categoryId?: string;
  categorySlug?: string;
  featuredOnly?: boolean;
  status?: string;
}): Promise<EquipmentItem[]> {
  try {
    const where: any = {};
    if (options?.categoryId) where.categoryId = options.categoryId;
    if (options?.categorySlug) where.category = { slug: options.categorySlug };
    if (options?.featuredOnly) where.isFeatured = true;
    if (options?.status) where.status = options.status;

    const list = await prisma.equipment.findMany({
      where,
      include: { category: true },
      orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
    });

    return list.map((eq) => ({
      id: eq.id,
      name: eq.name,
      slug: eq.slug,
      brand: eq.brand,
      model: eq.model,
      categoryId: eq.categoryId,
      category: {
        id: eq.category.id,
        name: eq.category.name,
        slug: eq.category.slug,
        description: eq.category.description,
        iconName: eq.category.iconName,
        displayOrder: eq.category.displayOrder,
      },
      description: eq.description,
      specifications: eq.specifications,
      mainImage: eq.mainImage,
      additionalImages: eq.additionalImages,
      totalQuantity: eq.totalQuantity,
      availableQuantity: eq.availableQuantity,
      rentalPrice: eq.rentalPrice ? Number(eq.rentalPrice) : null,
      showPrice: eq.showPrice,
      status: eq.status,
      isFeatured: eq.isFeatured,
      displayOrder: eq.displayOrder,
      metaTitle: eq.metaTitle,
      metaDescription: eq.metaDescription,
      createdAt: eq.createdAt.toISOString(),
      updatedAt: eq.updatedAt.toISOString(),
    }));
  } catch (e) {
    console.warn("[EQUIPMENT LIST ERROR]:", e);
    return [];
  }
}

export async function getEquipmentBySlug(slug: string): Promise<EquipmentItem | null> {
  try {
    const eq = await prisma.equipment.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (!eq) return null;

    return {
      id: eq.id,
      name: eq.name,
      slug: eq.slug,
      brand: eq.brand,
      model: eq.model,
      categoryId: eq.categoryId,
      category: {
        id: eq.category.id,
        name: eq.category.name,
        slug: eq.category.slug,
        description: eq.category.description,
        iconName: eq.category.iconName,
        displayOrder: eq.category.displayOrder,
      },
      description: eq.description,
      specifications: eq.specifications,
      mainImage: eq.mainImage,
      additionalImages: eq.additionalImages,
      totalQuantity: eq.totalQuantity,
      availableQuantity: eq.availableQuantity,
      rentalPrice: eq.rentalPrice ? Number(eq.rentalPrice) : null,
      showPrice: eq.showPrice,
      status: eq.status,
      isFeatured: eq.isFeatured,
      displayOrder: eq.displayOrder,
      metaTitle: eq.metaTitle,
      metaDescription: eq.metaDescription,
      createdAt: eq.createdAt.toISOString(),
      updatedAt: eq.updatedAt.toISOString(),
    };
  } catch (e) {
    console.warn("[EQUIPMENT GET BY SLUG ERROR]:", e);
    return null;
  }
}

export async function createEquipment(data: {
  name: string;
  slug: string;
  brand: string;
  model?: string;
  categoryId: string;
  description: string;
  specifications?: string;
  mainImage: string;
  additionalImages?: string;
  totalQuantity: number;
  availableQuantity?: number;
  rentalPrice?: number;
  showPrice?: boolean;
  status?: string;
  isFeatured?: boolean;
  displayOrder?: number;
}): Promise<EquipmentItem> {
  const created = await prisma.equipment.create({
    data: {
      name: data.name,
      slug: data.slug,
      brand: data.brand,
      model: data.model || null,
      categoryId: data.categoryId,
      description: data.description,
      specifications: data.specifications || "[]",
      mainImage: data.mainImage,
      additionalImages: data.additionalImages || "[]",
      totalQuantity: data.totalQuantity,
      availableQuantity: data.availableQuantity ?? data.totalQuantity,
      rentalPrice: data.rentalPrice ? data.rentalPrice : null,
      showPrice: data.showPrice ?? false,
      status: data.status || "AVAILABLE",
      isFeatured: data.isFeatured ?? false,
      displayOrder: data.displayOrder || 0,
    },
    include: { category: true },
  });

  return {
    id: created.id,
    name: created.name,
    slug: created.slug,
    brand: created.brand,
    model: created.model,
    categoryId: created.categoryId,
    category: created.category,
    description: created.description,
    specifications: created.specifications,
    mainImage: created.mainImage,
    additionalImages: created.additionalImages,
    totalQuantity: created.totalQuantity,
    availableQuantity: created.availableQuantity,
    rentalPrice: created.rentalPrice ? Number(created.rentalPrice) : null,
    showPrice: created.showPrice,
    status: created.status,
    isFeatured: created.isFeatured,
    displayOrder: created.displayOrder,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };
}

export async function updateEquipment(id: string, partial: Partial<EquipmentItem>): Promise<EquipmentItem | null> {
  const updated = await prisma.equipment.update({
    where: { id },
    data: {
      ...(partial.name && { name: partial.name }),
      ...(partial.slug && { slug: partial.slug }),
      ...(partial.brand && { brand: partial.brand }),
      ...(partial.model !== undefined && { model: partial.model }),
      ...(partial.categoryId && { categoryId: partial.categoryId }),
      ...(partial.description && { description: partial.description }),
      ...(partial.specifications && { specifications: partial.specifications }),
      ...(partial.mainImage && { mainImage: partial.mainImage }),
      ...(partial.additionalImages && { additionalImages: partial.additionalImages }),
      ...(typeof partial.totalQuantity === "number" && { totalQuantity: partial.totalQuantity }),
      ...(typeof partial.availableQuantity === "number" && { availableQuantity: partial.availableQuantity }),
      ...(partial.rentalPrice !== undefined && { rentalPrice: partial.rentalPrice ? partial.rentalPrice : null }),
      ...(typeof partial.showPrice === "boolean" && { showPrice: partial.showPrice }),
      ...(partial.status && { status: partial.status }),
      ...(typeof partial.isFeatured === "boolean" && { isFeatured: partial.isFeatured }),
      ...(typeof partial.displayOrder === "number" && { displayOrder: partial.displayOrder }),
    },
    include: { category: true },
  });

  return {
    id: updated.id,
    name: updated.name,
    slug: updated.slug,
    brand: updated.brand,
    model: updated.model,
    categoryId: updated.categoryId,
    category: updated.category,
    description: updated.description,
    specifications: updated.specifications,
    mainImage: updated.mainImage,
    additionalImages: updated.additionalImages,
    totalQuantity: updated.totalQuantity,
    availableQuantity: updated.availableQuantity,
    rentalPrice: updated.rentalPrice ? Number(updated.rentalPrice) : null,
    showPrice: updated.showPrice,
    status: updated.status,
    isFeatured: updated.isFeatured,
    displayOrder: updated.displayOrder,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };
}

export async function deleteEquipment(id: string): Promise<boolean> {
  await prisma.equipment.delete({ where: { id } });
  return true;
}

// ============================================================================
// PROJECTS
// ============================================================================

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    const list = await prisma.project.findMany({ orderBy: { displayOrder: "asc" } });
    if (list.length > 0) {
      return list.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category,
        clientOrChurch: p.clientOrChurch,
        location: p.location,
        eventDate: p.eventDate,
        description: p.description,
        highlights: p.highlights,
        coverImage: p.coverImage,
        galleryImages: p.galleryImages,
        displayOrder: p.displayOrder,
        isPublished: p.isPublished,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }));
    }
  } catch (e) {
    console.warn("[PRISMA PROJECTS GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.projects;
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug) || null;
}

export async function createProject(data: Omit<ProjectItem, "id" | "createdAt" | "updatedAt">): Promise<ProjectItem> {
  const created = await prisma.project.create({
    data: {
      title: data.title,
      slug: data.slug,
      category: data.category,
      clientOrChurch: data.clientOrChurch || null,
      location: data.location,
      eventDate: data.eventDate || null,
      description: data.description,
      highlights: data.highlights,
      coverImage: data.coverImage,
      galleryImages: data.galleryImages,
      displayOrder: data.displayOrder || 0,
      isPublished: data.isPublished !== false,
    },
  });

  const item: ProjectItem = {
    id: created.id,
    title: created.title,
    slug: created.slug,
    category: created.category,
    clientOrChurch: created.clientOrChurch,
    location: created.location,
    eventDate: created.eventDate,
    description: created.description,
    highlights: created.highlights,
    coverImage: created.coverImage,
    galleryImages: created.galleryImages,
    displayOrder: created.displayOrder,
    isPublished: created.isPublished,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  db.projects.push(item);
  await saveSiteDatabase(db);
  return item;
}

export async function updateProject(id: string, partial: Partial<ProjectItem>): Promise<ProjectItem | null> {
  const updated = await prisma.project.update({
    where: { id },
    data: {
      ...(partial.title && { title: partial.title }),
      ...(partial.slug && { slug: partial.slug }),
      ...(partial.category && { category: partial.category }),
      ...(partial.clientOrChurch !== undefined && { clientOrChurch: partial.clientOrChurch }),
      ...(partial.location && { location: partial.location }),
      ...(partial.eventDate !== undefined && { eventDate: partial.eventDate }),
      ...(partial.description && { description: partial.description }),
      ...(partial.highlights && { highlights: partial.highlights }),
      ...(partial.coverImage && { coverImage: partial.coverImage }),
      ...(partial.galleryImages && { galleryImages: partial.galleryImages }),
      ...(typeof partial.displayOrder === "number" && { displayOrder: partial.displayOrder }),
      ...(typeof partial.isPublished === "boolean" && { isPublished: partial.isPublished }),
    },
  });

  const item: ProjectItem = {
    id: updated.id,
    title: updated.title,
    slug: updated.slug,
    category: updated.category,
    clientOrChurch: updated.clientOrChurch,
    location: updated.location,
    eventDate: updated.eventDate,
    description: updated.description,
    highlights: updated.highlights,
    coverImage: updated.coverImage,
    galleryImages: updated.galleryImages,
    displayOrder: updated.displayOrder,
    isPublished: updated.isPublished,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx !== -1) {
    db.projects[idx] = item;
  }
  await saveSiteDatabase(db);
  return item;
}

export async function deleteProject(id: string): Promise<boolean> {
  await prisma.project.delete({ where: { id } });
  const db = await getSiteDatabase();
  db.projects = db.projects.filter((p) => p.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// ============================================================================
// GALLERY & MEDIA
// ============================================================================

export async function getGalleryItems(): Promise<GalleryItem[]> {
  try {
    const list = await prisma.galleryItem.findMany({ orderBy: { displayOrder: "asc" } });
    if (list.length > 0) {
      return list.map((g) => ({
        id: g.id,
        title: g.title,
        category: g.category,
        caption: g.caption,
        imageUrl: g.imageUrl,
        thumbUrl: g.thumbUrl,
        sourcePostUrl: g.sourcePostUrl,
        displayOrder: g.displayOrder,
        isFeatured: g.isFeatured,
        isPublished: g.isPublished,
        createdAt: g.createdAt.toISOString(),
        updatedAt: g.updatedAt.toISOString(),
      }));
    }
  } catch (e) {
    console.warn("[PRISMA GALLERY GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.gallery;
}

export async function createGalleryItem(data: Omit<GalleryItem, "id" | "createdAt" | "updatedAt">): Promise<GalleryItem> {
  const created = await prisma.galleryItem.create({
    data: {
      title: data.title,
      category: data.category,
      caption: data.caption,
      imageUrl: data.imageUrl,
      thumbUrl: data.thumbUrl || null,
      sourcePostUrl: data.sourcePostUrl || null,
      displayOrder: data.displayOrder || 0,
      isFeatured: data.isFeatured ?? false,
      isPublished: data.isPublished !== false,
    },
  });

  const item: GalleryItem = {
    id: created.id,
    title: created.title,
    category: created.category,
    caption: created.caption,
    imageUrl: created.imageUrl,
    thumbUrl: created.thumbUrl,
    sourcePostUrl: created.sourcePostUrl,
    displayOrder: created.displayOrder,
    isFeatured: created.isFeatured,
    isPublished: created.isPublished,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  db.gallery.push(item);
  await saveSiteDatabase(db);
  return item;
}

export async function updateGalleryItem(id: string, partial: Partial<GalleryItem>): Promise<GalleryItem | null> {
  const updated = await prisma.galleryItem.update({
    where: { id },
    data: {
      ...(partial.title && { title: partial.title }),
      ...(partial.category && { category: partial.category }),
      ...(partial.caption && { caption: partial.caption }),
      ...(partial.imageUrl && { imageUrl: partial.imageUrl }),
      ...(partial.thumbUrl !== undefined && { thumbUrl: partial.thumbUrl }),
      ...(partial.sourcePostUrl !== undefined && { sourcePostUrl: partial.sourcePostUrl }),
      ...(typeof partial.displayOrder === "number" && { displayOrder: partial.displayOrder }),
      ...(typeof partial.isFeatured === "boolean" && { isFeatured: partial.isFeatured }),
      ...(typeof partial.isPublished === "boolean" && { isPublished: partial.isPublished }),
    },
  });

  const item: GalleryItem = {
    id: updated.id,
    title: updated.title,
    category: updated.category,
    caption: updated.caption,
    imageUrl: updated.imageUrl,
    thumbUrl: updated.thumbUrl,
    sourcePostUrl: updated.sourcePostUrl,
    displayOrder: updated.displayOrder,
    isFeatured: updated.isFeatured,
    isPublished: updated.isPublished,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  const idx = db.gallery.findIndex((g) => g.id === id);
  if (idx !== -1) {
    db.gallery[idx] = item;
  }
  await saveSiteDatabase(db);
  return item;
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  await prisma.galleryItem.delete({ where: { id } });
  const db = await getSiteDatabase();
  db.gallery = db.gallery.filter((g) => g.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// ============================================================================
// VIDEOS
// ============================================================================

export async function getVideos(): Promise<VideoItem[]> {
  try {
    const list = await prisma.video.findMany({ orderBy: { displayOrder: "asc" } });
    if (list.length > 0) {
      return list.map((v) => ({
        id: v.id,
        title: v.title,
        platform: v.platform,
        embedUrl: v.embedUrl,
        postUrl: v.postUrl,
        thumbnailUrl: v.thumbnailUrl,
        description: v.description,
        duration: v.duration,
        displayOrder: v.displayOrder,
        isPublished: v.isPublished,
        createdAt: v.createdAt.toISOString(),
        updatedAt: v.updatedAt.toISOString(),
      }));
    }
  } catch (e) {
    console.warn("[PRISMA VIDEOS GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.videos;
}

export async function createVideo(data: Omit<VideoItem, "id" | "createdAt" | "updatedAt">): Promise<VideoItem> {
  const created = await prisma.video.create({
    data: {
      title: data.title,
      platform: data.platform || "INSTAGRAM_REEL",
      embedUrl: data.embedUrl,
      postUrl: data.postUrl,
      thumbnailUrl: data.thumbnailUrl,
      description: data.description,
      duration: data.duration || null,
      displayOrder: data.displayOrder || 0,
      isPublished: data.isPublished !== false,
    },
  });

  const item: VideoItem = {
    id: created.id,
    title: created.title,
    platform: created.platform,
    embedUrl: created.embedUrl,
    postUrl: created.postUrl,
    thumbnailUrl: created.thumbnailUrl,
    description: created.description,
    duration: created.duration,
    displayOrder: created.displayOrder,
    isPublished: created.isPublished,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  db.videos.push(item);
  await saveSiteDatabase(db);
  return item;
}

export async function updateVideo(id: string, partial: Partial<VideoItem>): Promise<VideoItem | null> {
  const updated = await prisma.video.update({
    where: { id },
    data: {
      ...(partial.title && { title: partial.title }),
      ...(partial.platform && { platform: partial.platform }),
      ...(partial.embedUrl && { embedUrl: partial.embedUrl }),
      ...(partial.postUrl && { postUrl: partial.postUrl }),
      ...(partial.thumbnailUrl && { thumbnailUrl: partial.thumbnailUrl }),
      ...(partial.description && { description: partial.description }),
      ...(partial.duration !== undefined && { duration: partial.duration }),
      ...(typeof partial.displayOrder === "number" && { displayOrder: partial.displayOrder }),
      ...(typeof partial.isPublished === "boolean" && { isPublished: partial.isPublished }),
    },
  });

  const item: VideoItem = {
    id: updated.id,
    title: updated.title,
    platform: updated.platform,
    embedUrl: updated.embedUrl,
    postUrl: updated.postUrl,
    thumbnailUrl: updated.thumbnailUrl,
    description: updated.description,
    duration: updated.duration,
    displayOrder: updated.displayOrder,
    isPublished: updated.isPublished,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };

  const db = await getSiteDatabase();
  const idx = db.videos.findIndex((v) => v.id === id);
  if (idx !== -1) {
    db.videos[idx] = item;
  }
  await saveSiteDatabase(db);
  return item;
}

export async function deleteVideo(id: string): Promise<boolean> {
  await prisma.video.delete({ where: { id } });
  const db = await getSiteDatabase();
  db.videos = db.videos.filter((v) => v.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// ============================================================================
// BOOKINGS & INQUIRIES
// ============================================================================

export async function getBookings(options?: { status?: string }): Promise<EnquiryItem[]> {
  try {
    const list = await prisma.booking.findMany({
      where: options?.status ? { status: options.status } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return list.map((b) => ({
      id: b.id,
      referenceNumber: b.referenceNumber,
      fullName: b.fullName,
      email: b.email,
      phone: b.phone,
      serviceType: b.serviceType,
      eventDate: b.eventDate,
      startTime: b.startTime,
      endTime: b.endTime,
      eventLocation: b.venue,
      venue: b.venue,
      city: b.city,
      estimatedAudience: b.estimatedAudience,
      estimatedBudget: b.estimatedBudget,
      message: b.message,
      status: b.status,
      adminNotes: b.adminNotes,
      assignedAdminId: b.assignedAdminId,
      ipAddress: b.ipAddress,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
    }));
  } catch (e) {
    console.warn("[PRISMA BOOKINGS GET FALLBACK]:", e);
  }
  const db = await getSiteDatabase();
  return db.enquiries;
}

export async function getBookingById(id: string): Promise<EnquiryItem | null> {
  try {
    const b = await prisma.booking.findUnique({
      where: { id },
      include: {
        customer: true,
        assignedAdmin: true,
        equipmentItems: { include: { equipment: true } },
        quotations: true,
      },
    });
    if (!b) return null;

    return {
      id: b.id,
      referenceNumber: b.referenceNumber,
      fullName: b.fullName,
      email: b.email,
      phone: b.phone,
      serviceType: b.serviceType,
      eventDate: b.eventDate,
      startTime: b.startTime,
      endTime: b.endTime,
      eventLocation: b.venue,
      venue: b.venue,
      city: b.city,
      estimatedAudience: b.estimatedAudience,
      estimatedBudget: b.estimatedBudget,
      message: b.message,
      status: b.status,
      adminNotes: b.adminNotes,
      assignedAdminId: b.assignedAdminId,
      ipAddress: b.ipAddress,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
    };
  } catch (e) {
    const db = await getSiteDatabase();
    return db.enquiries.find((enq) => enq.id === id) || null;
  }
}

export async function createBooking(data: {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  venue?: string | null;
  eventLocation?: string | null;
  city?: string | null;
  estimatedAudience?: string | null;
  estimatedBudget?: string | null;
  message: string;
  status?: string;
  ipAddress?: string | null;
}): Promise<EnquiryItem> {
  const referenceNumber = `UDS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const effectiveVenue = data.venue || data.eventLocation || null;

  try {
    // 1. Create or link customer record
    let customer = await prisma.customer.findUnique({ where: { phone: data.phone } });
    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          fullName: data.fullName,
          phone: data.phone,
          email: data.email || null,
          city: data.city || "Dimapur",
        },
      });
    }

    // 2. Create booking
    const created = await prisma.booking.create({
      data: {
        referenceNumber,
        customerId: customer.id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        serviceType: data.serviceType,
        eventDate: data.eventDate || null,
        startTime: data.startTime || null,
        endTime: data.endTime || null,
        venue: effectiveVenue,
        city: data.city || "Dimapur",
        estimatedAudience: data.estimatedAudience || null,
        estimatedBudget: data.estimatedBudget || null,
        message: data.message,
        status: data.status || "NEW",
        ipAddress: data.ipAddress || null,
      },
    });

    const item: EnquiryItem = {
      id: created.id,
      referenceNumber: created.referenceNumber,
      fullName: created.fullName,
      email: created.email,
      phone: created.phone,
      serviceType: created.serviceType,
      eventDate: created.eventDate,
      startTime: created.startTime,
      endTime: created.endTime,
      eventLocation: created.venue,
      venue: created.venue,
      city: created.city,
      estimatedAudience: created.estimatedAudience,
      estimatedBudget: created.estimatedBudget,
      message: created.message,
      status: created.status,
      adminNotes: created.adminNotes,
      ipAddress: created.ipAddress,
      createdAt: created.createdAt.toISOString(),
      updatedAt: created.updatedAt.toISOString(),
    };

    const db = await getSiteDatabase();
    db.enquiries.unshift(item);
    await saveSiteDatabase(db);
    return item;
  } catch (e) {
    console.error("[PRISMA BOOKING CREATE ERROR]:", e);
    const item: EnquiryItem = {
      id: `enq-${Date.now()}`,
      referenceNumber,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      serviceType: data.serviceType,
      eventDate: data.eventDate,
      eventLocation: data.venue,
      venue: data.venue,
      city: data.city || "Dimapur",
      estimatedAudience: data.estimatedAudience,
      estimatedBudget: data.estimatedBudget,
      message: data.message,
      status: "NEW",
      createdAt: new Date().toISOString(),
    };
    const db = await getSiteDatabase();
    db.enquiries.unshift(item);
    await saveSiteDatabase(db);
    return item;
  }
}

export async function updateBooking(id: string, partial: Partial<EnquiryItem>): Promise<EnquiryItem | null> {
  try {
    const updated = await prisma.booking.update({
      where: { id },
      data: {
        ...(partial.status && { status: partial.status }),
        ...(partial.adminNotes !== undefined && { adminNotes: partial.adminNotes }),
        ...(partial.assignedAdminId !== undefined && { assignedAdminId: partial.assignedAdminId }),
        ...(partial.eventDate !== undefined && { eventDate: partial.eventDate }),
        ...(partial.venue !== undefined && { venue: partial.venue }),
        ...(partial.estimatedBudget !== undefined && { estimatedBudget: partial.estimatedBudget }),
      },
    });

    const item: EnquiryItem = {
      id: updated.id,
      referenceNumber: updated.referenceNumber,
      fullName: updated.fullName,
      email: updated.email,
      phone: updated.phone,
      serviceType: updated.serviceType,
      eventDate: updated.eventDate,
      startTime: updated.startTime,
      endTime: updated.endTime,
      eventLocation: updated.venue,
      venue: updated.venue,
      city: updated.city,
      estimatedAudience: updated.estimatedAudience,
      estimatedBudget: updated.estimatedBudget,
      message: updated.message,
      status: updated.status,
      adminNotes: updated.adminNotes,
      assignedAdminId: updated.assignedAdminId,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };

    const db = await getSiteDatabase();
    const idx = db.enquiries.findIndex((e) => e.id === id);
    if (idx !== -1) {
      db.enquiries[idx] = item;
    }
    await saveSiteDatabase(db);
    return item;
  } catch (e) {
    const db = await getSiteDatabase();
    const idx = db.enquiries.findIndex((e) => e.id === id);
    if (idx !== -1) {
      db.enquiries[idx] = { ...db.enquiries[idx], ...partial };
      await saveSiteDatabase(db);
      return db.enquiries[idx];
    }
    return null;
  }
}

export async function deleteBooking(id: string): Promise<boolean> {
  try {
    await prisma.booking.delete({ where: { id } });
  } catch (e) {
    // ignore
  }
  const db = await getSiteDatabase();
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  await saveSiteDatabase(db);
  return true;
}

// ============================================================================
// CUSTOMERS MANAGEMENT
// ============================================================================

export async function getCustomers(): Promise<CustomerItem[]> {
  try {
    const list = await prisma.customer.findMany({
      include: {
        _count: {
          select: {
            bookings: true,
            quotations: true,
            invoices: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return list.map((c) => ({
      id: c.id,
      fullName: c.fullName,
      email: c.email,
      phone: c.phone,
      whatsappNumber: c.whatsappNumber || c.phone,
      organization: c.organization,
      address: c.address,
      city: c.city,
      state: c.state,
      notes: c.notes,
      totalBookings: c._count.bookings,
      totalQuotations: c._count.quotations,
      totalInvoices: c._count.invoices,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    }));
  } catch (e) {
    console.error("Failed to get customers:", e);
    return [];
  }
}

export async function getCustomerById(id: string) {
  try {
    const customer = await prisma.customer.findUnique({
      where: { id },
      include: {
        bookings: { orderBy: { createdAt: "desc" } },
        quotations: { include: { items: true }, orderBy: { createdAt: "desc" } },
        invoices: { orderBy: { createdAt: "desc" } },
      },
    });
    return customer;
  } catch (e) {
    return null;
  }
}

export async function updateCustomer(
  id: string,
  data: {
    fullName?: string;
    email?: string | null;
    phone?: string;
    whatsappNumber?: string | null;
    organization?: string | null;
    address?: string | null;
    city?: string | null;
    state?: string | null;
    notes?: string | null;
  }
) {
  try {
    const updated = await prisma.customer.update({
      where: { id },
      data,
    });
    return updated;
  } catch (e) {
    console.error("Failed to update customer:", e);
    return null;
  }
}

export async function deleteCustomer(id: string): Promise<boolean> {
  try {
    await prisma.customer.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

// ============================================================================
// CALENDAR, ALLOCATIONS & BLOCKED DATES
// ============================================================================

export async function getBlockedDates(): Promise<BlockedDateItem[]> {
  try {
    const list = await prisma.blockedDate.findMany({
      orderBy: { startDate: "asc" },
    });
    return list.map((b) => ({
      id: b.id,
      startDate: b.startDate.toISOString(),
      endDate: b.endDate.toISOString(),
      reason: b.reason,
      equipmentId: b.equipmentId,
      isFullBlock: b.isFullBlock,
      createdAt: b.createdAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function createBlockedDate(data: {
  startDate: string;
  endDate: string;
  reason: string;
  equipmentId?: string | null;
  isFullBlock?: boolean;
}): Promise<BlockedDateItem> {
  const created = await prisma.blockedDate.create({
    data: {
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
      reason: data.reason,
      equipmentId: data.equipmentId || null,
      isFullBlock: data.isFullBlock ?? false,
    },
  });

  return {
    id: created.id,
    startDate: created.startDate.toISOString(),
    endDate: created.endDate.toISOString(),
    reason: created.reason,
    equipmentId: created.equipmentId,
    isFullBlock: created.isFullBlock,
    createdAt: created.createdAt.toISOString(),
  };
}

export async function deleteBlockedDate(id: string): Promise<boolean> {
  await prisma.blockedDate.delete({ where: { id } });
  return true;
}

export async function checkEquipmentAvailability(equipmentId: string, eventDate: string, quantityNeeded: number = 1): Promise<{ available: boolean; conflictReason?: string }> {
  try {
    const targetDate = new Date(eventDate);
    const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999));

    // 1. Check if dates are blocked
    const blocked = await prisma.blockedDate.findFirst({
      where: {
        OR: [
          { isFullBlock: true },
          { equipmentId: equipmentId },
        ],
        startDate: { lte: endOfDay },
        endDate: { gte: startOfDay },
      },
    });

    if (blocked) {
      return { available: false, conflictReason: `Date is blocked: ${blocked.reason}` };
    }

    // 2. Check allocated equipment quantity on that date
    const equipment = await prisma.equipment.findUnique({ where: { id: equipmentId } });
    if (!equipment) return { available: false, conflictReason: "Equipment not found" };

    const allocations = await prisma.equipmentAllocation.findMany({
      where: {
        equipmentId,
        status: { in: ["CONFIRMED", "PENDING"] },
        startDate: { lte: endOfDay },
        endDate: { gte: startOfDay },
      },
    });

    const totalAllocated = allocations.reduce((sum, a) => sum + a.quantity, 0);
    const remaining = equipment.totalQuantity - totalAllocated;

    if (remaining < quantityNeeded) {
      return {
        available: false,
        conflictReason: `Only ${remaining} unit(s) available on this date (${totalAllocated} already reserved for other events).`,
      };
    }

    return { available: true };
  } catch (e) {
    return { available: true };
  }
}

// ============================================================================
// QUOTATIONS & INVOICES
// ============================================================================

export async function getQuotations(): Promise<QuotationRecord[]> {
  try {
    const list = await prisma.quotation.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return list.map((q) => ({
      id: q.id,
      quotationNumber: q.quotationNumber,
      bookingId: q.bookingId,
      customerId: q.customerId,
      clientName: q.clientName,
      clientPhone: q.clientPhone,
      clientEmail: q.clientEmail,
      eventName: q.eventName,
      eventDate: q.eventDate,
      eventVenue: q.eventVenue,
      status: q.status,
      subtotal: Number(q.subtotal),
      discount: Number(q.discount),
      transportFee: Number(q.transportFee),
      technicianFee: Number(q.technicianFee),
      taxRate: Number(q.taxRate),
      taxAmount: Number(q.taxAmount),
      totalAmount: Number(q.totalAmount),
      validUntil: q.validUntil?.toISOString() || null,
      terms: q.terms,
      notes: q.notes,
      pdfUrl: q.pdfUrl,
      items: q.items.map((i) => ({
        id: i.id,
        itemType: i.itemType,
        description: i.description,
        quantity: i.quantity,
        unitPrice: Number(i.unitPrice),
        totalPrice: Number(i.totalPrice),
      })),
      createdAt: q.createdAt.toISOString(),
      updatedAt: q.updatedAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function createQuotation(data: {
  bookingId?: string | null;
  customerId?: string | null;
  clientName: string;
  clientPhone: string;
  clientEmail?: string | null;
  eventName?: string | null;
  eventDate?: string | null;
  eventVenue?: string | null;
  subtotal: number;
  discount?: number;
  transportFee?: number;
  technicianFee?: number;
  taxRate?: number;
  terms?: string | null;
  notes?: string | null;
  items: Array<{
    itemType: string;
    description: string;
    quantity: number;
    unitPrice: number;
  }>;
}): Promise<QuotationRecord> {
  const quotationNumber = `QUO-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

  const discount = data.discount || 0;
  const transport = data.transportFee || 0;
  const tech = data.technicianFee || 0;
  const taxable = data.subtotal - discount + transport + tech;
  const taxRate = data.taxRate || 0;
  const taxAmount = (taxable * taxRate) / 100;
  const totalAmount = taxable + taxAmount;

  const validUntil = new Date();
  validUntil.setDate(validUntil.getDate() + 14); // 14-day validity

  const created = await prisma.quotation.create({
    data: {
      quotationNumber,
      bookingId: data.bookingId || null,
      customerId: data.customerId || null,
      clientName: data.clientName,
      clientPhone: data.clientPhone,
      clientEmail: data.clientEmail || null,
      eventName: data.eventName || null,
      eventDate: data.eventDate || null,
      eventVenue: data.eventVenue || null,
      status: "DRAFT",
      subtotal: data.subtotal,
      discount,
      transportFee: transport,
      technicianFee: tech,
      taxRate,
      taxAmount,
      totalAmount,
      validUntil,
      terms: data.terms || "1. 50% advance upon booking confirmation. Balance upon soundcheck.\n2. Power supply / generator connection must be provided by event organizers.\n3. Safe storage and security required for outdoor overnight setups.",
      notes: data.notes || null,
      items: {
        create: data.items.map((i) => ({
          itemType: i.itemType,
          description: i.description,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          totalPrice: i.quantity * i.unitPrice,
        })),
      },
    },
    include: { items: true },
  });

  return {
    id: created.id,
    quotationNumber: created.quotationNumber,
    bookingId: created.bookingId,
    customerId: created.customerId,
    clientName: created.clientName,
    clientPhone: created.clientPhone,
    clientEmail: created.clientEmail,
    eventName: created.eventName,
    eventDate: created.eventDate,
    eventVenue: created.eventVenue,
    status: created.status,
    subtotal: Number(created.subtotal),
    discount: Number(created.discount),
    transportFee: Number(created.transportFee),
    technicianFee: Number(created.technicianFee),
    taxRate: Number(created.taxRate),
    taxAmount: Number(created.taxAmount),
    totalAmount: Number(created.totalAmount),
    validUntil: created.validUntil?.toISOString() || null,
    terms: created.terms,
    notes: created.notes,
    pdfUrl: created.pdfUrl,
    items: created.items.map((i) => ({
      id: i.id,
      itemType: i.itemType,
      description: i.description,
      quantity: i.quantity,
      unitPrice: Number(i.unitPrice),
      totalPrice: Number(i.totalPrice),
    })),
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };
}

export async function updateQuotationStatus(id: string, status: string, notes?: string): Promise<boolean> {
  try {
    await prisma.quotation.update({
      where: { id },
      data: {
        status,
        ...(notes !== undefined && { notes }),
      },
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function deleteQuotation(id: string): Promise<boolean> {
  try {
    await prisma.quotation.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

export async function getInvoices(): Promise<InvoiceRecord[]> {
  try {
    const list = await prisma.invoice.findMany({
      orderBy: { createdAt: "desc" },
    });
    return list.map((inv) => ({
      id: inv.id,
      invoiceNumber: inv.invoiceNumber,
      quotationId: inv.quotationId,
      bookingId: inv.bookingId,
      customerId: inv.customerId,
      clientName: inv.clientName,
      clientPhone: inv.clientPhone,
      clientEmail: inv.clientEmail,
      totalAmount: Number(inv.totalAmount),
      amountPaid: Number(inv.amountPaid),
      balanceDue: Number(inv.balanceDue),
      status: inv.status,
      dueDate: inv.dueDate?.toISOString() || null,
      paymentDate: inv.paymentDate?.toISOString() || null,
      paymentMethod: inv.paymentMethod,
      notes: inv.notes,
      pdfUrl: inv.pdfUrl,
      createdAt: inv.createdAt.toISOString(),
      updatedAt: inv.updatedAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function createInvoice(data: {
  quotationId?: string | null;
  bookingId?: string | null;
  customerId?: string | null;
  clientName: string;
  clientPhone: string;
  clientEmail?: string | null;
  totalAmount: number;
  amountPaid?: number;
  dueDate?: string | null;
  paymentMethod?: string | null;
  notes?: string | null;
}): Promise<InvoiceRecord> {
  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  const amountPaid = data.amountPaid || 0;
  const balanceDue = data.totalAmount - amountPaid;
  const status = balanceDue <= 0 ? "PAID" : amountPaid > 0 ? "PARTIALLY_PAID" : "PENDING";

  const created = await prisma.invoice.create({
    data: {
      invoiceNumber,
      quotationId: data.quotationId || null,
      bookingId: data.bookingId || null,
      customerId: data.customerId || null,
      clientName: data.clientName,
      clientPhone: data.clientPhone,
      clientEmail: data.clientEmail || null,
      totalAmount: data.totalAmount,
      amountPaid,
      balanceDue,
      status,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      paymentMethod: data.paymentMethod || null,
      notes: data.notes || null,
    },
  });

  return {
    id: created.id,
    invoiceNumber: created.invoiceNumber,
    quotationId: created.quotationId,
    bookingId: created.bookingId,
    customerId: created.customerId,
    clientName: created.clientName,
    clientPhone: created.clientPhone,
    clientEmail: created.clientEmail,
    totalAmount: Number(created.totalAmount),
    amountPaid: Number(created.amountPaid),
    balanceDue: Number(created.balanceDue),
    status: created.status,
    dueDate: created.dueDate?.toISOString() || null,
    paymentDate: created.paymentDate?.toISOString() || null,
    paymentMethod: created.paymentMethod,
    notes: created.notes,
    pdfUrl: created.pdfUrl,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };
}

export async function updateInvoicePayment(
  id: string,
  amountPaid: number,
  paymentMethod?: string,
  notes?: string
): Promise<boolean> {
  try {
    const inv = await prisma.invoice.findUnique({ where: { id } });
    if (!inv) return false;

    const total = Number(inv.totalAmount);
    const balanceDue = total - amountPaid;
    const status = balanceDue <= 0 ? "PAID" : amountPaid > 0 ? "PARTIALLY_PAID" : "PENDING";

    await prisma.invoice.update({
      where: { id },
      data: {
        amountPaid,
        balanceDue,
        status,
        ...(paymentMethod && { paymentMethod }),
        ...(notes !== undefined && { notes }),
        paymentDate: amountPaid > 0 ? new Date() : null,
      },
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function deleteInvoice(id: string): Promise<boolean> {
  try {
    await prisma.invoice.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

// ============================================================================
// TESTIMONIALS & FAQS
// ============================================================================

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    const list = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
    });
    return list.map((t) => ({
      id: t.id,
      clientName: t.clientName,
      organization: t.organization,
      role: t.role,
      content: t.content,
      rating: t.rating,
      avatarUrl: t.avatarUrl,
      isVerified: t.isVerified,
      isPublished: t.isPublished,
      displayOrder: t.displayOrder,
      createdAt: t.createdAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function getAllTestimonialsAdmin(): Promise<TestimonialItem[]> {
  try {
    const list = await prisma.testimonial.findMany({
      orderBy: { displayOrder: "asc" },
    });
    return list.map((t) => ({
      id: t.id,
      clientName: t.clientName,
      organization: t.organization,
      role: t.role,
      content: t.content,
      rating: t.rating,
      avatarUrl: t.avatarUrl,
      isVerified: t.isVerified,
      isPublished: t.isPublished,
      displayOrder: t.displayOrder,
      createdAt: t.createdAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function createTestimonial(data: {
  clientName: string;
  organization?: string | null;
  role?: string | null;
  content: string;
  rating?: number;
  avatarUrl?: string | null;
  isVerified?: boolean;
  isPublished?: boolean;
  displayOrder?: number;
}): Promise<TestimonialItem> {
  const created = await prisma.testimonial.create({
    data: {
      clientName: data.clientName,
      organization: data.organization || null,
      role: data.role || null,
      content: data.content,
      rating: data.rating ?? 5,
      avatarUrl: data.avatarUrl || null,
      isVerified: data.isVerified ?? true,
      isPublished: data.isPublished ?? true,
      displayOrder: data.displayOrder ?? 0,
    },
  });

  return {
    id: created.id,
    clientName: created.clientName,
    organization: created.organization,
    role: created.role,
    content: created.content,
    rating: created.rating,
    avatarUrl: created.avatarUrl,
    isVerified: created.isVerified,
    isPublished: created.isPublished,
    displayOrder: created.displayOrder,
    createdAt: created.createdAt.toISOString(),
  };
}

export async function updateTestimonial(id: string, data: Partial<TestimonialItem>): Promise<boolean> {
  try {
    await prisma.testimonial.update({
      where: { id },
      data: {
        ...(data.clientName && { clientName: data.clientName }),
        ...(data.organization !== undefined && { organization: data.organization }),
        ...(data.role !== undefined && { role: data.role }),
        ...(data.content !== undefined && { content: data.content }),
        ...(data.rating !== undefined && { rating: data.rating }),
        ...(data.isVerified !== undefined && { isVerified: data.isVerified }),
        ...(data.isPublished !== undefined && { isPublished: data.isPublished }),
        ...(data.displayOrder !== undefined && { displayOrder: data.displayOrder }),
      },
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  try {
    await prisma.testimonial.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

export async function getFaqs(category?: string): Promise<FaqItem[]> {
  try {
    const list = await prisma.fAQ.findMany({
      where: {
        isPublished: true,
        ...(category ? { category } : {}),
      },
      orderBy: { displayOrder: "asc" },
    });
    return list.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.answer,
      category: f.category,
      displayOrder: f.displayOrder,
      isPublished: f.isPublished,
    }));
  } catch (e) {
    return [];
  }
}

export async function getAllFaqsAdmin(): Promise<FaqItem[]> {
  try {
    const list = await prisma.fAQ.findMany({
      orderBy: { displayOrder: "asc" },
    });
    return list.map((f) => ({
      id: f.id,
      question: f.question,
      answer: f.answer,
      category: f.category,
      displayOrder: f.displayOrder,
      isPublished: f.isPublished,
    }));
  } catch (e) {
    return [];
  }
}

export async function createFaq(data: {
  question: string;
  answer: string;
  category?: string;
  displayOrder?: number;
  isPublished?: boolean;
}): Promise<FaqItem> {
  const created = await prisma.fAQ.create({
    data: {
      question: data.question,
      answer: data.answer,
      category: data.category || "General",
      displayOrder: data.displayOrder ?? 0,
      isPublished: data.isPublished ?? true,
    },
  });

  return {
    id: created.id,
    question: created.question,
    answer: created.answer,
    category: created.category,
    displayOrder: created.displayOrder,
    isPublished: created.isPublished,
  };
}

export async function updateFaq(id: string, data: Partial<FaqItem>): Promise<boolean> {
  try {
    await prisma.fAQ.update({
      where: { id },
      data: {
        ...(data.question && { question: data.question }),
        ...(data.answer && { answer: data.answer }),
        ...(data.category && { category: data.category }),
        ...(data.displayOrder !== undefined && { displayOrder: data.displayOrder }),
        ...(data.isPublished !== undefined && { isPublished: data.isPublished }),
      },
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function deleteFaq(id: string): Promise<boolean> {
  try {
    await prisma.fAQ.delete({ where: { id } });
    return true;
  } catch (e) {
    return false;
  }
}

export async function getSeoMetadataList() {
  try {
    const list = await prisma.seoMetadata.findMany({
      orderBy: { pageKey: "asc" },
    });
    return list.map((s) => ({
      id: s.id,
      pageKey: s.pageKey,
      metaTitle: s.metaTitle,
      metaDescription: s.metaDescription,
      ogImage: s.ogImage,
      canonicalUrl: s.canonicalUrl,
      keywords: s.keywords,
      updatedAt: s.updatedAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

export async function updateSeoMetadata(pageKey: string, data: {
  metaTitle: string;
  metaDescription: string;
  ogImage?: string | null;
  canonicalUrl?: string | null;
  keywords?: string | null;
}) {
  const updated = await prisma.seoMetadata.upsert({
    where: { pageKey },
    update: {
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      ...(data.ogImage !== undefined && { ogImage: data.ogImage }),
      ...(data.canonicalUrl !== undefined && { canonicalUrl: data.canonicalUrl }),
      ...(data.keywords !== undefined && { keywords: data.keywords }),
    },
    create: {
      pageKey,
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      ogImage: data.ogImage || null,
      canonicalUrl: data.canonicalUrl || null,
      keywords: data.keywords || null,
    },
  });

  return updated;
}

export async function getAdminUsers() {
  try {
    const list = await prisma.adminUser.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLogin: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return list.map((a) => ({
      id: a.id,
      username: a.username,
      email: a.email,
      name: a.name,
      role: a.role,
      isActive: a.isActive,
      lastLoginAt: a.lastLogin?.toISOString() || null,
      createdAt: a.createdAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}

// ============================================================================
// CMS PAGE CONTENT
// ============================================================================

export async function getPageContent(pageKey: string): Promise<PageContentItem | null> {
  try {
    const pc = await prisma.pageContent.findUnique({ where: { pageKey } });
    if (!pc) return null;
    return {
      id: pc.id,
      pageKey: pc.pageKey,
      headline: pc.headline,
      subheadline: pc.subheadline,
      bodyText: pc.bodyText,
      ctaText: pc.ctaText,
      ctaLink: pc.ctaLink,
      mediaUrl: pc.mediaUrl,
      updatedAt: pc.updatedAt.toISOString(),
    };
  } catch (e) {
    return null;
  }
}

export async function updatePageContent(pageKey: string, data: Partial<PageContentItem>): Promise<PageContentItem> {
  const updated = await prisma.pageContent.upsert({
    where: { pageKey },
    update: {
      ...(data.headline && { headline: data.headline }),
      ...(data.subheadline !== undefined && { subheadline: data.subheadline }),
      ...(data.bodyText !== undefined && { bodyText: data.bodyText }),
      ...(data.ctaText !== undefined && { ctaText: data.ctaText }),
      ...(data.ctaLink !== undefined && { ctaLink: data.ctaLink }),
      ...(data.mediaUrl !== undefined && { mediaUrl: data.mediaUrl }),
    },
    create: {
      pageKey,
      headline: data.headline || "",
      subheadline: data.subheadline || null,
      bodyText: data.bodyText || null,
      ctaText: data.ctaText || null,
      ctaLink: data.ctaLink || null,
      mediaUrl: data.mediaUrl || null,
    },
  });

  return {
    id: updated.id,
    pageKey: updated.pageKey,
    headline: updated.headline,
    subheadline: updated.subheadline,
    bodyText: updated.bodyText,
    ctaText: updated.ctaText,
    ctaLink: updated.ctaLink,
    mediaUrl: updated.mediaUrl,
    updatedAt: updated.updatedAt.toISOString(),
  };
}

// ============================================================================
// ACTIVITY LOGGING
// ============================================================================

export async function logActivity(data: {
  adminId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  description: string;
  ipAddress?: string | null;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        adminId: data.adminId || null,
        action: data.action,
        entity: data.entity,
        entityId: data.entityId || null,
        description: data.description,
        ipAddress: data.ipAddress || null,
      },
    });
  } catch (e) {
    // ignore activity logging failure
  }
}

export async function getActivityLogs(limit: number = 30): Promise<ActivityLogItem[]> {
  try {
    const list = await prisma.activityLog.findMany({
      take: limit,
      include: { admin: true },
      orderBy: { createdAt: "desc" },
    });
    return list.map((a) => ({
      id: a.id,
      adminId: a.adminId,
      adminName: a.admin?.name || a.admin?.username || "Admin",
      action: a.action,
      entity: a.entity,
      entityId: a.entityId,
      description: a.description,
      ipAddress: a.ipAddress,
      createdAt: a.createdAt.toISOString(),
    }));
  } catch (e) {
    return [];
  }
}
