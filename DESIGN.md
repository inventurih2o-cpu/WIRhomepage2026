# WIR - Water Is Right Foundation: Website-Architektur & Design-Spezifikation

## 1. Projektübersicht

**Projekt:** Relaunch der WIR Foundation Homepage 2026
**Ziel:** Professionelle, SEO-optimierte Website mit emotionaler Ansprache, interaktiven Spendenelementen und dynamischen Projektinhalten.
**Sprache:** Deutsch (primär), Englisch (sekundär, Team-Titel bereits zweisprachig)

---

## 2. Tech-Stack

| Komponente | Technologie | Begründung |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | SSR/SSG für SEO, React für Interaktivität |
| **Sprache** | TypeScript | Typsicherheit, bessere DX |
| **Styling** | Tailwind CSS 4 | Rapid Prototyping, responsive Design |
| **Animationen** | Framer Motion | Scroll-Animationen, Übergänge |
| **CMS** | MDX / Content Layer | News, Projekte, Team-Daten als strukturierter Content |
| **Formulare** | React Hook Form + Zod | Sichere Spendenformulare mit Validierung |
| **E-Mail** | Resend / Nodemailer | Newsletter, Kontaktformulare |
| **Hosting** | Vercel | Edge-optimiert, schnelle Deployments |
| **Analytics** | Plausible (datenschutzkonform) | DSGVO-konform, kein Cookie-Banner nötig |
| **Icons** | Lucide React | Konsistente, leichte Icons |

---

## 3. Seitenstruktur (Sitemap)

```
/                          → Homepage (Landing Page)
├── /kultur-der-wartung     → Säule 1: Culture of Maintenance
├── /drinkwater-givewater   → Säule 2: Drinkwater GiveWater
├── /kraft-der-musik        → Säule 3: Die Kraft der Musik
├── /projekte               → Unsere Projekte (News & Updates)
│   └── /projekte/[slug]    → Einzelnes Projekt / News-Artikel
├── /team                   → Unser Team & Ambassadors
├── /spenden                → Spenden & Mitwirken
├── /partner                → Partner & Support
├── /impressum              → Impressum
├── /datenschutz            → Datenschutzerklärung
└── /kontakt                → Kontaktformular (optional, oder in Footer)
```

---

## 4. Verzeichnisstruktur

