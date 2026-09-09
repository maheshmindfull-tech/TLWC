# TLWC page map — analyze → verify → implement

## Source of truth (corrected)

| Priority | Source | Use for |
|----------|--------|---------|
| **Photos / colors / logos / icons** | **Figma** matching frame (see NODE-MAP) | Real assets — never PDF crops |
| **Layout + copy + QA** | **PDFs** you exported | Section order, wording, “does it look like the export?” |
| **Ignore** | Old splash `284:*`, Duplicate Final `533:*` | Wrong generation |

**Pace:** One page. Match PDF at 1920. Approve. Then next.  
**Do not** rebuild every route in one pass.  
**Do not** assume every “Home” frame in Figma is the PDF — the file has many pages and duplicates.

### Figma landmines (same file, many pages)

File: `https://www.figma.com/design/dUicbJIkqRy1K4ooAMgfT9/TLWC`  
Local dump: only canvas **`FINAL`** in `page-FINAL-structure.xml` — still contains several Homes:

| What | Node examples | Notes |
|------|---------------|-------|
| ❌ Old splash | `284:154` Home 1085h | Curved splash — not PDF |
| ❌ Older drafts | `284:2124` Home 2, `293:220` Home 3 | Shorter drafts |
| ⚠️ Later long Home | `506:517` / `401:2093` (9252h) | Same height as `Home.pdf`, but **layer text can drift** (e.g. stats `2000+` in XML vs PDF `81,000+`) |
| ❌ Duplicate Final | section `533:12` | Copies — ignore |
| ❌ Other sections | `401:12`, `352:8`, `380:12` | Not the PDF set |

**Match rule:** Confirm the Figma frame looks like the PDF (same sections). **Photos/colors from Figma.** **Copy from PDF** if a layer is stale. Never crop a whole PDF band as a photo.

| Role | Path |
|------|------|
| FINAL QA | `docs/design/pdfs/*.pdf` + `docs/design/ref/*-1.png` |
| Home section crops | `docs/design/ref/home-sections/` |
| Node index (candidate frames) | [`figma/NODE-MAP.md`](figma/NODE-MAP.md) |
| Layer dump (helper only) | `figma/page-FINAL-structure.xml` |

---

## 1. Workflow (every page)

1. Open the **PDF / raster** for that route — that is the target.
2. List sections from PDF crops (Y bands).
3. If an asset/color/spacing is unclear → open the **matching** Figma frame only (same artboard height / same copy as PDF). Never older splash / Duplicate Final.
4. Implement **shared chrome once**, then page body.
5. Desktop QA at ~1920 vs PDF raster.
6. Mark section ✅. Only then advance.

**Out of scope:** `/offers` (separate LP theme).

---

## 2. Master route table

| # | Page | Route | PDF (FINAL) | Raster | Figma helper (verify vs PDF) | Status |
|---|------|-------|-------------|--------|------------------------------|--------|
| 0 | Chrome (shared) | all | any page top/footer | `home-sections/00-chrome` + footer | matching header on PDF Home | 🟡 chrome locked (ticker gold, pill BOOK NOW, phone + search); footer later |
| 1 | **Home** | `/` | `Home.pdf` | `Home-1.png` **1920×9252** | candidate `506:517` — **trust PDF copy** | 🟡 chrome + hero + stats |
| 2 | About | `/about` | `About_Us.pdf` | `About_Us-1.png` | candidate `506:516` | ⬜ after Home |
| 3 | Services hub | `/services` | `Services.pdf` | `Services-1.png` | candidate `458:756` | ⬜ |
| 4 | Service cats ×12 | `/services/{slug}` | matching PDF | `*-1.png` | see NODE-MAP | ⬜ template first |
| 5 | Membership | `/membership` | `Membership-page.pdf` | `Membership-page-1.png` | candidate `465:7128` | ⬜ |
| 6 | Contact | `/contact` | `CONTACT_US.pdf` | `CONTACT_US-1.png` | candidate `469:7874` | ⬜ |
| 7 | Book | `/book` | `booking-page.pdf` | `booking-page-1.png` | candidate `463:6488` | ⬜ |

---

## 3. Conflict log (**PDF wins**)

| Topic | PDF (FINAL) | Stale / wrong Figma layer | Decision |
|-------|-------------|---------------------------|----------|
| Home stats #1 | `81,000+` Treatments Completed | XML on `401:2325` says `2000+` | **PDF** `81,000+` |
| Phone | `9058244949` on chrome | — | **4949** (ignore other typos) |
| Footer hours | as printed on PDF footer | site.ts may differ | match **PDF** when building footer; confirm with client if business hours changed |
| Search icon in nav | present on PDF chrome | — | include |
| Social / placeholder brand names | as on PDF | “Aesthetica…” junk in some layers | **PDF** + real TLWC links where PDF shows TLWC |

---

## 4. Design tokens (lock on chrome)

From current CSS + PDF/Figma chrome:

