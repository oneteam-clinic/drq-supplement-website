# GPT Handoff Packet — Dr.Q+ Supplement Website (`/option7a`)

> **Pocket handoff** — designed for ChatGPT to read via GitHub connector.
> Read this file FIRST before any code suggestion. Cross-reference the actual
> files under `src/data/drq/` and `src/components/option7a/evidence/` for
> the live state.
>
> **Repo:** `oneteam-clinic/drq-supplement-website`
> **Branch (active):** `option7a-phase-a-brand-reset`
> **Created:** 2026-05-18 · Phase A-Review checkpoint
> **AI Workbench project:** `drq`

---

## 1. PROJECT SNAPSHOT

| Field | Value |
|---|---|
| **Project** | Dr.Q+ Supplement Website — a React + Vite + Tailwind multi-variant marketing site (`/option1` … `/option7a`). `/option7a` is the **canonical premium variant** — Body-Literate Hair Care. All other options (1–7) are earlier design explorations and are NOT to be touched unless explicitly requested. |
| **Current focus** | `/option7a/products/advanced-hair-serum` — **Hair Serum Evidence Commerce upgrade** (Phase A-Review checkpoint complete) |
| **Current branch** | `option7a-phase-a-brand-reset` |
| **Last build** | ✅ PASS · `tsc && vite build` · 1697 modules · `dist/assets/index-CvP31op_.css 89.34 kB` · `dist/assets/index-Dcxcw3YD.js 681.71 kB (gzip 169.51 kB)` |
| **Last commit on branch** | `09e4bf6` (= same as `main`) — **NO new commits made yet** on this branch |
| **Push status** | **NOT pushed** |
| **Remote** | `https://github.com/oneteam-clinic/drq-supplement-website.git` |
| **Working tree** | Many uncommitted changes across `src/components/option7a/**`, `src/pages/option7a/**`, `src/data/drq/**`, `src/layouts/Option7ALayout.tsx`, `src/components/option7a/evidence/**`, plus untracked `data/`, `docs/`, `src/assets/`, `src/vite-env.d.ts`. **All accumulating Phase 1.7 → Phase A-Review work · awaiting owner approval before commit** |

### Tech stack

- **React 18** + **Vite 5** + **TypeScript 5**
- **Tailwind CSS 3** (Plex Sans Thai font stack applied to `/option7a` only via `font-thai` class on `Option7ALayout`)
- **react-router-dom 6** (per-option layouts wrap their own header/footer + `Routes`)
- **lucide-react** for icons
- No state library, no SSR, static-deployable (`dist/`)

---

## 2. CURRENT ROUTES

Routes registered in `src/layouts/Option7ALayout.tsx`:

| Route | Page | Notes |
|---|---|---|
| `/option7a` | Homepage | Body-Literate Hair Care hero · concern nav · 3-product showcase · brand story · 4 pillars · social proof placeholder · science preview |
| `/option7a/products` | Catalogue | 3-SKU premium grid · selection helper · trust strip |
| `/option7a/products/hair-vitamin` | ANNU-Plus PDP | Legacy template (NOT yet upgraded to evidence format) |
| **`/option7a/products/advanced-hair-serum`** | **Hair Serum PDP** | **🎯 Current focus** — full evidence commerce sections (§HS-B through §HS-I) injected via `HairSerumEvidenceSections` |
| `/option7a/products/hair-serum` | Alias | **NEW** — `<Navigate replace to="/option7a/products/advanced-hair-serum" />` registered BEFORE the generic `:slug` route |
| `/option7a/products/probiotic` | BioCaps PDP | Legacy template (NOT yet upgraded) |
| `/option7a/ingredients` | Ingredients library | Editorial card grid · approach to formulation · research placeholder |
| `/option7a/about` | About | Brand story long-form · expanded 4 pillars · quality & standards · team approach (process, not people) |

**Hair Serum canonical URL:** `/option7a/products/advanced-hair-serum`
**Hair Serum short alias:** `/option7a/products/hair-serum` (redirects to canonical)