```
WIRhomepage2026/
├── public/
│   ├── images/
│   │   ├── team/                # Teamfotos
│   │   ├── partners/            # Partner-Logos
│   │   ├── projects/            # Projektfotos
│   │   ├── hero/                # Hero-Bilder
│   │   └── og/                  # Open Graph Images
│   ├── fonts/                   # Custom Fonts
│   └── favicon.ico
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx           # Root Layout (Header, Footer)
│   │   ├── page.tsx             # Homepage
│   │   ├── kultur-der-wartung/
│   │   │   └── page.tsx
│   │   ├── drinkwater-givewater/
│   │   │   └── page.tsx
│   │   ├── kraft-der-musik/
│   │   │   └── page.tsx
│   │   ├── projekte/
│   │   │   ├── page.tsx         # Projektübersicht
│   │   │   └── [slug]/
│   │   │       └── page.tsx     # Einzelprojekt
│   │   ├── team/
│   │   │   └── page.tsx
│   │   ├── spenden/
│   │   │   └── page.tsx
│   │   ├── partner/
│   │   │   └── page.tsx
│   │   ├── impressum/
│   │   │   └── page.tsx
│   │   ├── datenschutz/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── contact/
│   │       │   └── route.ts     # Kontaktformular API
│   │       ├── newsletter/
│   │       │   └── route.ts     # Newsletter Anmeldung
│   │       └── donation/
│   │           └── route.ts     # Spenden-Tracking
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Navigation mit Mobile Menu
│   │   │   ├── Footer.tsx       # Footer mit Kontakt, Social, Legal
│   │   │   └── Navigation.tsx   # Desktop & Mobile Nav
│   │   ├── home/
│   │   │   ├── HeroSection.tsx          # Hero mit Video/Bild + CTA
│   │   │   ├── MissionStatement.tsx     # "Warum wir tun, was wir tun"
│   │   │   ├── PillarsOverview.tsx      # 3 Säulen Übersicht (Cards)
│   │   │   ├── ImpactNumbers.tsx        # Animierte Zahlen (5 Mio Menschen etc.)
│   │   │   ├── PartnershipCTA.tsx       # Abschluss-CTA Sektion
│   │   │   └── LatestNews.tsx           # Neueste Projekt-News
│   │   ├── pillars/
│   │   │   ├── PillarHero.tsx           # Wiederverwendbarer Säulen-Header
│   │   │   ├── PillarContent.tsx        # Content-Sektion mit Icons
│   │   │   └── PillarCTA.tsx            # Säulen-spezifischer CTA
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx          # Projekt-Karte für Übersicht
│   │   │   ├── ProjectFilter.tsx        # Filter & Sortierung
│   │   │   ├── ProjectTimeline.tsx      # Fortschritts-Timeline
│   │   │   └── NewsletterSignup.tsx     # Newsletter-Anmeldung
│   │   ├── team/
│   │   │   ├── TeamMemberCard.tsx       # Kernteam-Karte
│   │   │   ├── AmbassadorCard.tsx       # Ambassador-Karte
│   │   │   └── TeamGrid.tsx            # Grid-Layout
│   │   ├── donate/
│   │   │   ├── ImpactCalculator.tsx     # "Euro-Mensch-Rechner" Slider
│   │   │   ├── FundingProgress.tsx      # Projekt-Fortschrittsbalken
│   │   │   ├── WaterDropTree.tsx        # Virtueller Wassertropfen-Baum
│   │   │   ├── DonationForm.tsx         # Spendenformular
│   │   │   └── DonationOptions.tsx      # Einmalig/Regelmäßig/Sach
│   │   ├── partners/
│   │   │   ├── PartnerGrid.tsx          # Partner-Logo-Grid
│   │   │   └── PartnerCard.tsx          # Einzelner Partner
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Section.tsx              # Wiederverwendbare Sektion
│   │       ├── SectionHeading.tsx
│   │       ├── Slider.tsx               # Range Slider
│   │       ├── ProgressBar.tsx
│   │       ├── Badge.tsx
│   │       ├── Modal.tsx
│   │       └── AnimatedCounter.tsx      # Zahlen-Animation
│   ├── content/
│   │   ├── projects/                    # MDX Projektartikel
│   │   │   ├── brunnen-region-y.mdx
│   │   │   └── ...
│   │   ├── news/                        # MDX News-Artikel
│   │   │   └── ...
│   │   └── data/
│   │       ├── team.ts                  # Team-Daten
│   │       ├── ambassadors.ts           # Ambassador-Daten
│   │       ├── partners.ts              # Partner-Daten
│   │       └── seo.ts                   # SEO-Keywords & Meta pro Seite
│   ├── lib/
│   │   ├── utils.ts                     # Utility-Funktionen
│   │   ├── constants.ts                 # Globale Konstanten
│   │   └── types.ts                     # TypeScript-Typen
│   └── styles/
│       └── globals.css                  # Tailwind + Custom Styles
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── DESIGN.md                            # Dieses Dokument
```

---

## 5. Komponenten-Design (Detailspezifikation)

### 5.1 Homepage (`/`)

```
┌─────────────────────────────────────────────┐
│  HEADER: Logo | Navigation | Sprache | CTA  │
├─────────────────────────────────────────────┤
│                                             │
│  HERO SECTION                               │
│  ┌─────────────────────────────────────┐    │
│  │  Fullscreen Video/Bild              │    │
│  │  "Wasser ist ein Menschenrecht"     │    │
│  │  Subtitle + CTA Buttons             │    │
│  │  [Jetzt Spenden] [Mehr erfahren]    │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  MISSION STATEMENT                          │
│  "Warum wir tun, was wir tun..."           │
│  + Animierte Impact-Zahlen                  │
│  (5 Mio+ Menschen | X Brunnen | Y Länder)  │
│                                             │
│  DIE 3 SÄULEN (Cards mit Hover-Effekt)     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ Culture  │ │Drinkwater│ │ Kraft d. │    │
│  │ of Main- │ │GiveWater │ │  Musik   │    │
│  │ tenance  │ │          │ │          │    │
│  │ [→ mehr] │ │ [→ mehr] │ │ [→ mehr] │    │
│  └──────────┘ └──────────┘ └──────────┘    │
│                                             │
│  AKTUELLE PROJEKTE / NEWS                   │
│  (Karussell oder Grid, 3 neueste Artikel)   │
│                                             │
│  PARTNERSCHAFTS-CTA                         │
│  "Ihre Partnerschaft: Ein innovativer..."   │
│  [Kontaktieren Sie uns]                     │
│                                             │
├─────────────────────────────────────────────┤
│  FOOTER                                     │
│  Kontakt | Social | Legal | Newsletter      │
└─────────────────────────────────────────────┘
```

