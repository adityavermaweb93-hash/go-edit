import { z } from "zod";

export const EnquirySchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  email: z.string().email("Please provide a valid email address"),
  phone: z.string().min(7, "Please provide a valid phone or WhatsApp number").max(20),
  serviceType: z.string().min(2, "Please select an event or service type"),
  eventDate: z.string().optional().nullable(),
  startTime: z.string().optional().nullable(),
  endTime: z.string().optional().nullable(),
  eventLocation: z.string().max(150).optional().nullable(),
  venue: z.string().max(150).optional().nullable(),
  city: z.string().max(100).optional().nullable(),
  estimatedAudience: z.string().max(100).optional().nullable(),
  estimatedBudget: z.string().max(100).optional().nullable(),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the privacy and booking terms to submit",
  }),
  // Honeypot field for anti-spam bots
  website_honeypot: z.string().optional(),
});

export const AdminLoginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const ServiceSchema = z.object({
  title: z.string().min(2, "Title is required").max(120),
  slug: z.string().min(2, "Slug is required").max(120),
  shortDesc: z.string().min(10, "Short description required").max(250),
  fullDesc: z.string().min(20, "Full description required"),
  features: z.array(z.string()).default([]),
  imageUrl: z.string().min(1, "Image URL or path is required"),
  displayOrder: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const GalleryItemSchema = z.object({
  title: z.string().min(2, "Title is required").max(120),
  category: z.string().min(2, "Category is required"),
  caption: z.string().min(5, "Caption is required"),
  imageUrl: z.string().min(1, "Image URL is required"),
  thumbUrl: z.string().optional().nullable(),
  sourcePostUrl: z.string().url("Must be a valid URL").optional().nullable().or(z.literal("")),
  displayOrder: z.number().int().default(0),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export const ProjectSchema = z.object({
  title: z.string().min(2, "Title is required").max(150),
  slug: z.string().min(2, "Slug is required").max(150),
  category: z.string().min(2, "Category is required"),
  clientOrChurch: z.string().optional().nullable(),
  location: z.string().min(2, "Location is required"),
  eventDate: z.string().optional().nullable(),
  description: z.string().min(20, "Description is required"),
  highlights: z.array(z.string()).default([]),
  coverImage: z.string().min(1, "Cover image is required"),
  galleryImages: z.array(z.string()).default([]),
  displayOrder: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const VideoSchema = z.object({
  title: z.string().min(2, "Title is required").max(150),
  platform: z.enum(["INSTAGRAM_REEL", "YOUTUBE"]).default("INSTAGRAM_REEL"),
  embedUrl: z.string().min(1, "Embed URL is required"),
  postUrl: z.string().url("Valid URL required"),
  thumbnailUrl: z.string().min(1, "Thumbnail URL is required"),
  description: z.string().min(10, "Description is required"),
  duration: z.string().optional().nullable(),
  displayOrder: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const SiteSettingsSchema = z.object({
  businessName: z.string().min(2),
  tagline: z.string().min(5),
  aboutShort: z.string().min(20),
  aboutStory: z.string().min(50),
  email: z.string().email(),
  phone: z.string().min(7),
  whatsappNumber: z.string().min(7),
  address: z.string().min(2),
  city: z.string().min(2),
  state: z.string().min(2),
  country: z.string().min(2),
  instagramUrl: z.string().url(),
  primaryColor: z.string().default("#f59e0b"),
  accentColor: z.string().default("#f59e0b"),
});
