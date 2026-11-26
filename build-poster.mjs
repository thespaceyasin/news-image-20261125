// V3 Broadsheet poster generator for Wednesday 25 November 2026 (00:00-23:59 UTC)
// Authored from scratch for make.fun news-image-20261125.
// High-contrast dark-backdrop editorial visual showcase:
//   - Top KPI Hero Strip (6 bold sans figures) + 10-region color distribution ribbon
//   - 3 Dark-Backdrop Hero Visual Cards (with explicit data callouts + "Why it matters")
//   - 2x5 Dark-Contrasted Narrative Secondary Cards (10 storytelling illustrations, zero generic flat icons)
//   - Compact bottom strip: 13-pin Tom Patterson Natural Earth mini-map + 2-col 22-dispatch roundup (35 total)
//   - Clean 1-line neutral legend footer, all fonts >= 9.5px, lining sans-serif numerals everywhere.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const BUILD_DIR = join(ROOT, '.build');
const SCRATCH_PREVIEW =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\f9488b3d-9c3a-4e34-afcc-11cd661f248e\\scratch\\preview-300.png';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const REGION_COLORS = {
  'NORTH AMERICA': '#1D4E89',
  'EUROPE': '#2C5E3B',
  'MIDDLE EAST': '#A63A1E',
  'AFRICA': '#9A5B13',
  'LATIN AMERICA': '#6B3FA0',
  'EAST ASIA': '#B42318',
  'SOUTH ASIA': '#0E6B6B',
  'SE ASIA': '#B55D00',
  'OCEANIA': '#16658A',
  'WORLD & SPACE': '#2D3A6E',
};

// Proportional 10-region story distribution across all 35 verified stories
const REGION_DIST = [
  { region: 'NORTH AMERICA', count: 3 },
  { region: 'EUROPE', count: 6 },
  { region: 'MIDDLE EAST', count: 4 },
  { region: 'AFRICA', count: 4 },
  { region: 'LATIN AMERICA', count: 2 },
  { region: 'EAST ASIA', count: 3 },
  { region: 'SOUTH ASIA', count: 3 },
  { region: 'SE ASIA', count: 3 },
  { region: 'OCEANIA', count: 3 },
  { region: 'WORLD & SPACE', count: 4 },
];

// Top KPI Hero Strip — 6 unmistakable bold sans figures legible at 300x300
const KPI_STRIP = [
  { figure: '15%–35%', label: 'US 301 TARIFF PLAN', accent: '#1D4E89' },
  { figure: '-6.16%', label: 'SEOUL KOSPI CLOSE', accent: '#B42318' },
  { figure: '+26%', label: 'UK CAP TO £2,166', accent: '#B42318' },
  { figure: '31+', label: 'CAIRO TANKER DEAD', accent: '#9A5B13' },
  { figure: '9 DEAD', label: 'WEST JAVA MINE', accent: '#B55D00' },
  { figure: '+36%', label: 'DHAKA WAGE Tk 17k', accent: '#0E6B6B' },
];

// 3 Dark-Backdrop High-Contrast Hero Visual Cards (#1-#3)
const HERO_CARDS = [
  {
    pin: 1,
    region: 'NORTH AMERICA',
    status: 'OFFICIAL',
    agency: 'USTR · WashPost',
    headline: 'US proposes Section 301 tariffs of 15%–35% on 14 economies',
    summary:
      'USTR targets excess industrial capacity across Europe and Asia ahead of Jan 2027 public hearings.',
    why: 'Threatens global supply chains and retaliation from major allies and China.',
    art: () => `
      <svg viewBox="0 0 318 112" width="318" height="112" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="112" fill="#0F172A"/>
        <!-- Moonlit horizon & dark night ocean -->
        <rect x="0" y="84" width="318" height="28" fill="#162844"/>
        <line x1="0" y1="84" x2="318" y2="84" stroke="#3B82F6" stroke-width="1" opacity="0.5"/>
        <!-- Illuminated cargo container ship at sea -->
        <polygon points="8,82 132,82 120,97 16,97" fill="#334155" stroke="#94A3B8" stroke-width="0.9"/>
        <rect x="18" y="64" width="20" height="18" fill="#EF4444"/>
        <rect x="40" y="64" width="20" height="18" fill="#3B82F6"/>
        <rect x="62" y="64" width="20" height="18" fill="#F59E0B"/>
        <rect x="84" y="64" width="20" height="18" fill="#10B981"/>
        <rect x="28" y="46" width="20" height="17" fill="#2563EB"/>
        <rect x="50" y="46" width="20" height="17" fill="#DC2626"/>
        <rect x="72" y="46" width="20" height="17" fill="#D97706"/>
        <rect x="106" y="34" width="16" height="48" fill="#E2E8F0"/>
        <rect x="110" y="40" width="8" height="5" fill="#0F172A"/>
        <rect x="111" y="24" width="6" height="10" fill="#EF4444"/>
        <!-- Glowing crimson tariff wall -->
        <rect x="140" y="10" width="6" height="88" fill="#EF4444"/>
        <!-- Bold labeled country rate bars inside dark panel (all >= 11px bold Arial) -->
        <rect x="156" y="11" width="68" height="19" rx="2" fill="#2563EB"/>
        <text x="162" y="25" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">EU 15%</text>
        <rect x="156" y="34" width="90" height="19" rx="2" fill="#D97706"/>
        <text x="162" y="48" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">CHINA 20%</text>
        <rect x="156" y="57" width="112" height="19" rx="2" fill="#EA580C"/>
        <text x="162" y="71" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">INDIA 25%</text>
        <rect x="156" y="80" width="152" height="20" rx="2" fill="#DC2626"/>
        <text x="162" y="94.5" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#FFFFFF">VIETNAM 35%</text>
      </svg>`,
  },
  {
    pin: 2,
    region: 'EAST ASIA',
    status: 'CONFIRMED',
    agency: 'Reuters · AP',
    headline: 'Seoul KOSPI drops 6.16% in sharp AI semiconductor rout',
    summary:
      'South Korea\'s benchmark closes at 4,697.5 as memory chipmakers lead an Asia-wide tech slide.',
    why: 'Deepens investor doubts over whether massive AI hardware spending pays off.',
    art: () => `
      <svg viewBox="0 0 318 112" width="318" height="112" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="112" fill="#0F172A"/>
        <!-- Dark terminal chart grid -->
        <g stroke="#1E293B" stroke-width="1">
          <line x1="12" y1="22" x2="188" y2="22"/>
          <line x1="12" y1="48" x2="188" y2="48"/>
          <line x1="12" y1="74" x2="188" y2="74"/>
          <line x1="12" y1="98" x2="188" y2="98"/>
          <line x1="56" y1="12" x2="56" y2="100"/>
          <line x1="112" y1="12" x2="112" y2="100"/>
          <line x1="168" y1="12" x2="168" y2="100"/>
        </g>
        <!-- Glowing crimson market crash curve -->
        <polygon points="14,22 48,26 76,42 104,37 132,68 158,64 184,95 184,104 14,104" fill="#EF4444" opacity="0.22"/>
        <polyline points="14,22 48,26 76,42 104,37 132,68 158,64 184,95" fill="none" stroke="#F87171" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="189,98 175,97 184,84" fill="#F87171"/>
        <!-- Right-side dark ticker stack (>= 11.5px bold Arial, exact figures) -->
        <rect x="196" y="10" width="114" height="30" rx="2" fill="#DC2626"/>
        <text x="253" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">KOSPI -6.16%</text>
        <rect x="196" y="45" width="114" height="26" rx="2" fill="#1E293B" stroke="#EF4444" stroke-width="1.2"/>
        <text x="253" y="62.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FCA5A5">SK HYNIX -11.1%</text>
        <rect x="196" y="76" width="114" height="26" rx="2" fill="#1E293B" stroke="#EF4444" stroke-width="1.2"/>
        <text x="253" y="93.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FCA5A5">SAMSUNG -9.9%</text>
      </svg>`,
  },
  {
    pin: 3,
    region: 'WORLD & SPACE',
    status: 'CONFIRMED',
    agency: 'Xinhua · Al Jazeera',
    headline: 'Pakistan\'s first astronaut docks at China\'s Tiangong station',
    summary:
      'Shenzhou-24 launches at 00:18 UTC and docks at 03:56 UTC carrying Muhammad Zeeshan Ali.',
    why: 'First foreign crewmate aboard China\'s station, expanding Beijing\'s space diplomacy.',
    art: () => `
      <svg viewBox="0 0 318 112" width="318" height="112" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="112" fill="#0B1324"/>
        <!-- Crisp starfield -->
        <circle cx="20" cy="14" r="1.2" fill="#F8FAFC"/><circle cx="72" cy="20" r="1.1" fill="#F8FAFC"/>
        <circle cx="118" cy="12" r="1.4" fill="#FACC15"/><circle cx="182" cy="18" r="1.2" fill="#F8FAFC"/>
        <circle cx="272" cy="14" r="1.1" fill="#F8FAFC"/><circle cx="302" cy="76" r="1.2" fill="#F8FAFC"/>
        <!-- Luminous Earth curvature -->
        <path d="M 0,98 Q 159,66 318,98 L 318,112 L 0,112 Z" fill="#1D4ED8" opacity="0.72"/>
        <path d="M 0,98 Q 159,66 318,98" fill="none" stroke="#60A5FA" stroke-width="2.4"/>
        <!-- Tiangong orbital station -->
        <rect x="108" y="48" width="66" height="13" rx="2" fill="#F1F5F9"/>
        <rect x="133" y="40" width="16" height="29" fill="#CBD5E1"/>
        <rect x="118" y="14" width="14" height="34" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <rect x="150" y="14" width="14" height="34" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <rect x="118" y="61" width="14" height="30" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <rect x="150" y="61" width="14" height="30" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <!-- Shenzhou-24 capsule approaching dock -->
        <line x1="94" y1="54.5" x2="108" y2="54.5" stroke="#FACC15" stroke-width="2" stroke-dasharray="3 2"/>
        <polygon points="74,49 92,49 96,54.5 92,60 74,60" fill="#F59E0B"/>
        <rect x="52" y="48" width="22" height="13" fill="#E2E8F0"/>
        <rect x="58" y="32" width="10" height="16" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <rect x="58" y="61" width="10" height="16" fill="#2563EB" stroke="#93C5FD" stroke-width="1"/>
        <!-- Crisp Pakistan & China flag badges -->
        <rect x="12" y="14" width="34" height="22" fill="#0F764A" stroke="#F8FAFC" stroke-width="0.8"/>
        <rect x="12" y="14" width="9" height="22" fill="#FFFFFF"/>
        <circle cx="32" cy="25" r="5.5" fill="#FFFFFF"/>
        <circle cx="34" cy="24" r="4.6" fill="#0F764A"/>
        <rect x="12" y="42" width="34" height="22" fill="#DC2626" stroke="#F8FAFC" stroke-width="0.8"/>
        <circle cx="20" cy="49" r="3" fill="#FACC15"/>
        <circle cx="27" cy="47" r="1.2" fill="#FACC15"/><circle cx="29" cy="51" r="1.2" fill="#FACC15"/>
        <circle cx="27" cy="55" r="1.2" fill="#FACC15"/>
        <!-- Clean non-time dual callout (zero launch/docking clock conflict) -->
        <rect x="190" y="16" width="118" height="24" rx="2" fill="#1E293B" stroke="#FACC15" stroke-width="1.2"/>
        <text x="249" y="32.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#FDE047">SHENZHOU-24</text>
        <rect x="190" y="45" width="118" height="24" rx="2" fill="#F59E0B"/>
        <text x="249" y="61.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#0F172A">TIANGONG</text>
      </svg>`,
  },
];