### 5.2 Spenden-Seite (`/spenden`) - Interaktive Elemente

#### Euro-Mensch-Rechner (`ImpactCalculator.tsx`)
```
┌─────────────────────────────────────────┐
│  Ihr Beitrag macht den Unterschied      │
│                                         │
│  ←━━━━━━━●━━━━━━━━━━━→  25 €           │
│  5€   10€   25€   50€   100€   Frei    │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │  💧 83 Tage sauberes Wasser    │    │
│  │  👤 für 1 Menschen              │    │
│  │  🏠 oder 3 Familien für 1 Tag  │    │
│  └─────────────────────────────────┘    │
│                                         │
│  [Jetzt 25 € Spenden →]                │
└─────────────────────────────────────────┘
```

**Logik:** `Tage = Betrag * 3.2` (basierend auf 5€ = 16 Tage)

#### Projekt-Fortschrittsbalken (`FundingProgress.tsx`)
```
┌─────────────────────────────────────────┐
│  Projekt: Brunnen Kajiado County        │
│  ████████████████░░░░░░  72%            │
│  36.000 € von 50.000 € erreicht        │
│  [Dieses Projekt unterstützen →]        │
├─────────────────────────────────────────┤
│  Projekt: Wassersystem Mombasa          │
│  ██████████░░░░░░░░░░░░  45%            │
│  22.500 € von 50.000 € erreicht        │
│  [Dieses Projekt unterstützen →]        │
└─────────────────────────────────────────┘
```

#### Virtueller Wassertropfen-Baum (`WaterDropTree.tsx`)
```
┌─────────────────────────────────────────┐
│         🌳 Unser Spendenbaum            │
│                                         │
│  Interaktive SVG/Canvas-Visualisierung  │
│  - Jeder Spender = ein Wassertropfen    │
│  - Hover zeigt Name + Betrag (optional) │
│  - Wächst mit jeder neuen Spende        │
│  - Animiert beim Laden                  │
│                                         │
│  Bereits 1.247 Tropfen gesammelt!       │
└─────────────────────────────────────────┘
```

### 5.3 Team-Seite (`/team`)

```
┌─────────────────────────────────────────┐
│  KERNTEAM (prominente Cards)            │
│  ┌────────┐ ┌────────┐ ┌────────┐      │
│  │ Foto   │ │ Foto   │ │ Foto   │      │
│  │ Rolf   │ │ Karun  │ │ Jeanne │ ...  │
│  │ Founder│ │ COO    │ │ Assist.│      │
│  │ Bio... │ │ Bio... │ │ Bio... │      │
│  └────────┘ └────────┘ └────────┘      │
│                                         │
│  AMBASSADORS (kompakteres Grid)         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │
│  │ Foto │ │ Foto │ │ Foto │ │ Foto │   │
│  │ Name │ │ Name │ │ Name │ │ Name │   │
│  │ Rolle│ │ Rolle│ │ Rolle│ │ Rolle│   │
│  └──────┘ └──────┘ └──────┘ └──────┘   │
│  (14 Ambassadors im responsive Grid)    │
└─────────────────────────────────────────┘
```

---

## 6. Datenmodelle (TypeScript)