| Token | Value | Use |
|-------|-------|-----|
| `--color-black` | `#000000` | ticker bg, BOOK NOW, dark CTAs |
| `--color-white` | `#ffffff` | nav bar, body |
| `--color-gold` | `#c38b41` | accents / buttons (tune vs PDF) |
| `--color-gold-deep` | `#937a4e` | stats bar (~PDF ochre) |
| `--font-display` | Playfair Display | headlines |
| `--font-body` | Poppins | UI / body |
| `--ticker-height` | 46px | Rectangle 87 |
| `--nav-height` | 129px | Rectangle 86 |
| Artboard | 1920 | content ~1520, gutters ~171 |

---

## 5. Home section map (`506:517` / `401:2093`)

Artboard **1920 × 9252**. Crops: `docs/design/ref/home-sections/`.

| # | Section | Figma Y–Y+H | Node (key) | Crop | Code target | QA |
|---|---------|--------------|------------|------|-------------|-----|
| 0a | Ticker | 0–46 | `401:2177` | `00-chrome` | `Ticker.astro` | ✅ gold text on black |
| 0b | Nav | 46–175 | `401:2176`, logo `401:3025`, BOOK `401:2105` | `00-chrome` | `Header.astro` | ✅ phone + search + pill CTA |
| 1 | Hero | 149–1094 | bg `401:2294`, H1 `401:2308/2309`, CTA `401:2311` | `01-hero` | `index.astro` `.home-hero` | ✅ copy + gold CANVAS + gold social |
| 2 | Stats | 1093–1311 | `401:2322`, strip `401:2323` | `02-stats` | `.home-stats` | ✅ **PDF** `81,000+` |
| 3 | Treatments | 1414–~2650 | heading `401:2337`, filters `401:2341`, cards | `03-treatments` | `.home-clinical` | ✅ |
| 4 | Mid CTA | 2657–3086 | `cta-banner` `401:2427` | `04-cta-banner` | `.home-mid-cta` | ✅ photo-only bg |
| 5 | Reviews | 3190–3949 | heading `401:2434`, grid `401:2450` | `05-reviews` | `.home-reviews` | ✅ |
| 6 | Journey | 3949–4813 | `journey-section` `401:2568` | `06-journey` | `.home-journey` | ✅ |
| 7 | Filler guide | 4813–5389 | `filler-guide` `401:2592` | `07-filler` | `.home-edu` | ✅ photo-only bg |
| 8 | Why / pillars | 5389–5652 | `why-choose-us` `401:2614` | `08-why` | `.home-pillars` | ✅ |
| 9 | Before / after | 5769–6602 | `before-after-section` `401:2650` | `09-before-after` | `.home-ba` | ✅ |
| 10 | Consult form | 6602–7243 | `consultation-section` `401:2703` | `10-consult` | `.home-consult` | ✅ |
| 11 | FAQ | 7243–8141 | `faq-section` `401:2777` | `11-faq` | `.home-faq` | ✅ |
| 12 | Social | 8141–8720 | `social-section` `401:2806` | `12-social` | `.home-social` | ✅ |
| 13 | Footer | 8720–9252 | `tlwc-footer` `401:2847` | `13-footer` | `Footer.astro` | ✅ |

### Home copy anchors (Figma)

- Hero: `YOUR HAIR IS A CANVAS.` / `LET US PAINT IT.` / `BOOK YOUR HAIR TRANSFORMATION`
- Stats (**PDF**): `81,000+` · `50+` · `12+` · `4.9★` (ignore stale Figma `2000+` layer)
- Treatments kicker: `Clinical Excellence` → `Advanced Aesthetic Treatments`
- Filters: All Treatments · Injectables · Skin · Body · Hair · Wellness
- Cards: Botox, Dermal Fillers, Lip Enhancement, Skin Rejuvenation, Laser Treatments, Body Contouring, Hair Restoration, Chemical Peels
- Reviews: `Real Patient Stories` / `1000+ Google Reviews`
- Journey: `Step-by-Step Excellence` / `Your Journey to Radiance` · 01–03
- Pillars: Expert Practitioners · Personalized Plans · Premium Technology · Convenient Clinics · Natural Results
- FAQ kickers: `Got Questions?` / `Frequently Asked Questions`
- Social: `Join Our Community` / `Connect With Us On Social Media`

---

## 6. Implement order (Home first)

```
Chrome (0a–0b) → Hero (1) → Stats (2) → stop & verify
→ Treatments (3) → Mid CTA (4) → Reviews (5) → stop & verify
→ Journey → Filler → Why → B/A → Consult → FAQ → Social → Footer
→ About → Services → one category template → rest → Membership → Contact → Book
```

**Low effort / high leverage:** fix chrome + tokens once; reuse on every page. Crop PDF only for QA, not as production images. Prefer Figma-exported photos already under `public/images/home/`.

---

## 7. Service category template (later)

Shared layout; swap: hero image, title (`01 / HAIR`…), intro, treatment list, CTA.  
First cat to lock: **Hair** `458:1361` + `HAIR.pdf`. Then clone data in `src/data/services.ts`.

---

## 8. Sign-off checklist (per page)

- [ ] Section order matches map  
- [ ] Desktop 1920 ≈ PDF raster  
- [ ] Figma copy where PDF conflicts (logged)  
- [ ] Images sharp (not muddy PDF crops)  
- [ ] Chrome identical to locked Home chrome  
- [ ] Mobile: usable (not pixel-perfect unless asked)