// Row 2: 5 High-Contrast Narrative Secondary Visual Cards (#4-#8)
const SECONDARY_ROW_1 = [
  {
    pin: 4,
    region: 'AFRICA',
    status: 'CONFIRMED',
    agency: 'Guardian',
    headline: 'Cairo tanker blast kills 31+',
    summary: 'Fuel truck overturns on Giza Ring Road at 16:08 UTC, engulfing 25+ vehicles.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#141C2B"/>
        <!-- Night sky smoke plume -->
        <circle cx="76" cy="36" r="22" fill="#334155" opacity="0.65"/>
        <circle cx="102" cy="28" r="18" fill="#475569" opacity="0.5"/>
        <!-- Blazing fireball -->
        <path d="M 46,66 Q 60,18 80,40 Q 92,10 110,44 Q 124,28 134,66 Z" fill="#DC2626"/>
        <path d="M 60,66 Q 74,32 88,48 Q 98,28 114,66 Z" fill="#F97316"/>
        <path d="M 74,66 Q 84,44 92,54 Q 98,42 106,66 Z" fill="#FACC15"/>
        <!-- Elevated Ring Road overpass & overturned tanker -->
        <rect x="0" y="66" width="192" height="10" fill="#334155"/>
        <line x1="6" y1="71" x2="186" y2="71" stroke="#FACC15" stroke-width="1.6" stroke-dasharray="9 6"/>
        <rect x="20" y="76" width="12" height="16" fill="#475569"/>
        <rect x="150" y="76" width="12" height="16" fill="#475569"/>
        <rect x="14" y="51" width="46" height="14" rx="6" fill="#94A3B8" stroke="#0F172A" stroke-width="1.2" transform="rotate(-9 37 58)"/>
        <!-- Bold dark-framed banner -->
        <rect x="102" y="8" width="82" height="24" rx="2" fill="#DC2626"/>
        <text x="143" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">31+ DEAD</text>
      </svg>`,
  },
  {
    pin: 5,
    region: 'OCEANIA',
    status: 'OFFICIAL',
    agency: 'Al Jazeera',
    headline: 'AU–Solomons A$740m pact',
    summary: '10-year Canberra security treaty bars foreign military bases.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#0E2233"/>
        <!-- Subtle radar ocean rings -->
        <circle cx="96" cy="54" r="56" fill="none" stroke="#1E4B6E" stroke-width="1"/>
        <circle cx="96" cy="54" r="34" fill="none" stroke="#1E4B6E" stroke-width="1"/>
        <!-- Glowing Australia & Solomons silhouettes -->
        <polygon points="14,56 28,36 52,38 64,28 80,44 76,66 56,74 40,64 22,66" fill="#38BDF8"/>
        <circle cx="104" cy="36" r="4.5" fill="#34D399"/><circle cx="116" cy="42" r="5" fill="#34D399"/>
        <!-- Gold treaty corridor -->
        <path d="M 64,34 Q 86,16 106,34" fill="none" stroke="#FACC15" stroke-width="3" stroke-dasharray="5 3"/>
        <!-- Shield lock emblem -->
        <path d="M 142,46 L 164,46 L 164,63 Q 164,74 153,80 Q 142,74 142,63 Z" fill="#FACC15"/>
        <path d="M 147,62 L 152,67 L 159,55" fill="none" stroke="#0E2233" stroke-width="3" stroke-linecap="round"/>
        <rect x="102" y="8" width="82" height="24" rx="2" fill="#0284C7"/>
        <text x="143" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">A$740m</text>
      </svg>`,
  },
  {
    pin: 6,
    region: 'EUROPE',
    status: 'OFFICIAL',
    agency: 'EU · UK CMA',
    headline: 'Fragrance cartel fined €570m+',
    summary: 'EU (€471.9m) & UK (£85m) penalize Givaudan, Firmenich, and IFF.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#131E29"/>
        <!-- Illuminated shelf line -->
        <rect x="8" y="80" width="176" height="4" fill="#334155"/>
        <!-- Three glowing luxury fragrance bottles (shifted clear of banner) -->
        <rect x="14" y="45" width="22" height="35" rx="3" fill="#34D399"/>
        <rect x="20" y="35" width="10" height="10" fill="#FACC15"/>
        <rect x="44" y="39" width="24" height="41" rx="3" fill="#60A5FA"/>
        <rect x="51" y="29" width="10" height="10" fill="#FACC15"/>
        <rect x="76" y="45" width="22" height="35" rx="3" fill="#FBBF24"/>
        <rect x="82" y="35" width="10" height="10" fill="#E2E8F0"/>
        <!-- Bold crimson antitrust cartel slash across bottles -->
        <line x1="10" y1="76" x2="104" y2="33" stroke="#EF4444" stroke-width="4.2"/>
        <!-- Regulatory fine gold seal on right -->
        <circle cx="148" cy="59" r="17" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/>
        <text x="148" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#FACC15">€£</text>
        <rect x="98" y="8" width="86" height="24" rx="2" fill="#16A34A"/>
        <text x="141" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">€570m+</text>
      </svg>`,
  },
  {
    pin: 7,
    region: 'EUROPE · UK',
    status: 'OFFICIAL',
    agency: 'Ofgem',
    headline: 'UK energy cap jumps 26% to £2,166',
    summary: 'Ofgem hikes Jan–Mar 2027 typical annual bill from £1,723.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#141B26"/>
        <!-- Illuminated British house & lightning bolt -->
        <polygon points="8,54 38,28 68,54 68,84 8,84" fill="#334155" stroke="#94A3B8" stroke-width="1"/>
        <polygon points="40,39 28,59 37,59 33,76 51,53 41,53" fill="#FACC15"/>
        <!-- Surging bill jump chart (£1,723 -> £2,166) -->
        <rect x="86" y="60" width="28" height="24" fill="#64748B"/>
        <rect x="124" y="40" width="28" height="44" fill="#EF4444"/>
        <polyline points="86,54 124,38 164,36" fill="none" stroke="#FACC15" stroke-width="2.8"/>
        <polygon points="170,36 159,30 161,42" fill="#FACC15"/>
        <rect x="78" y="8" width="106" height="24" rx="2" fill="#DC2626"/>
        <text x="131" y="24.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">+26% £2,166</text>
      </svg>`,
  },
  {
    pin: 8,
    region: 'SE ASIA',
    status: 'CONFIRMED',
    agency: 'WashPost',
    headline: 'Bogor mine flood kills 9, traps 17+',
    summary: 'Overflowing river floods 100m illegal West Java gold shaft.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#131B26"/>
        <!-- Geological strata hillside cross-section -->
        <polygon points="0,38 82,38 112,92 0,92" fill="#5C4033"/>
        <polygon points="0,62 94,62 112,92 0,92" fill="#3E2A21"/>
        <!-- Deep 100m vertical timber-framed gold shaft -->
        <rect x="22" y="38" width="38" height="54" fill="#0B111A"/>
        <line x1="20" y1="38" x2="62" y2="38" stroke="#F59E0B" stroke-width="4"/>
        <line x1="22" y1="50" x2="60" y2="50" stroke="#92400E" stroke-width="2"/>
        <!-- Gold seam glint deep in shaft wall -->
        <polygon points="12,72 19,70 17,77 10,78" fill="#FACC15"/>
        <polygon points="64,76 72,73 70,81 63,82" fill="#FACC15"/>
        <!-- Rushing river wave cascading over rim into shaft -->
        <path d="M 74,40 Q 108,30 144,40 T 192,40 L 192,92 L 74,92 Z" fill="#0EA5E9" opacity="0.85"/>
        <path d="M 78,40 Q 62,32 52,58" fill="none" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/>
        <path d="M 22,58 Q 41,49 60,58 L 60,92 L 22,92 Z" fill="#38BDF8"/>
        <rect x="78" y="8" width="106" height="24" rx="2" fill="#D97706"/>
        <text x="131" y="24.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">9 DEAD · 17+</text>
      </svg>`,
  },
];

// Row 3: 5 High-Contrast Narrative Secondary Visual Cards (#9-#13)
const SECONDARY_ROW_2 = [
  {
    pin: 9,
    region: 'SOUTH ASIA',
    status: 'OFFICIAL',
    agency: 'WashPost',
    headline: 'Dhaka lifts garment wage to Tk 17,000',
    summary: '36% hike from Tk 12,500 after protests; unions demand higher pay.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#0D2126"/>
        <!-- Lit sawtooth garment factory skyline -->
        <polygon points="10,84 10,48 34,34 34,48 58,34 58,48 82,34 82,84" fill="#14B8A6"/>
        <rect x="20" y="58" width="10" height="14" fill="#FEF08A"/>
        <rect x="40" y="58" width="10" height="14" fill="#FEF08A"/>
        <rect x="60" y="58" width="10" height="14" fill="#FEF08A"/>
        <!-- Rising pay bar step with +36% surge arrow -->
        <rect x="96" y="62" width="24" height="22" fill="#475569"/>
        <rect x="134" y="42" width="24" height="42" fill="#2DD4BF"/>
        <line x1="108" y1="56" x2="142" y2="39" stroke="#FACC15" stroke-width="2.6"/>
        <polygon points="148,36 137,35 141,45" fill="#FACC15"/>
        <rect x="94" y="8" width="90" height="24" rx="2" fill="#0F766E"/>
        <text x="139" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">Tk 17,000</text>
      </svg>`,
  },
  {
    pin: 10,
    region: 'EUROPE',
    status: 'CONFIRMED',
    agency: 'Guardian',
    headline: 'Russian strikes darken 5 Ukraine regions',
    summary: 'Overnight drone and missile waves hit Odesa, Kharkiv & Donetsk grids.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#0E1522"/>
        <!-- Darkened Ukrainian apartment blocks in background blackout -->
        <rect x="116" y="54" width="22" height="32" fill="#1E293B"/>
        <rect x="142" y="46" width="20" height="40" fill="#1E293B"/>
        <rect x="166" y="58" width="18" height="28" fill="#1E293B"/>
        <rect x="122" y="62" width="4" height="5" fill="#334155"/><rect x="130" y="62" width="4" height="5" fill="#334155"/>
        <rect x="148" y="54" width="4" height="5" fill="#334155"/><rect x="148" y="64" width="4" height="5" fill="#475569"/>
        <rect x="171" y="65" width="4" height="5" fill="#334155"/>
        <!-- Fractured power pylon against winter night -->
        <g stroke="#CBD5E1" stroke-width="2.2" fill="none">
          <line x1="46" y1="16" x2="28" y2="86"/><line x1="46" y1="16" x2="64" y2="86"/>
          <line x1="18" y1="34" x2="74" y2="34"/><line x1="22" y1="52" x2="70" y2="52"/>
          <line x1="32" y1="70" x2="60" y2="70"/>
        </g>
        <!-- Glowing strike flash & severed grid wire -->
        <polyline points="146,44 102,52 112,62 76,72" fill="none" stroke="#EF4444" stroke-width="3.6"/>
        <circle cx="72" cy="73" r="8" fill="#F97316"/>
        <circle cx="72" cy="73" r="4" fill="#FEF08A"/>
        <rect x="94" y="8" width="90" height="24" rx="2" fill="#DC2626"/>
        <text x="139" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">5 REGIONS</text>
      </svg>`,
  },
  {
    pin: 11,
    region: 'MIDDLE EAST',
    status: 'REPORTED',
    agency: 'Reuters',
    headline: 'Saudis down 4 drones at Ras Tanura',
    summary: 'Coalition reports intercepts with no injuries; Houthis claim refinery fire.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#0E1A22"/>
        <!-- Illuminated Ras Tanura refinery horizon -->
        <rect x="12" y="50" width="14" height="34" fill="#475569"/>
        <rect x="30" y="36" width="12" height="48" fill="#64748B"/>
        <circle cx="36" cy="30" r="4" fill="#F97316"/>
        <rect x="46" y="58" width="22" height="26" fill="#334155"/>
        <!-- Luminous green radar defence arcs -->
        <path d="M 80,84 A 48,48 0 0,1 178,84" fill="none" stroke="#22C55E" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M 98,84 A 30,30 0 0,1 160,84" fill="none" stroke="#22C55E" stroke-width="1.8"/>
        <!-- Four intercepted drone blips -->
        <circle cx="102" cy="56" r="4.2" fill="#EF4444"/><circle cx="122" cy="46" r="4.2" fill="#EF4444"/>
        <circle cx="144" cy="48" r="4.2" fill="#EF4444"/><circle cx="162" cy="60" r="4.2" fill="#EF4444"/>
        <rect x="96" y="8" width="88" height="24" rx="2" fill="#B45309"/>
        <text x="140" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">4 DRONES</text>
      </svg>`,
  },
  {
    pin: 12,
    region: 'MIDDLE EAST',
    status: 'CONFIRMED',
    agency: 'CNN · Al-Monitor',
    headline: 'Judges urge dropping Netanyahu charge',
    summary: 'Jerusalem court summons AG to drop Case 4000 bribery count.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#131B29"/>
        <!-- Dramatic courtroom spotlight -->
        <polygon points="50,6 10,86 92,86" fill="#38BDF8" opacity="0.12"/>
        <!-- Golden scales of justice (non-generic judicial centerpiece) -->
        <line x1="50" y1="20" x2="50" y2="78" stroke="#FACC15" stroke-width="3"/>
        <rect x="34" y="76" width="32" height="5" rx="2" fill="#FACC15"/>
        <line x1="20" y1="30" x2="80" y2="24" stroke="#FACC15" stroke-width="2.8"/>
        <path d="M 14,50 Q 22,60 30,50 Z" fill="#94A3B8"/>
        <line x1="22" y1="30" x2="15" y2="50" stroke="#CBD5E1" stroke-width="1.3"/>
        <line x1="22" y1="30" x2="29" y2="50" stroke="#CBD5E1" stroke-width="1.3"/>
        <path d="M 70,44 Q 78,54 86,44 Z" fill="#94A3B8"/>
        <line x1="78" y1="24" x2="71" y2="44" stroke="#CBD5E1" stroke-width="1.3"/>
        <line x1="78" y1="24" x2="85" y2="44" stroke="#CBD5E1" stroke-width="1.3"/>
        <!-- Wooden judge gavel striking sound block -->
        <rect x="114" y="42" width="30" height="12" rx="2" fill="#F59E0B" transform="rotate(-24 129 48)"/>
        <line x1="132" y1="53" x2="168" y2="76" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="104" y="76" width="42" height="7" rx="2" fill="#CBD5E1"/>
        <!-- Crimson dismissed charge tag (>=10px crisp sans) -->
        <rect x="98" y="58" width="54" height="15" rx="2" fill="#7F1D1D" stroke="#EF4444" stroke-width="1"/>
        <text x="125" y="69" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="800" fill="#FECACA">DROP</text>
        <line x1="98" y1="72" x2="152" y2="59" stroke="#EF4444" stroke-width="2.2"/>
        <rect x="94" y="8" width="90" height="24" rx="2" fill="#2563EB"/>
        <text x="139" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">CASE 4000</text>
      </svg>`,
  },
  {
    pin: 13,
    region: 'AFRICA',
    status: 'OFFICIAL',
    agency: 'Daily Maverick',
    headline: 'SA court voids Ramaphosa report',
    summary: 'Western Cape High Court unanimously sets aside Phala Phala panel.',
    art: () => `
      <svg viewBox="0 0 192 92" width="192" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="92" fill="#161E2B"/>
        <!-- South Africa accent bar along base -->
        <rect x="0" y="86" width="64" height="6" fill="#16A34A"/>
        <rect x="64" y="86" width="64" height="6" fill="#FACC15"/>
        <rect x="128" y="86" width="64" height="6" fill="#DC2626"/>
        <!-- Illuminated parliamentary dossier struck void -->
        <rect x="18" y="16" width="56" height="62" fill="#F8FAFC"/>
        <line x1="26" y1="28" x2="66" y2="28" stroke="#64748B" stroke-width="2.5"/>
        <line x1="26" y1="40" x2="62" y2="40" stroke="#64748B" stroke-width="2.5"/>
        <line x1="26" y1="52" x2="66" y2="52" stroke="#64748B" stroke-width="2.5"/>
        <line x1="26" y1="64" x2="52" y2="64" stroke="#64748B" stroke-width="2.5"/>
        <line x1="14" y1="74" x2="78" y2="22" stroke="#EF4444" stroke-width="4.2"/>
        <!-- Judicial green clearance seal -->
        <circle cx="136" cy="60" r="16" fill="#16A34A"/>
        <path d="M 128,60 L 134,66 L 145,53" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="100" y="8" width="84" height="24" rx="2" fill="#B45309"/>
        <text x="142" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">VOIDED</text>
      </svg>`,
  },
];

// Compact 22-item single-story roundup ("ALSO ON WEDNESDAY 25 NOVEMBER") across 2 concise columns
// Total = 13 illustrated cards + 22 dispatches = 35 verified stories (ZERO Thanksgiving trap!)
const ROUNDUP_LEFT = [
  { reg: 'US', text: 'Oct PCE hits 3.8% YoY (core 3.3%); Q3 GDP 4.3%', agency: 'BEA' },
  { reg: 'US', text: 'Wall Street dips: Nvidia -3.9%, Nasdaq -0.62%', agency: 'AP' },
  { reg: 'EU', text: 'UK Poundland collapses; up to 11,000 jobs at risk', agency: 'Guardian' },
  { reg: 'EU', text: 'Von der Leyen backs Ukraine winter energy truce', agency: 'Reuters' },
  { reg: 'EU', text: 'Greece 24h general strike halts ferries & flights', agency: 'AFP' },
  { reg: 'ME', text: 'Gaza strike kills 11 incl. Hamas officer', tag: 'REPORTED', agency: 'Al-Monitor' },
  { reg: 'ME', text: 'IRGC says 2 tankers hit Hormuz mines', tag: 'CLAIM', agency: 'CBS News' },
  { reg: 'AF', text: 'DR Congo clashes force WHO Ebola teams out', agency: 'AP · WHO' },
  { reg: 'AF', text: 'Cape Town Biovac gets €75m EIB vaccine loan', agency: 'EIB' },
  { reg: 'LA', text: 'Brazil slams US Section 301 aircraft/sugar tariffs', agency: 'Reuters' },
  { reg: 'LA', text: 'Mexico City marches mark Nov 25 anti-violence day', agency: 'AP' },
];

const ROUNDUP_RIGHT = [
  { reg: 'EA', text: 'Tokyo Nikkei falls 2.78%; Kioxia drops 12.1%', agency: 'Reuters' },
  { reg: 'EA', text: 'China slams US Section 301 tariffs as manipulation', agency: 'Guardian' },
  { reg: 'SA', text: 'India PM Modi reviews Rs 78,000cr PRAGATI plans', agency: 'The Hindu' },
  { reg: 'SA', text: 'World Bank backs India corporate bond markets', agency: 'World Bank' },
  { reg: 'SE', text: 'Nvidia halts 4-state SE Asia AI servers', tag: 'REPORTED', agency: 'CNA' },
  { reg: 'SE', text: 'ASEAN disaster ministers open 14th Jakarta talks', agency: 'ASEAN' },
  { reg: 'OC', text: 'Australia passes 5%-revenue online safety law', agency: 'Guardian' },
  { reg: 'OC', text: 'Tasmania Flinders Island fire burns 14,500 ha', agency: 'Guardian' },
  { reg: 'WS', text: 'ESA Hera reveals DART crater on Dimorphos', agency: 'ESA' },
  { reg: 'WS', text: 'Chess: Gukesh draws Game 2 vs Sindarov (1-1)', agency: 'FIDE' },
  { reg: 'WS', text: 'UCL Wed: Lille 2-1 Bayern, Brugge 0-3 Liverpool', agency: 'UEFA' },
];

// High-fidelity geographic coastlines projected via Tom Patterson's Natural Earth formula
const WORLD_POLYGONS = [
  [
    [-166.0,65.5],[-162.0,70.0],[-156.5,71.3],[-141.0,69.6],[-128.0,70.2],[-114.0,68.8],[-95.0,68.5],
    [-90.5,63.0],[-82.0,63.5],[-78.5,52.5],[-79.5,51.5],[-76.0,55.0],[-65.5,59.5],[-55.5,52.0],
    [-60.0,45.5],[-67.0,44.8],[-70.0,41.8],[-74.0,40.7],[-75.5,35.2],[-80.0,32.8],[-80.2,25.8],
    [-81.8,24.6],[-82.8,28.5],[-89.2,29.1],[-94.0,29.6],[-97.2,26.0],[-97.8,22.2],[-96.1,19.2],
    [-94.4,18.1],[-90.5,19.8],[-90.4,21.2],[-86.8,21.2],[-88.2,18.5],[-83.2,15.0],[-83.5,10.5],
    [-79.5,9.0],[-77.5,8.5],[-78.2,7.5],[-83.0,8.5],[-85.8,10.5],[-92.2,14.5],[-95.2,16.1],
    [-99.9,16.8],[-104.3,19.0],[-105.7,20.4],[-109.0,25.5],[-114.5,31.6],[-112.5,28.5],[-110.0,23.0],
    [-111.5,24.0],[-114.5,28.0],[-117.1,32.5],[-120.6,34.5],[-124.2,40.5],[-124.7,48.4],[-130.5,54.5],
    [-139.0,59.5],[-150.0,61.0],[-154.0,57.5],[-162.5,55.0],[-166.0,60.0]
  ],
  [[-80,72],[-65,68],[-62,62],[-74,64],[-84,70]],
  [[-50,60],[-42,60],[-24,70],[-18,80],[-46,82],[-64,76],[-54,68]],
  [[-84.9,21.9],[-79.5,22.8],[-74.2,20.1],[-77.8,19.8],[-82.5,22.5]],
  [
    [-78.0,8.5],[-75.5,10.5],[-71.5,12.2],[-62.0,10.5],[-52.0,4.8],[-49.0,0.0],[-41.5,-2.8],
    [-35.2,-5.8],[-34.8,-8.0],[-38.5,-13.0],[-39.2,-18.0],[-41.0,-22.5],[-43.2,-23.0],[-48.5,-27.5],
    [-53.5,-33.7],[-58.0,-35.0],[-62.0,-39.0],[-65.0,-43.0],[-67.5,-47.0],[-68.5,-52.5],[-67.0,-55.0],
    [-73.5,-53.0],[-75.5,-46.0],[-73.5,-38.0],[-71.6,-33.0],[-70.5,-20.0],[-71.5,-17.5],[-77.1,-12.0],
    [-81.3,-4.8],[-80.0,-2.0],[-78.0,2.0],[-77.5,7.5]
  ],
  [[-24.0,64.0],[-14.0,65.0],[-16.0,66.4],[-23.5,65.8]],
  [[-5.6,50.1],[-4.9,55.0],[-5.8,58.5],[-1.8,57.7],[1.7,52.5],[1.3,51.1],[-2.0,50.6]],
  [[-10.2,51.8],[-9.9,54.4],[-6.1,55.2],[-6.1,52.2]],
  [
    [-5.6,36.0],[-9.0,37.0],[-9.3,43.0],[-1.8,43.4],[-4.8,48.4],[1.8,50.9],[4.8,53.0],[8.6,54.0],
    [8.2,57.1],[10.6,57.7],[10.0,54.4],[14.3,53.9],[18.6,54.4],[21.1,56.0],[24.1,57.0],[28.0,60.0],
    [21.5,60.5],[21.0,63.5],[24.5,65.8],[19.5,63.0],[17.8,59.3],[13.0,55.5],[11.5,58.8],[5.2,59.0],
    [5.0,62.0],[12.0,66.5],[18.5,69.8],[29.5,70.5],[40.0,66.5],[44.0,67.5],
    [60.0,69.5],[72.0,72.5],[104.0,77.0],[135.0,72.0],[168.0,70.0],[179.0,66.0],[164.0,60.0],
    [157.0,51.0],[161.0,59.0],[141.0,54.0],[135.5,44.0],[131.0,42.5],
    [129.4,39.5],[129.4,35.5],[126.5,34.5],[126.2,36.6],[125.0,38.0],[124.4,39.8],
    [119.5,39.5],[118.0,38.5],[122.5,37.2],[121.8,31.2],[120.0,26.0],[114.2,22.3],[110.2,20.2],
    [106.7,20.8],[107.8,16.5],[109.3,12.8],[105.0,8.6],[100.5,13.5],[103.5,4.5],[103.8,1.3],
    [100.3,5.4],[98.5,10.0],[97.8,16.5],[94.3,16.0],[92.3,20.8],[91.8,22.3],
    [88.5,21.6],[85.8,19.8],[80.3,13.1],[77.5,8.1],[74.8,13.0],[72.8,19.0],[69.0,22.3],[67.0,24.9],
    [60.6,25.3],[56.3,27.1],[52.5,27.5],[50.0,29.0],[48.5,29.9],[51.5,25.3],[54.4,24.4],[56.4,26.2],
    [59.8,22.5],[54.0,17.0],[45.0,12.8],[43.5,12.7],[39.1,21.5],[34.9,29.5],[34.3,31.3],[35.8,35.5],
    [36.0,36.8],[30.5,36.5],[26.3,39.0],[29.0,41.2],[36.0,41.5],[41.6,41.6],[39.0,47.0],[36.5,45.3],
    [33.5,44.5],[30.7,46.5],[29.6,45.2],[28.0,41.2],[23.8,37.8],[20.0,39.5],[13.8,45.6],[12.3,45.4],
    [15.8,41.8],[18.4,40.1],[15.7,37.9],[12.5,41.8],[8.9,44.4],[3.2,42.5],[0.0,38.5]
  ],
  [
    [-17.4,14.7],[-16.0,21.0],[-13.2,27.8],[-9.5,32.5],[-5.8,35.8],[3.0,36.8],[10.5,37.1],
    [11.5,33.2],[15.2,32.2],[20.0,32.5],[25.1,31.6],[29.9,31.2],[32.3,31.3],[34.2,31.3],
    [34.3,27.8],[32.5,29.9],[33.8,27.2],[35.5,24.0],[37.2,19.6],[43.3,12.6],[51.3,11.8],
    [45.3,2.0],[41.6,-1.6],[39.3,-6.8],[40.6,-10.5],[40.6,-15.0],[34.8,-19.8],[32.6,-26.0],
    [31.0,-29.9],[28.0,-33.0],[25.6,-34.0],[20.0,-34.8],[18.4,-34.4],[17.9,-32.8],[16.5,-28.6],
    [15.1,-26.6],[14.5,-22.9],[11.8,-17.2],[13.2,-8.8],[12.3,-6.0],[9.4,0.4],[9.3,4.0],
    [3.4,6.4],[-4.0,5.2],[-7.6,4.4],[-13.2,8.5],[-16.5,12.0]
  ],
  [[44.0,-25.2],[46.8,-12.5],[49.8,-15.5],[47.2,-25.0]],
  [[79.8,9.5],[81.8,7.3],[80.4,5.9],[79.7,7.8]],
  [[140.0,42.0],[145.5,43.3],[144.2,45.2],[141.3,45.4]],
  [[131.0,34.0],[135.5,33.5],[140.8,35.5],[142.0,39.5],[140.5,41.3],[138.8,38.0],[135.5,35.6],[131.0,34.4]],
  [[129.8,31.3],[131.8,31.5],[131.5,33.8],[129.8,33.4]],
  [[120.2,22.0],[121.9,25.2],[121.0,25.2],[120.1,23.2]],
  [[120.0,18.4],[122.4,18.2],[124.2,13.0],[126.2,7.2],[122.2,6.8],[120.5,14.5]],
  [[95.3,5.5],[98.5,3.8],[102.5,1.5],[104.5,-1.5],[105.9,-5.8],[104.2,-5.8],[102.0,-3.8],[99.5,-0.5],[96.5,3.2]],
  [[105.2,-6.0],[107.8,-6.0],[110.8,-6.6],[114.4,-7.7],[114.4,-8.7],[111.0,-8.3],[107.8,-7.7],[105.4,-7.0]],
  [[109.0,1.5],[117.5,6.8],[118.8,1.0],[116.0,-3.8],[111.0,-3.3],[109.2,-1.0]],
  [[119.0,1.0],[125.0,1.5],[122.8,-5.2],[119.2,-5.2]],
  [[131.0,-1.5],[141.0,-2.8],[150.5,-10.2],[146.5,-9.5],[141.0,-8.5],[134.5,-4.2]],
  [[155.8,-6.8],[162.0,-10.2],[161.2,-11.0],[155.5,-7.6]],
  [
    [114.0,-22.0],[122.2,-18.0],[130.8,-12.4],[136.8,-12.2],[136.0,-15.5],[141.5,-16.5],
    [142.5,-10.7],[145.8,-16.9],[150.5,-22.5],[153.5,-28.0],[152.9,-31.5],[151.3,-33.9],
    [150.0,-37.5],[146.4,-39.1],[144.9,-37.8],[140.7,-38.0],[138.6,-34.9],[131.0,-31.5],
    [122.0,-34.0],[115.1,-34.3],[113.5,-25.0]
  ],
  [[144.7,-40.8],[148.3,-40.9],[147.0,-43.5],[145.3,-43.2]],
  [[172.8,-34.5],[178.5,-37.7],[175.3,-41.5],[173.8,-39.0]],
  [[172.7,-40.8],[174.2,-41.7],[168.4,-46.6],[166.5,-45.8]],
];

const INLAND_WATER = [
  [[47.5,46.8],[53.5,45.5],[53.5,37.0],[49.0,37.5],[47.0,43.0]],
  [[31.8,-0.5],[34.0,-0.2],[34.2,-2.6],[31.7,-2.6]],
];

const MAP_PINS = [
  { id: 1, lon: -77.04, lat: 38.90, region: 'NORTH AMERICA', label: 'DC', dx: 0, dy: 0 },
  { id: 2, lon: 126.98, lat: 37.57, region: 'EAST ASIA', label: 'Seoul', dx: 0, dy: 0 },
  { id: 3, lon: 100.29, lat: 40.96, region: 'WORLD & SPACE', label: 'Jiuquan', dx: 0, dy: 0 },
  { id: 4, lon: 31.24, lat: 30.04, region: 'AFRICA', label: 'Cairo', dx: -8, dy: 5 },
  { id: 5, lon: 149.13, lat: -35.28, region: 'OCEANIA', label: 'Canberra', dx: 0, dy: 0 },
  { id: 6, lon: 4.35, lat: 50.85, region: 'EUROPE', label: 'Brussels', dx: 7, dy: 5 },
  { id: 7, lon: -0.13, lat: 51.51, region: 'EUROPE', label: 'London', dx: -9, dy: -6 },
  { id: 8, lon: 106.80, lat: -6.60, region: 'SE ASIA', label: 'Bogor', dx: 0, dy: 0 },
  { id: 9, lon: 90.41, lat: 23.81, region: 'SOUTH ASIA', label: 'Dhaka', dx: 0, dy: 0 },
  { id: 10, lon: 30.52, lat: 50.45, region: 'EUROPE', label: 'Kyiv', dx: 0, dy: 0 },
  { id: 11, lon: 50.06, lat: 26.64, region: 'MIDDLE EAST', label: 'Ras Tanura', dx: 5, dy: 2 },
  { id: 12, lon: 35.21, lat: 31.77, region: 'MIDDLE EAST', label: 'Jerusalem', dx: 7, dy: -5 },
  { id: 13, lon: 18.42, lat: -33.92, region: 'AFRICA', label: 'Cape Town', dx: 0, dy: 0 },
];

const MAP_W = 342;
const MAP_H = 140;

function rawNaturalEarth(lonDeg, latDeg) {
  const lam = (lonDeg * Math.PI) / 180;
  const phi = (latDeg * Math.PI) / 180;
  const p2 = phi * phi;
  const p4 = p2 * p2;
  const p6 = p4 * p2;
  const p8 = p4 * p4;
  const p10 = p8 * p2;
  const p12 = p10 * p2;
  const lPhi = 0.8707 - 0.131979 * p2 - 0.013791 * p4 + 0.003971 * p10 - 0.001529 * p12;
  const dPhi = phi * (1.007226 + 0.015085 * p2 - 0.044475 * p6 + 0.028874 * p8 - 0.005916 * p10);
  return [lam * lPhi, -dPhi];
}

const NE_BOUNDS = (() => {
  const [xMin] = rawNaturalEarth(-170, 0);
  const [xMax] = rawNaturalEarth(180, 0);
  const [, yMin] = rawNaturalEarth(0, 80);
  const [, yMax] = rawNaturalEarth(0, -56);
  return { xMin, xMax, yMin, yMax };
})();

function projectLonLat(lon, lat) {
  const [rx, ry] = rawNaturalEarth(lon, lat);
  const x = 6 + ((rx - NE_BOUNDS.xMin) / (NE_BOUNDS.xMax - NE_BOUNDS.xMin)) * (MAP_W - 12);
  const y = 4 + ((ry - NE_BOUNDS.yMin) / (NE_BOUNDS.yMax - NE_BOUNDS.yMin)) * (MAP_H - 8);
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pointInPolygon(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect = (yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function verifyPinGeography() {
  const failures = [];
  for (const p of MAP_PINS) {
    const inLand = WORLD_POLYGONS.some((poly) => pointInPolygon(p.lon, p.lat, poly));
    if (!inLand) failures.push(`Pin ${p.id} (${p.label}) fell outside land polygon`);
  }
  if (failures.length > 0) {
    throw new Error('Map geography check failed: ' + failures.join('; '));
  }
}

function buildMiniMapSvg() {
  verifyPinGeography();

  const globePts = [];
  for (let lat = 80; lat >= -56; lat -= 4) globePts.push(projectLonLat(180, lat));
  for (let lon = 180; lon >= -170; lon -= 10) globePts.push(projectLonLat(lon, -56));
  for (let lat = -56; lat <= 80; lat += 4) globePts.push(projectLonLat(-170, lat));
  for (let lon = -170; lon <= 180; lon += 10) globePts.push(projectLonLat(lon, 80));

  const latLines = [60, 30, 0, -30]
    .map((lat) => {
      const pts = [];
      for (let lon = -170; lon <= 180; lon += 10) pts.push(projectLonLat(lon, lat).join(','));
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="#B7CAD6" stroke-width="0.55" stroke-dasharray="${lat === 0 ? '4 2' : '2 3'}"/>`;
    })
    .join('');

  const landPaths = WORLD_POLYGONS.map((poly) => {
    const pts = poly.map(([lon, lat]) => projectLonLat(lon, lat).join(',')).join(' ');
    return `<polygon points="${pts}" fill="#E6DCC4" stroke="#7A6F5A" stroke-width="0.65" stroke-linejoin="round"/>`;
  }).join('');

  const waterPaths = INLAND_WATER.map((poly) => {
    const pts = poly.map(([lon, lat]) => projectLonLat(lon, lat).join(',')).join(' ');
    return `<polygon points="${pts}" fill="#DCE9F0" stroke="#8CA4B3" stroke-width="0.45"/>`;
  }).join('');

  const pinEls = MAP_PINS.map((p) => {
    const [ax, ay] = projectLonLat(p.lon, p.lat);
    const bx = Number((ax + p.dx).toFixed(1));
    const by = Number((ay + p.dy).toFixed(1));
    const col = REGION_COLORS[p.region];
    const hasLeader = p.dx !== 0 || p.dy !== 0;
    const isTwo = p.id >= 10;
    const leader = hasLeader
      ? `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#151922" stroke-width="1"/><circle cx="${ax}" cy="${ay}" r="2.1" fill="${col}" stroke="#FBF7EE" stroke-width="0.8"/>`
      : '';
    const shape = isTwo
      ? `<ellipse cx="${bx}" cy="${by}" rx="7.6" ry="5.6" fill="${col}" stroke="#FBF7EE" stroke-width="1.15"/>`
      : `<circle cx="${bx}" cy="${by}" r="5.6" fill="${col}" stroke="#FBF7EE" stroke-width="1.15"/>`;
    return `
      <g class="map-pin" data-id="${p.id}" data-x="${bx}" data-y="${by}">
        ${leader}
        ${shape}
        <text x="${bx}" y="${(by + 3.1).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" ${isTwo ? 'letter-spacing="-0.4"' : ''} fill="#FFFFFF">${p.id}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${MAP_W}" height="${MAP_H}" fill="#F4EFE2"/>
      <polygon points="${globePts.map((pt) => pt.join(',')).join(' ')}" fill="#DCE9F0" stroke="#97ADBA" stroke-width="0.8"/>
      ${latLines}
      ${landPaths}
      ${waterPaths}
      ${pinEls}
    </svg>`;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Wrap numeric/currency/percentage tokens in bold lining sans-serif inside Georgia editorial serif headlines
function formatEditorialHed(text) {
  const escaped = esc(text);
  return escaped.replace(/(?:A\$|US\$|Tk\s|Rs\s|[£€$])?\d[\d.,–-]*[%+mM]?(?:\s?[–-]\s?\d[\d.,]*%?)?/g, (m) => `<span class="num-sans">${m}</span>`);
}

function badgeHtml(status) {
  const map = {
    OFFICIAL: 'background:#1D4E89;color:#FFFFFF;',
    CONFIRMED: 'background:#2C5E3B;color:#FFFFFF;',
    REPORTED: 'background:#8A5300;color:#FFFFFF;',
    CLAIM: 'background:#B42318;color:#FFFFFF;',
  };
  return `<span class="badge" style="${map[status] || ''}">${esc(status)}</span>`;
}

function renderSecondaryRow(cards) {
  return cards
    .map((c) => {
      const baseReg = c.region.split(' · ')[0];
      const col = REGION_COLORS[baseReg] || '#1D4E89';
      return `
      <article class="sec-card">
        <div class="sec-meta">
          <span class="pin-dot" style="background:${col};">${c.pin}</span>
          <span class="sec-region" style="color:${col};">${esc(c.region)}</span>
          ${badgeHtml(c.status)}
        </div>
        <div class="card-art">${c.art()}</div>
        <h3 class="sec-hed">${formatEditorialHed(c.headline)}</h3>
        <p class="sec-sum">${esc(c.summary)}</p>
        <div class="sec-agency">${esc(c.agency)}</div>
      </article>`;
    })
    .join('');
}

function renderRoundupCol(items) {
  const regMap = {
    US: REGION_COLORS['NORTH AMERICA'],
    EU: REGION_COLORS['EUROPE'],
    ME: REGION_COLORS['MIDDLE EAST'],
    AF: REGION_COLORS['AFRICA'],
    LA: REGION_COLORS['LATIN AMERICA'],
    EA: REGION_COLORS['EAST ASIA'],
    SA: REGION_COLORS['SOUTH ASIA'],
    SE: REGION_COLORS['SE ASIA'],
    OC: REGION_COLORS['OCEANIA'],
    WS: REGION_COLORS['WORLD & SPACE'],
  };
  return items
    .map(
      (it) => `
      <div class="ru-row">
        <span class="ru-text"><span class="ru-reg" style="color:${regMap[it.reg]};">${esc(it.reg)}</span> ${it.tag ? `<span class="inline-tag tag-${it.tag.toLowerCase()}">${esc(it.tag)}</span> ` : ''}${esc(it.text)}</span>
        <span class="ru-agency">${esc(it.agency)}</span>
      </div>`
    )
    .join('');
}

function buildHtml() {
  const totalStories = HERO_CARDS.length + SECONDARY_ROW_1.length + SECONDARY_ROW_2.length + ROUNDUP_LEFT.length + ROUNDUP_RIGHT.length;
  const distSum = REGION_DIST.reduce((acc, d) => acc + d.count, 0);
  if (distSum !== totalStories) {
    throw new Error(`Region distribution sum (${distSum}) != totalStories (${totalStories})`);
  }

  const kpiHtml = KPI_STRIP.map(
    (k) => `
    <div class="kpi-cell">
      <div class="kpi-fig" style="color:${k.accent};">${esc(k.figure)}</div>
      <div class="kpi-lbl">${esc(k.label)}</div>
    </div>`
  ).join('');

  const ribbonHtml = REGION_DIST.map(
    (d) => `<span class="rib-seg" style="flex:${d.count};background:${REGION_COLORS[d.region]};"></span>`
  ).join('');

  const heroHtml = HERO_CARDS.map(
    (s) => `
    <article class="hero-card">
      <div class="card-meta">
        <span class="pin-dot" style="background:${REGION_COLORS[s.region]};">${s.pin}</span>
        <span class="card-region" style="color:${REGION_COLORS[s.region]};">${esc(s.region)}</span>
        ${badgeHtml(s.status)}
        <span class="card-agency">${esc(s.agency)}</span>
      </div>
      <div class="card-art">${s.art()}</div>
      <h2 class="hero-hed">${formatEditorialHed(s.headline)}</h2>
      <p class="hero-sum">${esc(s.summary)}</p>
      <p class="hero-why"><span class="why-lbl">WHY IT MATTERS:</span> ${esc(s.why)}</p>
    </article>`
  ).join('');

  const mapKeyHtml = MAP_PINS.map(
    (p) =>
      `<span class="mk-item"><span class="mk-dot" style="background:${REGION_COLORS[p.region]};">${p.id}</span>${esc(p.label)}</span>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Wednesday 25 November 2026 — World News Front Page</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #FBF7EE;
    color: #151922;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 12px 6px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .num-sans {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-weight: 800;
    font-variant-numeric: lining-nums tabular-nums;
  }

  /* Masthead (~66px) */
  .masthead {
    border-top: 3px solid #151922;
    border-bottom: 2px solid #151922;
    padding: 2px 0 3px 0;
    text-align: center;
  }
  .kicker {
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #464E59;
    text-transform: uppercase;
  }
  .date-title {
    font-family: 'Times New Roman', Georgia, serif;
    font-size: 48px;
    font-weight: 700;
    line-height: 0.94;
    letter-spacing: 0.015em;
    color: #11151C;
    font-variant-numeric: lining-nums;
    white-space: nowrap;
  }

  /* Bold KPI Hero Strip + Region Color Ribbon (~42px) */
  .kpi-wrap {
    border-bottom: 1.5px solid #151922;
  }
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    background: #F3EDE0;
    padding: 3px 0 3px 0;
  }
  .kpi-cell {
    text-align: center;
    border-right: 1px solid #C8BFA8;
    padding: 0 4px;
  }
  .kpi-cell:last-child { border-right: none; }
  .kpi-fig {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 19px;
    font-weight: 800;
    line-height: 1.02;
    font-variant-numeric: tabular-nums lining-nums;
  }
  .kpi-lbl {
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
    color: #1E2430;
    margin-top: 1px;
    line-height: 1.05;
  }
  .region-ribbon {
    display: flex;
    height: 4px;
    width: 100%;
    gap: 1px;
    background: #FBF7EE;
  }
  .rib-seg { display: block; height: 100%; }

  /* Band 3: 3 Dark-Backdrop Hero Visual Cards (~236px) */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 11px;
    padding: 5px 0 5px 0;
    border-bottom: 1.5px solid #151922;
  }
  .hero-card {
    border-right: 1px solid #CFC6B2;
    padding-right: 11px;
    display: flex;
    flex-direction: column;
  }
  .hero-card:last-child { border-right: none; padding-right: 0; }

  .card-meta {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 3px;
    line-height: 1;
  }
  .pin-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 15px;
    height: 14px;
    padding: 0 2.5px;
    border-radius: 7px;
    color: #FFFFFF;
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
    flex-shrink: 0;
  }
  .card-region {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.02em;
  }
  .badge {
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
    padding: 1px 4px;
    letter-spacing: 0.02em;
    line-height: 1.05;
  }
  .card-agency {
    margin-left: auto;
    font-size: 9.5px;
    font-weight: 700;
    color: #464E59;
  }
  .card-art {
    width: 100%;
    margin-bottom: 4px;
    line-height: 0;
  }
  .card-art svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .hero-hed {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 16.0px;
    font-weight: 700;
    line-height: 1.12;
    color: #0F141C;
    margin-bottom: 2px;
  }
  .hero-sum {
    font-size: 9.9px;
    line-height: 1.20;
    color: #252C36;
    margin-bottom: 2px;
  }
  .hero-why {
    font-size: 9.6px;
    line-height: 1.18;
    color: #1A2433;
    border-left: 2.5px solid #B42318;
    padding-left: 5px;
    margin-top: auto;
  }
  .why-lbl {
    font-family: Arial, sans-serif;
    font-weight: 800;
    color: #B42318;
    font-size: 9.5px;
  }

  /* Bands 4 & 5: Two 5-Card Narrative Secondary Visual Rows (~194px each) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 9px;
    padding: 5px 0 5px 0;
    border-bottom: 1.5px solid #151922;
  }
  .sec-card {
    border-right: 1px solid #CFC6B2;
    padding-right: 9px;
    display: flex;
    flex-direction: column;
  }
  .sec-card:last-child { border-right: none; padding-right: 0; }
  .sec-meta {
    display: flex;
    align-items: center;
    gap: 3px;
    margin-bottom: 3px;
    line-height: 1;
    white-space: nowrap;
  }
  .sec-region {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.01em;
  }
  .sec-meta .badge {
    margin-left: auto;
    padding: 1px 3px;
  }
  .sec-hed {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 13.0px;
    font-weight: 700;
    line-height: 1.12;
    color: #0F141C;
    margin-bottom: 2px;
  }
  .sec-sum {
    font-size: 9.8px;
    line-height: 1.18;
    color: #252C36;
    flex: 1;
  }
  .sec-agency {
    font-size: 9.5px;
    font-weight: 700;
    color: #4A5260;
    margin-top: 2px;
    text-align: right;
  }

  /* Band 6: Compact Bottom Band (~202px): 13-Pin Mini-Map + 2-Col Roundup */
  .bottom-band {
    display: grid;
    grid-template-columns: 344px minmax(0, 1fr);
    gap: 11px;
    padding: 4px 0 3px 0;
  }
  .bottom-band > div {
    min-width: 0;
    overflow: hidden;
  }
  .panel-hdr {
    font-family: Arial, sans-serif;
    font-size: 10.0px;
    font-weight: 800;
    letter-spacing: 0.05em;
    color: #151922;
    border-bottom: 1px solid #151922;
    padding-bottom: 2px;
    margin-bottom: 3px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .panel-sub {
    font-size: 9.5px;
    font-weight: 600;
    color: #464E59;
    letter-spacing: 0;
  }
  .map-box {
    border: 1px solid #A9B8C2;
    line-height: 0;
  }
  .map-key {
    display: flex;
    flex-wrap: wrap;
    column-gap: 5px;
    row-gap: 1.5px;
    margin-top: 2px;
    font-size: 9.5px;
    line-height: 1.12;
    color: #262D38;
  }
  .mk-item {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-weight: 600;
    white-space: nowrap;
  }
  .mk-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 13.5px;
    height: 12.5px;
    padding: 0 2px;
    border-radius: 6.5px;
    color: #FFFFFF;
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
  }

  .ru-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 9px;
  }
  .ru-col {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ru-col:first-child {
    border-right: 1px solid #D6CEBC;
    padding-right: 9px;
  }
  .ru-row {
    min-width: 0;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 4px;
    font-size: 9.5px;
    line-height: 1.20;
    border-bottom: 0.5px dotted #D6CEBC;
    padding: 1.2px 0;
  }
  .ru-row:last-child { border-bottom: none; }
  .ru-text {
    min-width: 0;
    color: #171D26;
    white-space: nowrap;
    overflow: hidden;
  }
  .ru-reg {
    font-family: Arial, sans-serif;
    font-weight: 800;
    font-size: 9.5px;
  }
  .ru-agency {
    color: #4A5260;
    font-weight: 700;
    font-size: 9.5px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .inline-tag {
    display: inline-block;
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
    padding: 0 2.5px;
    line-height: 1.05;
    color: #FFFFFF;
  }
  .tag-claim { background: #B42318; }
  .tag-reported { background: #8A5300; }

  /* Band 7: Clean 1-line Neutral Verification Legend Footer */
  .scope-footer {
    border-top: 1px solid #C8BFA8;
    padding-top: 3px;
    font-size: 9.5px;
    line-height: 1.15;
    color: #4A5260;
    text-align: center;
    white-space: nowrap;
  }
  .scope-footer b { color: #262D38; }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="kicker">World News Front Page &middot; Single-Day Record (00:00&ndash;23:59 UTC) &middot; ${totalStories} Verified Stories &middot; 10 Regions &middot; 14 Fields</div>
      <h1 class="date-title">Wednesday 25 November 2026</h1>
    </header>

    <section class="kpi-wrap" aria-label="Key Numbers and Regional Spread">
      <div class="kpi-strip">${kpiHtml}</div>
      <div class="region-ribbon">${ribbonHtml}</div>
    </section>

    <section class="hero-grid" aria-label="Top Lead Stories">
      ${heroHtml}
    </section>

    <section class="sec-grid" aria-label="Illustrated World Stories Row 1">
      ${renderSecondaryRow(SECONDARY_ROW_1)}
    </section>

    <section class="sec-grid" aria-label="Illustrated World Stories Row 2">
      ${renderSecondaryRow(SECONDARY_ROW_2)}
    </section>

    <section class="bottom-band">
      <div>
        <div class="panel-hdr">
          <span>WHERE IT HAPPENED</span>
          <span class="panel-sub">Pins 1&ndash;13 match cards above</span>
        </div>
        <div class="map-box">${buildMiniMapSvg()}</div>
        <div class="map-key">${mapKeyHtml}</div>
      </div>
      <div>
        <div class="panel-hdr">
          <span>ALSO ON WEDNESDAY 25 NOVEMBER</span>
          <span class="panel-sub">22 dispatches across 10 regions</span>
        </div>
        <div class="ru-grid">
          <div class="ru-col">${renderRoundupCol(ROUNDUP_LEFT)}</div>
          <div class="ru-col">${renderRoundupCol(ROUNDUP_RIGHT)}</div>
        </div>
      </div>
    </section>

    <footer class="scope-footer">
      <b>25 Nov 2026 (00:00&ndash;23:59 UTC)</b> &middot; All ${totalStories} items verified to date &middot; <b>OFFICIAL</b> = authority figure/act &middot; <b>CONFIRMED</b> = multi-agency &middot; <b>REPORTED/CLAIM</b> = attributed &middot; Original vector graphics.
    </footer>
  </main>

  <pre id="audit-report" style="display:none"></pre>
  <script>
    (function audit() {
      const page = document.querySelector('.page');
      const all = Array.from(document.querySelectorAll('body *')).filter(el => el.id !== 'audit-report' && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');
      let minFont = 999;
      let minFontEl = '';
      for (const el of all) {
        if (el.closest('svg')) continue;
        const hasText = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
        if (!hasText) continue;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < minFont) { minFont = fs; minFontEl = el.className + ':' + el.textContent.trim().slice(0, 30); }
      }
      const overflows = [];
      for (const el of document.querySelectorAll('.ru-text, .ru-row, .panel-hdr, .date-title, .sec-meta, .scope-footer')) {
        if (el.scrollWidth > el.clientWidth + 1) {
          overflows.push({ cls: el.className, sw: el.scrollWidth, cw: el.clientWidth, text: el.textContent.trim() });
        }
        const rect = el.getBoundingClientRect();
        if (rect.right > 1014) {
          overflows.push({ cls: el.className + ':RIGHT_CLIP', right: Number(rect.right.toFixed(1)), text: el.textContent.trim() });
        }
      }
      const pins = Array.from(document.querySelectorAll('.map-pin')).map(g => ({
        id: g.getAttribute('data-id'),
        x: parseFloat(g.getAttribute('data-x')),
        y: parseFloat(g.getAttribute('data-y'))
      }));
      const pinOverlaps = [];
      for (let i = 0; i < pins.length; i++) {
        for (let j = i + 1; j < pins.length; j++) {
          const d = Math.hypot(pins[i].x - pins[j].x, pins[i].y - pins[j].y);
          if (d < 11.4) pinOverlaps.push({ a: pins[i].id, b: pins[j].id, dist: Number(d.toFixed(1)) });
        }
      }
      const visualBlocks = [
        document.querySelector('.kpi-wrap').getBoundingClientRect().height,
        document.querySelector('.hero-grid').getBoundingClientRect().height,
        ...Array.from(document.querySelectorAll('.sec-grid')).map(el => el.getBoundingClientRect().height)
      ];
      const visualHeight = visualBlocks.reduce((a, b) => a + b, 0);
      const lastChild = page.lastElementChild.getBoundingClientRect();
      document.getElementById('audit-report').textContent = JSON.stringify({
        scrollHeight: page.scrollHeight,
        lastBottom: Number(lastChild.bottom.toFixed(1)),
        visualHeight: Number(visualHeight.toFixed(1)),
        visualPct: Number(((visualHeight / 1024) * 100).toFixed(1)),
        minFont: Number(minFont.toFixed(2)),
        minFontEl,
        overflows,
        pinOverlaps
      });
    })();
  </script>
</body>
</html>`;
}

function main() {
  mkdirSync(BUILD_DIR, { recursive: true });
  mkdirSync(dirname(SCRATCH_PREVIEW), { recursive: true });

  const htmlPath = join(BUILD_DIR, 'poster.html');
  const rawPngPath = join(BUILD_DIR, 'raw.png');
  const finalPngPath = join(ROOT, 'entry.png');

  writeFileSync(htmlPath, buildHtml(), 'utf8');

  const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

  const dumpedDom = execFileSync(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--window-size=1024,1024',
      '--force-device-scale-factor=1',
      '--hide-scrollbars',
      '--virtual-time-budget=2000',
      '--dump-dom',
      fileUrl,
    ],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
  );

  const m = dumpedDom.match(/<pre id="audit-report"[^>]*>([\s\S]*?)<\/pre>/);
  if (m) {
    console.log('DOM AUDIT:', m[1]);
  }

  execFileSync(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--window-size=1024,1024',
      '--force-device-scale-factor=1',
      '--hide-scrollbars',
      '--virtual-time-budget=2000',
      `--screenshot=${rawPngPath}`,
      fileUrl,
    ],
    { stdio: 'inherit' }
  );

  const pyCode = [
    'from PIL import Image',
    'import os',
    `im = Image.open(r"${rawPngPath}").convert("RGB")`,
    'assert im.size == (1024, 1024), f"Got {im.size}"',
    `im.save(r"${finalPngPath}", format="PNG", optimize=True, compress_level=9)`,
    `size = os.path.getsize(r"${finalPngPath}")`,
    'print(f"FINAL_PNG_BYTES={size}")',
    'assert size <= 1048576, f"PNG exceeds 1 MiB: {size}"',
    'prev = im.resize((300, 300), Image.Resampling.LANCZOS)',
    `prev.save(r"${SCRATCH_PREVIEW}", format="PNG", optimize=True)`,
    'print("PREVIEW_300_SAVED=OK")',
  ].join('\n');

  execFileSync('python', ['-c', pyCode], { stdio: 'inherit' });

  const finalStat = statSync(finalPngPath);
  console.log(`Built entry.png: ${finalStat.size} bytes (${(finalStat.size / 1024).toFixed(1)} KiB)`);
}

main();