```typescript
// Team
interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleDE: string;
  bio: string;
  image: string;
  type: 'core' | 'ambassador';
  socialLinks?: { platform: string; url: string }[];
  quote?: string;
}

// Projekte
interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;        // MDX content
  region: string;
  country: string;
  status: 'active' | 'completed' | 'planned';
  fundingGoal?: number;
  fundingCurrent?: number;
  impactPeople?: number;
  images: string[];
  date: string;
  tags: string[];
}

// Partner
interface Partner {
  id: string;
  name: string;
  description: string;
  logo: string;
  url: string;
  contactPerson?: string;
}

// Spende
interface DonationOption {
  type: 'onetime' | 'recurring' | 'material';
  amounts: number[];       // Vorschlagsbeträge
  customAmount: boolean;
  impactFactor: number;    // Tage Wasser pro Euro
}

// News
interface NewsItem {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image?: string;
  category: 'project' | 'event' | 'press' | 'general';
  tags: string[];
}
```

---

## 7. SEO-Strategie

### Meta-Daten pro Seite

| Seite | Title | Keywords (Fokus) |
|---|---|---|
| Homepage | WIR - Water Is Right Foundation \| Sauberes Wasser für alle | Wasserprojekte, Menschenrecht Wasser, Stiftung |
| Culture of Maintenance | Culture of Maintenance \| WIR Foundation | Culture of Maintenance, Wartungskultur, nachhaltige Wasserversorgung |
| Drinkwater GiveWater | Drinkwater GiveWater \| WIR Foundation | Drinkwater GiveWater, CSR Standard, Wassergerechtigkeit |
| Kraft der Musik | Die Kraft der Musik \| WIR Foundation | Wasserkonzerte, Künstlermobilisierung, Lifestyle-for-Reason |
| Projekte | Unsere Projekte \| WIR Foundation | Wasserprojekte aktuell, Projekterfolge |
| Team | Unser Team \| WIR Foundation | WIR Team, Gründer Wasserprojekte, Künstler für Wasser |
| Spenden | Spenden & Mitwirken \| WIR Foundation | Wasser spenden, Brunnen Patenschaft |
| Partner | Partner & Freunde \| WIR Foundation | Unternehmenspartnerschaften, freiwilliger Beitrag |

### Technische SEO
- **Structured Data:** Organization, NonprofitOrganization (JSON-LD)
- **Sitemap:** Automatisch generiert via Next.js
- **robots.txt:** Korrekt konfiguriert
- **Open Graph & Twitter Cards:** Pro Seite definiert
- **Canonical URLs:** Automatisch
- **Ladezeit:** < 2s (Lighthouse Score > 90)

---

## 8. Navigation

### Desktop
```
[Logo: WIR]  Mission  Säulen ▾  Projekte  Team  Partner  [Spenden →]
                      ├─ Culture of Maintenance
                      ├─ Drinkwater GiveWater
                      └─ Die Kraft der Musik
```

### Mobile (Hamburger Menu)
```
[Logo: WIR]                              [☰]
─────────────────────────────────
│ Mission                        │
│ Unsere Säulen                  │
│   ├─ Culture of Maintenance    │
│   ├─ Drinkwater GiveWater      │
│   └─ Die Kraft der Musik       │
│ Projekte                       │
│ Team                           │
│ Partner                        │
│ ─────────────────────          │
│ [Jetzt Spenden →]              │
│ ─────────────────────          │
│ DE | EN                        │
─────────────────────────────────
```

---

## 9. Design-System (Visuelles Konzept)

### Farbpalette

| Rolle | Farbe | Hex | Verwendung |
|---|---|---|---|
| **Primary** | Wasserblau | `#0077B6` | CTAs, Links, Säulen-Akzent |
| **Primary Dark** | Tiefblau | `#023E8A` | Header, Footer, Hover |
| **Primary Light** | Hellblau | `#90E0EF` | Hintergründe, Badges |
| **Secondary** | Warm Gold | `#D4A843` | Akzente, Highlights |
| **Success** | Grün | `#2D6A4F` | Fortschritt, Positiv |
| **Background** | Off-White | `#FAFBFC` | Haupthintergrund |
| **Surface** | Weiß | `#FFFFFF` | Cards, Overlays |
| **Text Primary** | Dunkelgrau | `#1A1A2E` | Haupttext |
| **Text Secondary** | Mittelgrau | `#6B7280` | Untertitel, Beschreibungen |