The actual product slug in `src/data/option7-overrides.ts` is **`advanced-hair-serum`**. The alias was added without changing the slug to preserve all existing in-code links.

---

## 3. BRAND DOCTRINE

> Source: `src/data/drq/brandDoctrine.ts` · derived from `DRQ_RESEARCH_MASTER_SUMMARY.md §1` and `DRQ_PLUS_OPTION7A_FINAL_WEBSITE_BLUEPRINT.md`

### Tone & positioning

- **Clinical Tech Minimal** — white / warm off-white surfaces, navy `#26384F` accent, IBM Plex Sans Thai typography, sharp 12px card radius, no heavy shadows
- **Scientific Premium** — show concentration percentages, ingredient supplier names, source links · honest about ingredient-level vs finished-product evidence
- **Evidence Commerce** — not a research paper, not a dashboard · every claim traceable to source
- **Doctor-led but not hospital** — owner is a real MD (Dr.Q) · use "Doctor-formulated" not "Doctor-prescribed" · NO white lab coats / microscopes / hospital imagery / personal founder face
- **Premium quiet · warm restraint · real not perfect**

### 4 Brand Pillars (verbatim · shared component `PillarsSection`)

1. **คิดมาดี** — ทุกสูตรผ่านการพิจารณาทั้งส่วนผสมและปริมาณ ก่อนเข้าขวด
2. **บอกได้ทุกตัว** — ส่วนผสมที่อ่านได้ทุกตัว ที่มาตรวจสอบได้
3. **ใช้ต่อเนื่องได้** — ปริมาณที่อยู่ในเกณฑ์เหมาะสม ใช้ได้ทุกวัน
4. **ตั้งใจกับสิ่งที่ทำ** — ทำ 3 สูตร แทนที่จะมีสูตรเยอะๆ ให้เลือกไม่หมด

### Doctrine rules

- **Precision over Quantity** — 1–2 hero ingredients per SKU
- **Evidence before Marketing** — every claim traces to manufacturer study, peer-reviewed paper, or independent RCT
- **No Hype · No Overclaim** — never use absolutes ("100% effective", "ทำให้ผมขึ้น", "เห็นผลแน่นอน")
- **Nectapharma is STRATEGIC REFERENCE ONLY** — we steal trust-architecture LOGIC (concern nav, evidence layering, trust placement) but **NEVER copy wording, visual style, hashtag-pun naming, promo banners, or catalogue density**

### Brand statement (hero · homepage)

> **ผมที่ดี เริ่มจากการเข้าใจร่างกาย**

### 3-product system (per `DRQ_HAIR_SYSTEM` in `brandDoctrine.ts`)

| SKU | Mechanism | Class |
|---|---|---|
| **Hair Serum** | Topical scalp/root care · เปปไทด์ 3 ระบบ | Cosmetic |
| **ANNU-Plus** | Internal nutrition · multi-nutrient ในกรอบ Thai FDA RDI | Food Supplement |
| **BioCaps** | Gut axis support · synbiotic · DRcaps® delivery | Food Supplement |

**Banned portfolio framing** (per `DRQ_PORTFOLIO_NARRATIVE.bannedFraming`): `3-step cure` · `ระบบเดียว` · `3 สูตร 1 ระบบ`. Use "Dr.Q+ Hair Health System" or just "3 ผลิตภัณฑ์" instead.

---

## 4. SOURCE OF TRUTH HIERARCHY

> Read in this order. If two sources conflict, the **higher** authority wins. If no source can resolve a question, the value MUST be marked `claimLevel: "PENDING_OWNER_REVIEW"` and rendered with a non-scary placeholder.

