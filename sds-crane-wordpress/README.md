# SDS Crane Services – WordPress Redesign Package

This folder contains the complete WordPress redesign for **https://sdscraneservices.in/** built on top of the active **Blocksy** parent theme without modifying WordPress core or existing content/URLs.

## Contents

1. **`sds-crane-core/`** (`sds-crane-core.zip`) – Companion WordPress Plugin:
   - Custom Post Types: `sds_equipment`, `sds_gallery`, `sds_testimonial`, `sds_faq`, `sds_enquiry` (plus safe compatibility with existing JetEngine `services` and `projects` post types).
   - **SDS Crane Settings** (`WP Admin > SDS Crane Settings`): Edit company info, phones, WhatsApp number & pre-filled message, business email, hero & about sections, statistics, and SEO/Schema settings.
   - **Quick Quotation Form** (`[sds_quote_form]`): Nonce + honeypot + timestamp spam protection, saves submissions to `WP Admin > Quote Enquiries`, and emails the configured business email.
   - **Shortcodes**: `[sds_quote_form]`, `[sds_equipment_catalogue]`, `[sds_project_gallery]`, `[sds_faq_accordion]`, `[sds_testimonials]`, `[sds_stats]`.
   - **Floating Contact Buttons**: Mobile-friendly WhatsApp + Call Now buttons and full-screen gallery lightbox.
   - **SEO & Schema**: Meta descriptions, Open Graph metadata, and `LocalBusiness` JSON-LD structured data.

2. **`blocksy-child/`** (`blocksy-child.zip`) – Child Theme for Blocksy:
   - Industrial color system (`#101C2C` Dark Navy, `#F5B92E` Construction Yellow, `#FFFFFF`, `#F4F5F7`, `#202936`).
   - Sticky responsive header with click-to-call, mobile hamburger menu, and **Get a Quote** CTA.
   - `front-page.php` with all 11 homepage sections using verified company copy and existing photographs from `sdscraneservices.in`.
   - Dedicated page templates: `SDS Equipment Catalogue`, `SDS Project Gallery`, and `SDS Contact & Quotation`.

## Installation Steps (Staging First)

1. **Create a full backup** of your WordPress files and database in Hostinger hPanel before making changes.
2. In WordPress Admin, go to **Plugins > Add New > Upload Plugin**, upload `sds-crane-core.zip`, and click **Activate**.
3. Go to **Appearance > Themes > Add New > Upload Theme**, upload `blocksy-child.zip`, and click **Activate** (requires parent `blocksy` theme).
4. Go to **SDS Crane Settings** in WP Admin to review/update any statistics (e.g., Years of Experience, Equipment Available) or contact details.
5. Assign the page templates (`SDS Project Gallery`, `SDS Equipment Catalogue`, `SDS Contact & Quotation`) or embed shortcodes where needed.
