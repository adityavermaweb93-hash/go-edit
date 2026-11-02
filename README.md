# UD Sounds — Premium Business Website & Management Portal

A full-stack, production-ready website built for **UD Sounds**, based on their official Instagram brand identity (`@ud_sounds`), verified service offerings, and authentic live event photography.

---

## 🎵 About UD Sounds

- **Official Instagram**: [@ud_sounds](https://www.instagram.com/ud_sounds/)
- **Core Specializations**:
  1. **Sound System Rental**: Tour-grade line arrays, high-headroom subwoofers, and digital FOH mixing for live concerts, church jubilees, college cultural fests, and weddings.
  2. **Deal in Sound Systems & Custom Flight Cases**: Pro audio distribution and heavy-duty custom road cases with aluminum extrusions and shock-absorbing foam.
  3. **Sound System Management Workshops for Churches & Institutions**: 2-Day intensive hands-on audio clinics for sanctuary audio teams and volunteers (Yamaha TF console series, gain staging, frequency carving, and feedback prevention).
- **Service Hubs**: Dimapur, Medziphema, Kohima, and throughout Nagaland, Northeast India.

---

## 🚀 Technology Stack

- **Frontend Framework**: Next.js 15 (App Router) with TypeScript
- **Styling & Design System**: Tailwind CSS (Dark charcoal backgrounds `#08090d`, electric blue `#38bdf8`, and warm amber `#f59e0b` VU accents)
- **Database ORM**: Prisma ORM
- **Database Engine**: 
  - **Local Development**: SQLite (`file:./dev.db`) for zero-configuration instant local development and persistence.
  - **Production**: Dual PostgreSQL schema (`prisma/schema.postgresql.prisma`) ready for Vercel Postgres, Neon, Supabase, or AWS RDS.
- **Authentication**: Secure Administrator Authentication via signed HTTP-only JWT cookies (`jose`) with `bcryptjs` password hashing.
- **Validation**: Zod schema validation across all public and admin endpoints.
- **Icons**: Lucide React

---

## 📁 Project Structure

```
├── prisma/
│   ├── schema.prisma              # Local database schema (SQLite)
│   ├── schema.postgresql.prisma   # Production database schema (PostgreSQL)
│   └── seed.js                    # Database seed script with verified services & media
├── public/
│   ├── media/
│   │   ├── logo/                  # UD Sounds official profile avatar / logo
│   │   ├── gallery/               # Genuine event setups, mixers, and workshop photos
│   │   ├── events/                # Live jubilee concert and clinic photography
│   │   ├── videos/                # Instagram Reels thumbnails & video previews
│   │   ├── thumbnails/            # Responsive optimized grid thumbnails
│   │   └── media_manifest.json    # Complete asset manifest with post URLs & captions
│   └── uploads/                   # Admin media upload directory
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with dark audio aesthetic, Navbar & Footer
│   │   ├── page.tsx               # Homepage (Hero, Services, Projects, Gallery, About)
│   │   ├── about/page.tsx         # Brand story, mission, and regional heritage
│   │   ├── services/page.tsx      # Comprehensive verified audio services breakdown
│   │   ├── gallery/               # Portfolio gallery with category filtering & Lightbox
│   │   ├── videos/page.tsx        # Official Instagram Reels with responsive player
│   │   ├── contact/page.tsx       # Booking & quote form with database persistence
│   │   ├── not-found.tsx          # Custom 404 page ("Channel Muted")
│   │   ├── sitemap.ts             # Dynamic XML sitemap
│   │   ├── robots.ts              # SEO robots.txt
│   │   ├── admin/                 # Protected Admin Portal (/admin)
│   │   │   ├── page.tsx           # Dashboard overview & metrics
│   │   │   ├── login/page.tsx     # Secure administrator login
│   │   │   ├── enquiries/page.tsx # Customer bookings & quotes manager
│   │   │   ├── services/page.tsx  # Services CRUD & deliverables editor
│   │   │   ├── gallery/page.tsx   # Photo gallery & media uploader
│   │   │   ├── videos/page.tsx    # Instagram Reels & video link manager
│   │   │   ├── projects/page.tsx  # Event case studies manager
│   │   │   └── settings/page.tsx  # Website settings, WhatsApp, and SEO meta editor
│   │   └── api/                   # Server routes (Enquiries, Admin CRUD, Upload, Auth)
│   ├── components/                # Navbar, Footer, Lightbox, InstagramEmbed, EnquiryForm
│   └── lib/                       # Prisma client, JWT Auth, and Zod Validation
├── .env.example                   # Environment configuration template
└── package.json
```

---

## 💻 Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 3. Initialize & Seed Database
```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Administrator Portal Access

- **Route**: `http://localhost:3000/admin`
- **Default Seed Username**: `admin` (or `admin@udsounds.in`)
- **Default Seed Password**: `Password123!`

### Admin Features:
1. **Enquiries Manager**: Inspect incoming event date, venue, budget, and customer messages. Update status to `NEW`, `IN_REVIEW`, `CONTACTED`, `COMPLETED`, or `ARCHIVED` and record internal notes.
2. **Services Manager**: Add, edit, reorder, and publish/unpublish live sound rental packages and church audio workshop offerings.
3. **Media & Gallery Uploader**: Upload genuine photographs directly to `/public/uploads` with preview and assign category tags or Instagram post links.
4. **Videos / Reels Manager**: Add and manage official Instagram Reels, video titles, and descriptions.
5. **Site Settings & SEO**: Update business contact numbers, verified WhatsApp booking button, About copy, and search engine meta descriptions in real time.

---

## 🌐 Production Deployment Guide (Vercel + Neon / Supabase)

### 1. Provision a PostgreSQL Database
Create a free database on [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com). Copy the connection URI:
```
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
```

### 2. Deploy to Vercel
1. Push your repository to GitHub / GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set the following Environment Variables in the Vercel Project Settings:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `JWT_SECRET`: A secure 32+ character random string.
   - `NEXT_PUBLIC_SITE_URL`: Your custom production domain (e.g. `https://udsounds.in`).
4. Set the Build Command in Vercel to:
   ```bash
   npx prisma db push --schema=prisma/schema.postgresql.prisma && node prisma/seed.js && next build
   ```
5. Deploy! Your site will be live globally with edge caching and database persistence.