| # | Source | Type | What it governs |
|---|---|---|---|
| **A** | **Thai FDA cosmetic notification** (per registration `13-1-6800034773` for Hair Serum) | Regulatory | Product **class** ("เครื่องสำอาง leave-on hair/scalp serum") · registration number · validity date · banned drug-tier claim language |
| **B** | **`DRQ_RESEARCH_EVIDENCE_MANUAL.docx`** | Internal compliance doctrine | Evidence hierarchy (★★★★ Confirmed → ★ Indirect) · compliance gates · what counts as evidence vs marketing |
| **C** | **`DRQ_Advanced_Hair_Serum_Marketing_Claim_Summary.pdf`** | Per-ingredient marketing claim sheet | **Verbatim** Thai marketing wording · approved numbers · per-ingredient disclaimers · forbidden claims table (table 3) · ready-to-use wording (table 4) — encoded into `src/data/drq/hairSerumEvidence.ts` |
| **D** | **`DRQ_HAIR_SPRAY_RESEARCH_PACK.md`** | Per-ingredient deep evidence | Ingredient evidence table · research source URLs · 3-tier claim guideline (Green/Yellow/Red) · supplier IDs (Givaudan, Sederma, Provital, Lonza) |
| **E** | **`DRQ_RESEARCH_MASTER_SUMMARY.md`** | Portfolio + flags | 3-product system positioning · 9 critical flags (Biotin dose, Apple cultivar, Probiotic CFU, etc.) · master claim matrix · regulatory class table |
| **F** | **`DRQ_AW_COMPLIANCE_CHECKLIST.pdf`** | Release gate | Forbidden wording list · pre-launch QA checklist · CS / Live / KOL script restrictions |
| **G** | **`Dr.Q_Shopee_Art_Direction_Brief.md`** | Visual reference only | Color palette suggestion · slide composition · NOT a source of claim authority |

### Locations on disk