### Typografie

| Element | Font | Größe | Gewicht |
|---|---|---|---|
| H1 | Inter / Outfit | 48-64px | 700 (Bold) |
| H2 | Inter / Outfit | 36-48px | 600 (Semibold) |
| H3 | Inter / Outfit | 24-32px | 600 |
| Body | Inter | 16-18px | 400 (Regular) |
| Small | Inter | 14px | 400 |
| CTA | Inter | 16-18px | 600 |

### Spacing & Grid
- **Container:** max-width 1280px, padding 1.5rem
- **Sections:** padding-y 5rem (Desktop), 3rem (Mobile)
- **Grid:** 12-Spalten CSS Grid / Flexbox
- **Breakpoints:** sm: 640px, md: 768px, lg: 1024px, xl: 1280px

---

## 10. Content-Daten (Initial)

### Team-Daten (`content/data/team.ts`)

```typescript
export const coreTeam: TeamMember[] = [
  {
    id: 'rolf-stahlhofen',
    name: 'Rolf Stahlhofen',
    role: 'Founder and Executive Board',
    roleDE: 'Gründer und Vorstand',
    bio: 'Co-Founder der Söhne Mannheims, UN-Habitat Messenger of Truth.',
    image: '/images/team/rolf-stahlhofen.jpg',
    type: 'core',
  },
  {
    id: 'karun-koernig',
    name: 'Karun Koernig',
    role: 'COO',
    roleDE: 'COO',
    bio: '',
    image: '/images/team/karun-koernig.jpg',
    type: 'core',
  },
  {
    id: 'jeanne-von-walter',
    name: 'Jeanne von Walter',
    role: 'Assistant to the Board and Management Europe',
    roleDE: 'Assistenz des Vorstands und Management Europa',
    bio: '',
    image: '/images/team/jeanne-von-walter.jpg',
    type: 'core',
  },
  {
    id: 'nancy-sikukuu',
    name: 'Nancy Sikukuu',
    role: 'Head of Projects - Africa and Asia',
    roleDE: 'Leiterin Projekte - Afrika und Asien',
    bio: '',
    image: '/images/team/nancy-sikukuu.jpg',
    type: 'core',
  },
];
```

### Ambassador-Daten

```typescript
export const ambassadors: TeamMember[] = [
  { id: 'christian-nienhaus', name: 'Christian Nienhaus', role: 'Künstler', ... },
  { id: 'henning-baum', name: 'Henning Baum', role: 'Schauspieler', ... },
  { id: 'gregor-meyle', name: 'Gregor Meyle', role: 'Musiker', ... },
  { id: 'flo-mega', name: 'Flo Mega', role: 'Musiker', ... },
  { id: 'arno-koester', name: 'Arno Köster', role: 'Udo Lindenberg Foundation', ... },
  { id: 'metaphysics', name: 'Metaphysics', role: 'Rapper & Musikproduzent', ... },
  { id: 'gastone', name: 'Gastone', role: 'Musiker', ... },
  { id: 'nelson-mueller', name: 'Nelson Müller', role: 'Sternekoch & Sänger', ... },
  { id: 'mousse-t', name: 'Mousse T', role: 'Musikproduzent & DJ', ... },
  { id: 'udo-lindenberg', name: 'Udo Lindenberg', role: 'Sänger', ... },
  { id: 'max-mutzke', name: 'Max Mutzke', role: 'Sänger', ... },
  { id: 'victoria-jancke', name: 'Victoria Jancke', role: 'Schauspielerin & Model', ... },
  { id: 'buelent-ceylan', name: 'Bülent Ceylan', role: 'Comedian', ... },
  { id: 'david-lackner', name: 'David Lackner', role: 'Rennfahrer', ... },
];
```

### Partner-Daten (`content/data/partners.ts`)

