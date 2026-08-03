# Girls Corner Website Project Summary

## Purpose
This file is the canonical project summary for the Girls Corner Beauty Salon & Makeover Studio website.
Read this file first to understand the current app structure, key data sources, image usage, and recent code changes.

## Project Overview
- Framework: Next.js 16.2
- UI: React 19 + Tailwind CSS 4
- Animations: framer-motion
- Icons: lucide-react
- Styling: Tailwind utility classes with custom theme tokens

## Main App Structure
- `src/app/layout.tsx` — root layout and metadata
- `src/app/page.tsx` — home page composition and component order
- `src/data/salonData.ts` — main content data source for services, gallery, courses, testimonials, FAQ, and branding info
- `src/components/` — reusable sections and page blocks

### Page Composition in `src/app/page.tsx`
Components rendered in order:
1. `Navbar`
2. `Hero`
3. `TrustBar`
4. `AboutSection`
5. `StatsSection`
6. `ServicesSection`
7. `BridalExperience`
8. `GallerySection`
9. `TestimonialsSection`
10. `FAQSection`
11. `ContactSection`
12. `Footer`

## Key Components
- `Navbar.tsx` — header navigation and logo
- `Hero.tsx` — hero image, rating badge, CTA buttons
- `AboutSection.tsx` — brand story and feature image
- `StatsSection.tsx` — small data cards with icons
- `ServicesSection.tsx` — service cards grid with dynamic images from `salonData`
- `BridalExperience.tsx` — bridal process steps timeline
- `GallerySection.tsx` — portfolio grid and modal lightbox
- `TestimonialsSection.tsx` — review cards and star ratings
- `ContactSection.tsx` — contact form / CTA section
- `Footer.tsx` — footer content
- `GoldenStar.tsx` — reusable golden star icon wrapper

## Golden Star Component
File: `src/components/GoldenStar.tsx`
- Uses `lucide-react` `Star`
- Forces SVG fill/stroke to `currentColor`
- Default class is `text-brand-gold`
- Use this component when star icons must render gold

## Current Image Fit Behavior
To keep faces and portraits visible, many `next/image` fills now use:
- `className="object-cover object-top ..."`

This preserves top content and reduces bottom-only cropping.

## Image Usage
### Component-level image paths
- `src/components/Navbar.tsx` — `/logo.png`
- `src/components/AboutSection.tsx` — `/about-main.jpeg`
- `src/components/Hero.tsx` — `/hero.jpeg`

### Data-driven image paths in `src/data/salonData.ts`
#### SERVICES
- `bridal-makeover` → `/gallery-3.jpeg`
- `wedding-makeup` → `/WhatsApp Image 2026-08-01 at 12.21.36 PM (2).jpeg`
- `reception-makeup` → `/gallery-2.jpeg`
- `trial-makeup` → `/party (2).jpeg`
- `saree-draping` → `/saree-draping.jpeg`
- `bridal-hairstyling` → `/bridail-hairstyle.jpeg`
- `hair-treatments` → `/keratine-transformation.jpeg`
- `hair-styling-cuts` → `/haircut.jpeg`
- `hair-coloring` → `/haircolor.jpeg`
- `party-engagement-makeup` → `/party.jpeg`
- `nail-art-care` → `/nail (2).jpeg`
- `pro-beautician-course` → `/academy (2).jpeg`
- `master-bridal-makeup-course` → `/hd-makup.jpeg`

#### GALLERY_ITEMS
- `g1` → `/about-accent.jpeg`
- `g2` → `/gallery-1.jpeg`
- `g3` → `/party.jpeg`
- `g4` → `/kerela-mugurtham.jpeg`
- `g5` → `/sareedrapingandjewllery.jpeg`
- `g6` → `/transformation.jpeg`

#### COURSES
- `beautician-diploma` → `/acadamey.jpeg`
- `bridal-makeup-masterclass` → `/acadamey.jpeg`
- `nail-art-course` → `/WhatsApp Image 2026-08-01 at 12.21.34 PM (3).jpeg`

## Data Source Summary
File: `src/data/salonData.ts`
Contains:
- `SALON_INFO` — branding, contact, ratings, counts, hours
- `SERVICES` — service cards data
- `TESTIMONIALS` — review cards data
- `GALLERY_ITEMS` — portfolio gallery grid data
- `COURSES` — course cards data
- `FAQS` — FAQ panels data

## Recent Fixes / Current State
- Golden stars now render gold via `GoldenStar` and `fill="currentColor"`
- Portrait images now favor `object-top` to keep faces visible
- Service cards still use dynamic `service.image` values from `salonData.ts`
- `hair-treatments` is using `/keratine-transformation.jpeg`

## How to Edit This Project
1. Update component-level static images in the matching component file.
2. Update service/gallery/course images in `src/data/salonData.ts`.
3. Keep public image paths relative to `/`, e.g. `/hero.jpeg` or `/about-main.jpeg`.
4. For star icon color, use `GoldenStar` instead of raw `Star`.
5. Run locally with `npm run dev`, build with `npm run build`.

## Important Notes
- Do not add absolute OS paths inside code. Always use web-friendly public paths such as `/image-name.jpeg`.
- This file is intended to store project state so you can reference it without requesting more token-heavy analysis.
- If you edit the image list, update `src/data/salonData.ts` and component file references consistently.

## Recommended Future Change
- Consider adding a dedicated `README.md` for developer setup and project conventions.
- Consider normalizing public image filenames to remove spaces and parentheses for easier maintenance.