- Source files A–G live at: `C:\Users\User\Desktop\Dr.Q concept & layout\10_research guildline\`
- The website `docs/brand-strategy/` folder contains **derivative planning documents** (Blueprint · Click-through Layout Plan · Nectapharma Audit · Visual Brief) — these reference the authoritative sources above but are NOT themselves source-of-truth for claim wording

### Critical rules (do not bypass)

- **DO NOT invent claims.** Every `websiteWordingTh` in `hairSerumEvidence.ts` traces back to PDF table 1 / table 4
- **DO NOT mix ingredient-level evidence with finished-product evidence.** Manufacturer studies of Redensyl 3% on 26 men is NOT a Dr.Q+ product trial. Always disclose source.
- **DO NOT imply FDA notification = efficacy approval.** FDA registration confirms the product was notified · it does NOT certify performance. Verbatim disclaimer in `complianceFlags.ts` → `FDA_NOTIFICATION_NOTE`.
- **DO NOT use Baicapil 3% study numbers as Dr.Q+ results.** Dr.Q+ uses Baicapil at **1%**. The 3% study numbers are categorically different concentration → cannot transfer.
- **If source conflict / source missing →** mark the field `claimLevel: "PENDING_OWNER_REVIEW"` in the data file. The `ClaimSafetyBadge` will render this with a non-scary label ("อยู่ระหว่างตรวจสอบ") and surface it in dev review.

---

## 5. IMPLEMENTED WORK (Phase A + Phase A-Review)

### Data layer (`src/data/drq/`)

| File | Purpose |
|---|---|
| `brandDoctrine.ts` | `DRQ_BRAND_PILLARS` · `DRQ_HAIR_SYSTEM` (3-mechanism) · `DRQ_PORTFOLIO_NARRATIVE` (banned framing) |
| `complianceFlags.ts` | `ClaimLevel` enum · `FORBIDDEN_PHRASES_TH/EN` registry · `HAIR_SERUM_MASTER_DISCLAIMER` (verbatim) · `FDA_NOTIFICATION_NOTE` (verbatim) · `TFDA_MANDATORY_DISCLAIMER` · `APPROVED_CLAIM_VERBS_TH` · customer-friendly `CLAIM_LEVEL_LABEL_TH` + internal-only `CLAIM_LEVEL_LABEL_INTERNAL` |
| `claimGuidelines.ts` | Green / Yellow / Red 3-tier claim guideline for dev/internal review |
| `hairSerumEvidence.ts` | **15 ingredients** with: id · name · concentration · group · claimLevel · supplier · roleTh · websiteWordingTh (verbatim from claim summary PDF) · evidenceTypeTh · approvedNumbers · disclaimerTh · sourceUrl · sourceLabel · internalNote |

### Evidence components (`src/components/option7a/evidence/`)

| Component | Purpose |
|---|---|
| `ClaimSafetyBadge.tsx` | Compact pill with 7 claim levels · color-coded · customer-friendly Thai labels |
| `DisclaimerNote.tsx` | `inline` (asterisk + muted text) or `panel` (bordered card with warning icon) — NEVER paraphrases source |
| `IngredientEvidenceCard.tsx` | Per-ingredient card · 3 variants (hero/supporting/compact) · gates Evidence-number block to `HERO_CLAIM` only · shows amber "Concentration note" for `DISCLAIMER_REQUIRED` HERO ingredients (Baicapil case) |
| `IngredientGroupSection.tsx` | Renders one section per group (`HERO` / `SUPPORTING_HAIR` / `EDUCATION_ONLY` / `SCALP_COMFORT`) |
| `IngredientTableFull.tsx` | INCI-style table with 6 columns including claim level + website wording |
| `HairSerumEvidenceSections.tsx` | Top-level wrapper rendering §HS-B → §HS-I |

### PDP integration

- `src/pages/option7a/ProductDetailPage.tsx` — `const isHairSerum = product.slug === "advanced-hair-serum";` · `<HairSerumEvidenceSections />` rendered after §3 Benefit Block when `isHairSerum` · existing §6 Ingredient Story + §7 Ingredient Table gated to `!isHairSerum`
- Buy box (hero §2) shows new Triple-Peptide formula chip for Hair Serum: `Formula · Redensyl™ 3% + Procapil™ 3% + Baicapil™ 1%`

### Route alias

- `src/layouts/Option7ALayout.tsx` — `<Route path="/products/hair-serum" element={<Navigate to="/option7a/products/advanced-hair-serum" replace />} />` registered BEFORE the generic `:slug` route

### Phase A-Review tightening (most recent)

1. **Customer-friendly badge labels** — replaced internal-dev language (HERO_CLAIM / DISCLAIMER_REQUIRED / DO_NOT_USE_AS_MAIN_CLAIM / PENDING_OWNER_REVIEW) with Thai consumer labels (สารหลัก / ต้องอ่านหมายเหตุ / ส่วนผสมประกอบ / อยู่ระหว่างตรวจสอบ). Original dev labels retained as `CLAIM_LEVEL_LABEL_INTERNAL`.
2. **Softened wording** in Redensyl / Procapil / Caffeine / Polygonum: `ลดผมหลุดร่วง` → `ช่วยลดการหลุดร่วงจากเส้นผมอ่อนแอ` · `กระตุ้น` → `บำรุง / สนับสนุน` · `สนับสนุนการเจริญเติบโต` → `สนับสนุนวงจรเส้นผมให้ดูแข็งแรงขึ้น` · `เพิ่มสัดส่วน` → `มีข้อมูลว่าสนับสนุน`
3. **Baicapil display rule** — number chips hidden on Baicapil hero card · replaced with amber "Concentration note" stating study at 3% vs Dr.Q+ at 1% · §HS-D Evidence Snapshot split into §D-A "Direct Match" (Redensyl + Procapil, full numbers) and §D-B "Concentration Mismatch" (Baicapil, text-only)
4. **Build verified** — `tsc && vite build` PASS · zero TypeScript errors · zero user-facing forbidden phrases · 5 remaining soft-risk matches all in honest-disclaimer or scientific-term context

---

## 6. HAIR SERUM INGREDIENT HIERARCHY (15 total)

> Source: `src/data/drq/hairSerumEvidence.ts` · grouped per A/B/C/D bucket spec
> **Rule:** 3 HERO ingredients (group A) must dominate visual hierarchy. Groups B/C/D exist for transparency & support, NEVER as main selling claim.

### A. HERO INGREDIENTS (3 · concentration disclosed)

| Ingredient | Concentration | Supplier | Claim level | Evidence type |
|---|---|---|---|---|
| **Redensyl™** | 3% | Givaudan (Induchem) | HERO_CLAIM | Manufacturer RCT n=26 male AGA, 3 months |
| **Procapil™** | 3% | Sederma (Croda) | HERO_CLAIM | Manufacturer RCT n=35 male AGA, 4 months |
| **Baicapil™** | 1% | Provital | DISCLAIMER_REQUIRED | Manufacturer in vivo n=61, 6 months — at **3%** concentration (NOT Dr.Q+ 1%) |

### B. SUPPORTING HAIR / SCALP INGREDIENTS (5)

| Ingredient | Claim level | Evidence note |
|---|---|---|
| Caffeine | DISCLAIMER_REQUIRED | Ex vivo + Alpecin shampoo study (not serum) |
| Saw Palmetto (Serenoa serrulata) | DISCLAIMER_REQUIRED | Review + other-product topical study |
| Rosemary extract | DISCLAIMER_REQUIRED | Animal + in vitro · NEVER cite the 5-AR % user-facing |
| Green Tea / Camellia sinensis | DISCLAIMER_REQUIRED | In vitro IL-8 data |
| Copper Tripeptide-1 (GHK-Cu) | DO_NOT_USE_AS_MAIN_CLAIM | Ex vivo / in vitro only |

### C. EDUCATION-ONLY / LOW CLAIM INGREDIENTS (4)

| Ingredient | Claim level | Evidence note |
|---|---|---|
| Polygonum multiflorum | EDUCATION_ONLY | Animal model only · use as narrative |
| Niacinamide | DO_NOT_USE_AS_MAIN_CLAIM | Scalp barrier · NO hair growth evidence |
| Biotin | DO_NOT_USE_AS_MAIN_CLAIM | Patel 2017 review · weak for non-deficient |
| Zinc Chloride | SUPPORTING_CLAIM | Mineral-level evidence · not topical |

### D. SCALP COMFORT / HAIR SHAFT SUPPORT (3)

| Ingredient | Claim level | Evidence note |
|---|---|---|
| Panthenol | HERO_CLAIM (for shaft strength) | Peer-reviewed 2026 hair structure study |
| Allantoin | SCALP_COMFORT | Cosmetic literature · soothing |
| Sodium Salicylate | SCALP_COMFORT | Cosmetic literature · gentle exfoliation |

**Total: 15 ingredients** (3 + 5 + 4 + 3). No hardcoded ingredient counts anywhere — total derived dynamically from `HAIR_SERUM_INGREDIENTS.length`.

---

## 7. CLAIM RULES

### ✅ Allowed wording (use these verbs)

- ช่วยดูแล
- บำรุง
- สนับสนุน
- ช่วยให้ผมดู…
- เหมาะสำหรับผู้ที่ต้องการดูแล…
- ออกแบบมาเพื่อ…
- มีข้อมูลว่าสนับสนุน… *(for evidence-cited support · not absolute claim)*

### ❌ Forbidden / avoid (BLOCKED · enforced by `FORBIDDEN_PHRASES_TH/EN` registry)

| Thai (forbidden) | English (forbidden) | Reason |
|---|---|---|
| รักษาผมร่วง · รักษา AGA · รักษาหัวล้าน | Cure / Treats AGA | Drug-tier disease claim |
| ปลูกผม · ผมขึ้นใหม่แน่นอน | Hair regrowth | Drug-tier outcome claim |
| หายขาด | Cured | Absolute claim |
| ยับยั้ง DHT · ยับยั้ง 5α-reductase · Anti-DHT · block DHT · Local DHT Block | Anti-DHT / 5α-reductase inhibitor | Drug-tier mechanism |
| เทียบเท่า Minoxidil · เทียบเท่า Finasteride | Replaces minoxidil/finasteride | Drug substitute claim |
| หยุดผมร่วงถาวร · หยุดผมร่วง 100% | Stop hair loss permanently | Absolute claim |
| เห็นผลแน่นอน · เห็นผลใน 7 วัน · เห็นผลใน 14 วัน | Guaranteed result · Visible in 7/14 days | Overpromise |
| ป้องกันโรค · ล้างพิษ · Detox | Disease prevention · Detox | Drug-tier claim |
| Mega-dose | High-dose marketing | Anti-doctrine |
| Doctor-prescribed | Doctor-prescribed | Drug terminology |
| Cure · treatment for AGA · clinically proven | Cure / clinically proven | Drug-tier wording |

### ⚠️ Special caution rules

1. **Redensyl™ / Procapil™ approved numbers** are ingredient-level manufacturer studies — must be paired with the per-ingredient disclaimer that explicitly states "การศึกษาของผู้ผลิตส่วนผสม · ไม่ใช่ผลิตภัณฑ์สำเร็จรูป · ผลลัพธ์อาจแตกต่างกันในแต่ละบุคคล"
2. **Baicapil™ at 3% study numbers ≠ Dr.Q+ 1% formula result.** NEVER show Baicapil's `+59.3% hair density / −60.6% hair loss / A/T +68.6%` as Dr.Q+ outcomes. Currently rendered ONLY as the explicit "Concentration note" in §HS-C card and §HS-D-B mismatch panel.
3. **FDA notification ≠ efficacy approval.** Always pair the visible registration number with `FDA_NOTIFICATION_NOTE`: `เลขจดแจ้งเครื่องสำอางใช้เพื่อแสดงว่าผลิตภัณฑ์ได้จดแจ้งแล้ว ไม่ใช่การรับรองประสิทธิภาพของผลิตภัณฑ์`
4. **Rosemary 5-AR % (82.4–94.6% in vitro)** is marked `internalNote: NEVER use user-facing` — drug-tier mechanism claim.
5. **Copper Tripeptide / Niacinamide / Biotin** are flagged `DO_NOT_USE_AS_MAIN_CLAIM` in data — surface them only as supporting/transparency content, never lead with them.

### Master disclaimer (verbatim · paste-ready)

```
ข้อมูลอ้างอิงจากการศึกษาของวัตถุดิบ/ส่วนผสม ไม่ใช่การศึกษาของผลิตภัณฑ์สำเร็จรูป
DR.Q Advanced Hair Serum ผลลัพธ์อาจแตกต่างกันในแต่ละบุคคล ผลิตภัณฑ์นี้เป็น
เครื่องสำอาง ไม่ใช่ยา และไม่มีผลในการรักษาโรค
```

Defined in `src/data/drq/complianceFlags.ts` → `HAIR_SERUM_MASTER_DISCLAIMER`. Rendered in §HS-H of the Hair Serum PDP.

---

## 8. WHAT NOT TO DO

### Hard rules

- ❌ **DO NOT rebuild `/option7a` from scratch.** It's the canonical premium variant. Iterate, don't replace.
- ❌ **DO NOT invent research, citations, numbers, or studies.** Every number must trace to one of the 7 source files.
- ❌ **DO NOT expand ANNU-Plus or BioCaps PDPs to the evidence-sections pattern** until the owner explicitly approves Phase C (ANNU-Plus) or Phase D (BioCaps). Their legacy templates (§6 Ingredient Story + §7 Ingredient Table) remain active.
- ❌ **DO NOT run `npm audit fix --force`.** Use minimal-impact patches only when necessary.
- ❌ **DO NOT change `dependencies` or `devDependencies`** unless absolutely required. Current stack works.
- ❌ **DO NOT commit / merge** without owner approval — branch must stay `option7a-phase-a-brand-reset` until reviewed.
- ❌ **DO NOT touch `/option1` through `/option7` (the old options).** They're frozen legacy.
- ❌ **DO NOT copy Nectapharma directly** — visual / wording / hashtag / promo banner / catalogue density. Nectapharma is reference logic only.

### Visual anti-patterns to avoid

- ❌ Shopee-banner aesthetics (aggressive `ลด 50%` strike-throughs, garish discount badges)
- ❌ Hospital-website aesthetics (lab coats, microscopes, white-coat doctor photos, "clinically proven" claim badges)
- ❌ Luxury skincare aesthetics (gold/chrome/marble accents, "premium serum X" overpromise)
- ❌ Generic supplement site (ingredient yellow boxes, generic "100% Natural" stamps, biotin-megadose race language)
- ❌ Wireframe-grey placeholder boxes (use intentional gradient panels with corner labels instead)

### Compliance traps

- ❌ Re-introducing "PROVEN RESULTS" tagline from the original PDF logo (intentionally omitted)
- ❌ Bringing back "Daily Ritual" framing (removed in Phase 1.11)
- ❌ Adding "Research-backed formulations" as a hero H1 (banned · Nectapharma owns this phrase)
- ❌ Re-introducing FDA codes / mg dosage chips / supplier trademark badges on **homepage cards** (allowed only on PDP §HS-C / §HS-G / Ingredients page per Trust Asset Placement Map)

---

## 9. NEXT STEPS

### Phase A-Review (current · awaiting owner browser review)

- [x] Soften Thai wording (Redensyl / Procapil / Caffeine / Polygonum)
- [x] Baicapil display de-emphasized (no number chips · amber concentration note)
- [x] Evidence Snapshot split into Direct Match + Concentration Mismatch
- [x] Customer-friendly badge labels
- [x] Route alias `/products/hair-serum` added
- [x] Build PASS · forbidden-phrase grep CLEAN
- [ ] **Owner browser review at `/option7a/products/advanced-hair-serum`**
- [ ] Mobile responsiveness check (real device)
- [ ] Sign-off on softened wording + Baicapil treatment

### Phase B — Commit Phase A work

- [ ] Owner approves Phase A
- [ ] Commit on branch `option7a-phase-a-brand-reset` with claim-safety co-sign
- [ ] Optional: push branch for PR review (do NOT merge to main without further QA)

### Phase C — ANNU-Plus evidence upgrade

Pre-requisites: critical flag lock per `DRQ_RESEARCH_MASTER_SUMMARY.md` §2:
- [ ] Lock Biotin dose (900 mcg vs 5 mg)
- [ ] Lock Apple cultivar (Annurca verified vs generic)
- [ ] Correct Wegmüller 2014 citation → Gandia 2007 (Zn bisglycinate)
- [ ] Lock Pumpkin seed claim wording (no Cho 2014 number transfer)

Then apply same evidence-data-layer + evidence-components pattern to `hair-vitamin` PDP.

### Phase D — BioCaps evidence upgrade

Pre-requisites: critical flag lock per `DRQ_RESEARCH_MASTER_SUMMARY.md` §2:
- [ ] Lock probiotic CFU spec (25B vs 12.5B)
- [ ] Lock 14-strain ID list with pedigree (DSM/ATCC numbers)
- [ ] DRcaps SHIME® disclaimer wording

Then apply same pattern to `probiotic` PDP.

### Phase E — Homepage V2

- [ ] Add 3-mechanism positioning block linking all 3 SKUs
- [ ] Replace generic concern-nav with mechanism-based nav
- [ ] Promote Hair Serum as primary entry (highest evidence ceiling)

---

## 10. HOW GPT SHOULD USE THIS PACKET

> **READ THIS PACKET FIRST**, then use the GitHub connector to inspect actual files. Don't suggest code edits based on assumptions — always check the real file content.

### Workflow

1. **On every new conversation**, fetch this packet via the GitHub connector at:
   - `oneteam-clinic/drq-supplement-website` → `GPT_HANDOFF_PACKET.md` (root)
   - or `docs/GPT_HANDOFF_PACKET_DRQ_OPTION7A.md` (backup mirror)
2. **Re-read** before any task on `/option7a` — brand doctrine + claim rules change frequently, packet is the canonical anchor
3. **Inspect actual code files** before suggesting edits:
   - `src/data/drq/hairSerumEvidence.ts` — current ingredient evidence
   - `src/components/option7a/evidence/HairSerumEvidenceSections.tsx` — current PDP section layout
   - `src/pages/option7a/ProductDetailPage.tsx` — PDP integration point + `isHairSerum` gate
   - `src/data/drq/complianceFlags.ts` — forbidden phrase registry
   - `src/layouts/Option7ALayout.tsx` — routes + alias

### Two operating modes — clearly separate

| Mode | When | Output |
|---|---|---|
| **Cowork** (สั่ง Cowork) | Strategy · copy · brand · review · planning | Markdown summary · option matrix · pros/cons · NO code |
| **Code** (สั่ง Code) | Implementation · refactor · component / data file edit | TypeScript + Tailwind diff · ready-to-paste · sourced from the 7 authoritative files |

If unclear which mode, default to **Cowork** and ask owner to confirm scope.

### Behavioural rules

- ✅ **Challenge overclaim risk** — if user requests wording like "ลดผมร่วง 100%" or "ผมขึ้นใหม่ใน 14 วัน", push back with the forbidden-phrase registry + suggest a compliant alternative from §7 above
- ✅ **Prefer data-layer edits over hardcoded copy** — if a wording change is needed, suggest editing `src/data/drq/hairSerumEvidence.ts` (the ingredient `websiteWordingTh` field) instead of editing the React component directly
- ✅ **Trace every claim to source** — for any new wording / number, cite which of the 7 source files (A–G above) backs it
- ✅ **Use `[PENDING OWNER REVIEW]`** liberally — if you can't confidently trace a claim, mark `claimLevel: "PENDING_OWNER_REVIEW"` in the data file. The UI renders this as a non-scary "อยู่ระหว่างตรวจสอบ" placeholder.
- ✅ **Owner approval required before commit/merge** — never suggest `git commit` / `git push` autonomously. Always ask: *"Ready for owner review? Want me to summarize the diff for browser QA first?"*

### Quick reference — file paths to inspect first

```
GPT_HANDOFF_PACKET.md                                        ← this file (root)
docs/GPT_HANDOFF_PACKET_DRQ_OPTION7A.md                     ← backup mirror
docs/brand-strategy/DRQ_PLUS_OPTION7A_FINAL_WEBSITE_BLUEPRINT.md
src/data/drq/brandDoctrine.ts
src/data/drq/complianceFlags.ts
src/data/drq/claimGuidelines.ts
src/data/drq/hairSerumEvidence.ts
src/components/option7a/evidence/ClaimSafetyBadge.tsx
src/components/option7a/evidence/DisclaimerNote.tsx
src/components/option7a/evidence/IngredientEvidenceCard.tsx
src/components/option7a/evidence/IngredientGroupSection.tsx
src/components/option7a/evidence/IngredientTableFull.tsx
src/components/option7a/evidence/HairSerumEvidenceSections.tsx
src/pages/option7a/ProductDetailPage.tsx
src/layouts/Option7ALayout.tsx
```

---

## Appendix — Build / git snapshot at packet creation

```
Branch:        option7a-phase-a-brand-reset
Last commit:   09e4bf6 (= main · no new commits)
Build status:  ✅ tsc && vite build PASS · 1697 modules · 4.41s
Bundle:        index-CvP31op_.css 89.34 kB (gzip 14.40 kB)
               index-Dcxcw3YD.js  681.71 kB (gzip 169.51 kB)
Forbidden grep: ZERO user-facing matches (all hits are in
                FORBIDDEN_PHRASES registry definitions, claimGuidelines
                red-light entries, or JSDoc comments stripped at minify)
Soft-risk grep: 5 remaining matches · all in honest-disclaimer or scientific-
                term context (anagen-phase reference, "ไม่มีหลักฐานว่ากระตุ้น"
                negative claim qualifier)
Working tree:  Many uncommitted Phase 1.7 → Phase A-Review changes
               · branch `option7a-phase-a-brand-reset` carries everything
NOT committed · NOT pushed
```

---

> **End of packet.** Last updated: 2026-05-18 · Phase A-Review checkpoint.
> If the packet is older than your task, ask owner: *"This handoff packet is from <date>. Is anything in §3 (Brand Doctrine), §7 (Claim Rules), or §9 (Next Steps) different now?"*