```typescript
export const partners: Partner[] = [
  {
    id: 'mff-schanktechnik',
    name: 'MFF Schanktechnik',
    description: 'Dienstleister für innovative WIR Wasserautomaten in Deutschland. GF Michael Neeb.',
    logo: '/images/partners/mff.png',
    url: 'https://www.mff-schanktechnik.de/',
  },
  {
    id: 'opta-data',
    name: 'Opta Data',
    description: '',
    logo: '/images/partners/opta-data.png',
    url: 'https://www.optadata.de/',
  },
  {
    id: 'haus-des-stiftens',
    name: 'Haus des Stiftens',
    description: '',
    logo: '/images/partners/haus-des-stiftens.png',
    url: 'https://www.hausdesstiftens.org/',
  },
  {
    id: 'techem',
    name: 'Techem',
    description: '',
    logo: '/images/partners/techem.png',
    url: 'https://www.techem.com/',
  },
  {
    id: 'cervo-zermatt',
    name: 'Cervo Zermatt',
    description: '',
    logo: '/images/partners/cervo.png',
    url: 'https://cervo.swiss/de',
  },
  {
    id: 'wasgermany',
    name: 'Wasgermany',
    description: '',
    logo: '/images/partners/wasgermany.png',
    url: 'https://wasgermany.com/',
  },
  {
    id: 'rotary-essen-ruhr',
    name: 'Rotary Essen-Ruhr',
    description: '',
    logo: '/images/partners/rotary.png',
    url: 'https://essen-ruhr.rotary.de/',
  },
];
```

---

## 11. Footer-Spezifikation

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [WIR Logo]              Seiten           Kontakt           │
│                          ──────           ───────           │
│  Water Is Right           Mission          WIR Foundation   │
│  Foundation               Säulen           60325 Frankfurt  │
│                           Projekte         am Main          │
│  Sauberes Wasser          Team             Im stillen       │
│  für alle.                Partner          Winkel 10, Essen │
│                           Spenden                           │
│                                            contact@         │
│  [FB] [IG] [YT] [LI]                      waterisright.org │
│                                            +49 175 4000818  │
│                                                             │
│  ──────────────────────────────────────────────────────────  │
│  Bankverbindung: WIR - Water Is Right Stiftung              │
│  IBAN: DE 86 3605 0105 0002 7348 12 | Sparkasse Essen      │
│  ──────────────────────────────────────────────────────────  │
│                                                             │
│  © 2026 WIR Foundation | Impressum | Datenschutz            │
└─────────────────────────────────────────────────────────────┘
```

---

## 12. Performance & Accessibility

### Performance-Ziele
- **Lighthouse Score:** > 90 (alle Kategorien)
- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1
- **Bildoptimierung:** Next.js Image mit WebP/AVIF
- **Code Splitting:** Automatisch via Next.js App Router

### Accessibility (WCAG 2.1 AA)
- Semantisches HTML (header, nav, main, footer, article, section)
- ARIA-Labels für interaktive Elemente
- Tastatur-Navigation
- Kontrastverhältnis > 4.5:1
- Alt-Texte für alle Bilder
- Skip-to-Content Link

---

## 13. Implementierungs-Reihenfolge

### Phase 1: Foundation (Woche 1-2)
1. Next.js Projekt Setup mit TypeScript & Tailwind
2. Design-System (Farben, Typografie, UI-Komponenten)
3. Layout (Header, Footer, Navigation)
4. Homepage (Hero, Mission, Säulen-Übersicht)

### Phase 2: Kernseiten (Woche 3-4)
5. Drei Säulen-Seiten (Culture of Maintenance, Drinkwater GiveWater, Kraft der Musik)
6. Team-Seite
7. Partner-Seite

### Phase 3: Interaktive Features (Woche 5-6)
8. Spenden-Seite mit Euro-Mensch-Rechner
9. Projekt-Fortschrittsbalken
10. Virtueller Wassertropfen-Baum
11. Spendenformular

### Phase 4: Content & Launch (Woche 7-8)
12. Projekte-Seite mit MDX-Content
13. SEO-Optimierung & Structured Data
14. Impressum & Datenschutz
15. Testing, Performance-Optimierung, Launch

---

## 14. Nächste Schritte

Nach Genehmigung dieses Designs:
1. → `/sc:implement` für Phase 1 (Projekt-Setup & Design-System)
2. → Content-Sammlung (Bilder, Texte, Logos) parallel starten
3. → Hosting-Setup (Vercel-Account, Domain-Konfiguration)
