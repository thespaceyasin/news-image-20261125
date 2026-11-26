// V2 Broadsheet poster generator for Wednesday 25 November 2026 (00:00-23:59 UTC)
// Authored from scratch for make.fun news-image-20261125.
// Visual-first layout: 13 illustrated editorial cards (~68-70% canvas: 3 hero + 2x5 secondary)
// + compact bottom strip (13-pin Natural Earth mini-map + 2-col 20-item roundup) + quiet scope footer.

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

// 3 Hero Cards (Top Visual Row)
const HERO_CARDS = [
  {
    pin: 1,
    region: 'NORTH AMERICA',
    status: 'OFFICIAL',
    agency: 'USTR · WashPost',
    headline: 'US proposes Section 301 tariffs of 15%–35% on 14 economies',
    summary:
      'USTR targets industrial excess capacity: 15% on EU, Japan, S. Korea and Taiwan; up to 20% China, 25% India, 35% Vietnam. Public hearings open Jan 2027.',
    art: () => `
      <svg viewBox="0 0 318 122" width="318" height="122" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="122" fill="#EFE9DB"/>
        <rect x="0" y="92" width="318" height="30" fill="#1D4E89" opacity="0.16"/>
        <!-- Container ship silhouette -->
        <polygon points="10,90 138,90 126,107 18,107" fill="#182230"/>
        <rect x="20" y="68" width="21" height="22" fill="#B42318"/>
        <rect x="43" y="68" width="21" height="22" fill="#1D4E89"/>
        <rect x="66" y="68" width="21" height="22" fill="#C27D1A"/>
        <rect x="89" y="68" width="21" height="22" fill="#2C5E3B"/>
        <rect x="31" y="47" width="21" height="20" fill="#1D4E89"/>
        <rect x="54" y="47" width="21" height="20" fill="#B42318"/>
        <rect x="77" y="47" width="21" height="20" fill="#4A5568"/>
        <rect x="112" y="34" width="16" height="56" fill="#2D3748"/>
        <rect x="116" y="22" width="7" height="12" fill="#B42318"/>
        <!-- Crimson tariff barrier wall -->
        <rect x="150" y="14" width="9" height="94" fill="#B42318"/>
        <polygon points="140,54 150,62 140,70" fill="#B42318"/>
        <!-- Ascending tariff tier bars -->
        <rect x="168" y="72" width="13" height="36" fill="#1D4E89"/>
        <rect x="184" y="56" width="13" height="52" fill="#1D4E89" opacity="0.82"/>
        <rect x="200" y="38" width="13" height="70" fill="#C27D1A"/>
        <rect x="216" y="18" width="13" height="90" fill="#B42318"/>
        <!-- Crisp focal badge -->
        <rect x="234" y="14" width="78" height="30" fill="#1D4E89"/>
        <text x="273" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">15%–35%</text>
        <line x1="0" y1="121.5" x2="318" y2="121.5" stroke="#182230" stroke-width="1"/>
      </svg>`,
  },
  {
    pin: 2,
    region: 'EAST ASIA',
    status: 'CONFIRMED',
    agency: 'Reuters · AP',
    headline: 'Seoul KOSPI drops 6.16% in sharp AI semiconductor rout',
    summary:
      'South Korea\'s benchmark closes at 4,697.5 as SK Hynix tumbles 11.1% and Samsung Electronics falls 9.9% amid investor doubts over AI capital returns.',
    art: () => `
      <svg viewBox="0 0 318 122" width="318" height="122" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="122" fill="#F3EAE4"/>
        <line x1="90" y1="26" x2="306" y2="26" stroke="#D5C8BC" stroke-width="1"/>
        <line x1="90" y1="56" x2="306" y2="56" stroke="#D5C8BC" stroke-width="1"/>
        <line x1="90" y1="86" x2="306" y2="86" stroke="#D5C8BC" stroke-width="1"/>
        <!-- Microchip wafer -->
        <rect x="18" y="30" width="56" height="56" fill="#182230"/>
        <rect x="27" y="39" width="38" height="38" fill="#2A394D" stroke="#E2B04A" stroke-width="1.6"/>
        <line x1="39" y1="39" x2="39" y2="77" stroke="#E2B04A" stroke-width="1"/>
        <line x1="53" y1="39" x2="53" y2="77" stroke="#E2B04A" stroke-width="1"/>
        <line x1="27" y1="58" x2="65" y2="58" stroke="#E2B04A" stroke-width="1"/>
        <g stroke="#182230" stroke-width="2.6">
          <line x1="9" y1="39" x2="18" y2="39"/><line x1="9" y1="51" x2="18" y2="51"/>
          <line x1="9" y1="64" x2="18" y2="64"/><line x1="9" y1="76" x2="18" y2="76"/>
          <line x1="74" y1="39" x2="83" y2="39"/><line x1="74" y1="51" x2="83" y2="51"/>
          <line x1="74" y1="64" x2="83" y2="64"/><line x1="74" y1="76" x2="83" y2="76"/>
        </g>
        <!-- Sharp downward plunge curve -->
        <polygon points="92,28 134,34 162,50 192,46 224,76 256,72 294,104 294,114 92,114" fill="#B42318" opacity="0.16"/>
        <polyline points="92,28 134,34 162,50 192,46 224,76 256,72 294,104" fill="none" stroke="#B42318" stroke-width="4.2" stroke-linejoin="round"/>
        <polygon points="299,107 285,107 294,94" fill="#B42318"/>
        <!-- Crisp focal badge -->
        <rect x="218" y="14" width="90" height="30" fill="#B42318"/>
        <text x="263" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="19.5" font-weight="800" fill="#FFFFFF">-6.16%</text>
        <line x1="0" y1="121.5" x2="318" y2="121.5" stroke="#182230" stroke-width="1"/>
      </svg>`,
  },
  {
    pin: 3,
    region: 'WORLD & SPACE',
    status: 'CONFIRMED',
    agency: 'Xinhua · Al Jazeera',
    headline: 'Pakistan\'s first astronaut docks at China\'s Tiangong station',
    summary:
      'Shenzhou-24 launches from Jiuquan at 00:18 UTC and docks at 03:56 UTC carrying Muhammad Zeeshan Ali — Pakistan\'s 1st astronaut and Tiangong\'s 1st foreign guest.',
    art: () => `
      <svg viewBox="0 0 318 122" width="318" height="122" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="122" fill="#132038"/>
        <!-- Starfield -->
        <circle cx="24" cy="18" r="1.4" fill="#FBF7EE"/><circle cx="62" cy="28" r="1.1" fill="#FBF7EE"/>
        <circle cx="108" cy="16" r="1.5" fill="#E2B04A"/><circle cx="195" cy="20" r="1.2" fill="#FBF7EE"/>
        <circle cx="272" cy="18" r="1.2" fill="#FBF7EE"/><circle cx="298" cy="40" r="1.1" fill="#FBF7EE"/>
        <!-- Curved Earth horizon -->
        <path d="M 0,108 Q 159,74 318,108 L 318,122 L 0,122 Z" fill="#1D5D8C"/>
        <path d="M 0,108 Q 159,74 318,108" fill="none" stroke="#6EC1E4" stroke-width="2.4"/>
        <!-- Tiangong orbital station & solar arrays -->
        <rect x="112" y="50" width="66" height="14" rx="2" fill="#E6ECF2"/>
        <rect x="137" y="42" width="16" height="30" fill="#C4D1DF"/>
        <rect x="122" y="14" width="14" height="36" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="154" y="14" width="14" height="36" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="122" y="64" width="14" height="32" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="154" y="64" width="14" height="32" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <!-- Shenzhou-24 capsule docking -->
        <polygon points="88,51 107,51 111,57 107,63 88,63" fill="#F4A236"/>
        <rect x="64" y="50" width="24" height="14" fill="#D5DEE8"/>
        <rect x="70" y="32" width="11" height="18" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="70" y="64" width="11" height="18" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <!-- Pakistan crescent emblem -->
        <circle cx="34" cy="57" r="15" fill="#0E6B44"/>
        <circle cx="36" cy="57" r="9" fill="#FFFFFF"/>
        <circle cx="40" cy="56" r="7.5" fill="#0E6B44"/>
        <!-- Clean non-time orbital badge -->
        <rect x="200" y="28" width="108" height="30" fill="#E2B04A"/>
        <text x="254" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="15.5" font-weight="800" fill="#132038">TIANGONG</text>
      </svg>`,
  },
];

// Row 2: 5 Secondary Illustrated Visual Cards (#4-#8)
const SECONDARY_ROW_1 = [
  {
    pin: 4,
    region: 'AFRICA',
    status: 'CONFIRMED',
    agency: 'Guardian',
    headline: 'Cairo Ring Road tanker blast kills at least 31',
    summary: 'Fuel truck overturns in Al-Warraq, Giza at 16:08 UTC, engulfing 25+ vehicles and injuring 21+.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#F2E9DF"/>
        <rect x="0" y="72" width="192" height="12" fill="#2A2F38"/>
        <rect x="22" y="84" width="12" height="16" fill="#5A6270"/>
        <rect x="148" y="84" width="12" height="16" fill="#5A6270"/>
        <line x1="6" y1="78" x2="186" y2="78" stroke="#E2B04A" stroke-width="1.8" stroke-dasharray="9 6"/>
        <circle cx="88" cy="34" r="18" fill="#3B4350" opacity="0.45"/>
        <path d="M 58,72 Q 70,26 86,46 Q 96,18 112,48 Q 124,34 130,72 Z" fill="#B42318"/>
        <path d="M 72,72 Q 84,42 94,56 Q 102,40 114,72 Z" fill="#F4A236"/>
        <rect x="20" y="57" width="46" height="14" rx="6" fill="#182230" transform="rotate(-8 43 64)"/>
        <rect x="104" y="9" width="80" height="25" fill="#B42318"/>
        <text x="144" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">31+ DEAD</text>
      </svg>`,
  },
  {
    pin: 5,
    region: 'OCEANIA',
    status: 'OFFICIAL',
    agency: 'Al Jazeera',
    headline: 'Australia & Solomons sign A$740m pact',
    summary: '10-year Canberra security treaty (A$670m grants, A$70m loans) bars foreign military bases.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#E4EEF2"/>
        <path d="M 0,80 Q 32,72 64,80 T 128,80 T 192,80 L 192,100 L 0,100 Z" fill="#16658A" opacity="0.22"/>
        <polygon points="14,58 28,38 50,40 62,30 78,44 74,66 56,74 40,64 22,66" fill="#16658A"/>
        <circle cx="100" cy="38" r="4.5" fill="#0E6B44"/><circle cx="112" cy="43" r="5" fill="#0E6B44"/>
        <path d="M 64,38 Q 84,18 102,36" fill="none" stroke="#C27D1A" stroke-width="2.8" stroke-dasharray="4 3"/>
        <path d="M 140,50 L 162,50 L 162,68 Q 162,80 151,86 Q 140,80 140,68 Z" fill="#182230"/>
        <path d="M 145,67 L 150,72 L 157,59" fill="none" stroke="#E2B04A" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="104" y="9" width="80" height="25" fill="#16658A"/>
        <text x="144" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#FFFFFF">A$740m</text>
      </svg>`,
  },
  {
    pin: 6,
    region: 'EUROPE',
    status: 'OFFICIAL',
    agency: 'EU · UK CMA',
    headline: 'EU & UK fine fragrance cartel €570m+',
    summary: 'EU levies €471.9m and UK adds £85m on Givaudan, Firmenich, and IFF over price-fixing.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#EAEFE9"/>
        <rect x="14" y="44" width="22" height="38" rx="2" fill="#2C5E3B"/>
        <rect x="21" y="33" width="8" height="11" fill="#182230"/>
        <rect x="44" y="38" width="24" height="44" rx="2" fill="#1D4E89"/>
        <rect x="52" y="27" width="8" height="11" fill="#182230"/>
        <rect x="76" y="44" width="22" height="38" rx="2" fill="#9A5B13"/>
        <rect x="83" y="33" width="8" height="11" fill="#182230"/>
        <line x1="8" y1="78" x2="104" y2="34" stroke="#B42318" stroke-width="4"/>
        <line x1="146" y1="46" x2="146" y2="86" stroke="#182230" stroke-width="2.6"/>
        <line x1="124" y1="54" x2="168" y2="54" stroke="#182230" stroke-width="2.6"/>
        <line x1="134" y1="86" x2="158" y2="86" stroke="#182230" stroke-width="3"/>
        <path d="M 124,54 L 117,71 L 131,71 Z" fill="#C27D1A"/>
        <path d="M 168,54 L 161,71 L 175,71 Z" fill="#C27D1A"/>
        <rect x="104" y="9" width="80" height="25" fill="#2C5E3B"/>
        <text x="144" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#FFFFFF">€570m+</text>
      </svg>`,
  },
  {
    pin: 7,
    region: 'EUROPE · UK',
    status: 'OFFICIAL',
    agency: 'Ofgem',
    headline: 'UK energy price cap jumps 26% to £2,166',
    summary: 'Ofgem raises Jan–Mar 2027 typical annual bill from £1,723 amid volatile gas prices.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#F4EDE2"/>
        <!-- Home silhouette + electric bolt -->
        <polygon points="14,54 48,22 82,54 82,88 14,88" fill="#182230"/>
        <polygon points="50,38 36,62 47,62 43,80 62,55 51,55" fill="#F4A236"/>
        <!-- Clean step surge bars well below top-right badge -->
        <rect x="96" y="64" width="26" height="24" fill="#4A5568"/>
        <rect x="132" y="46" width="26" height="42" fill="#B42318"/>
        <polyline points="96,58 132,42 164,38" fill="none" stroke="#B42318" stroke-width="3"/>
        <polygon points="170,38 159,33 161,44" fill="#B42318"/>
        <rect x="104" y="9" width="80" height="25" fill="#B42318"/>
        <text x="144" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#FFFFFF">+26%</text>
      </svg>`,
  },
  {
    pin: 8,
    region: 'SE ASIA',
    status: 'CONFIRMED',
    agency: 'WashPost',
    headline: 'Indonesia gold mine flood kills 9, traps 17+',
    summary: 'Overflowing river inundates 100m illegal shaft in Bogor, West Java; rescue pumping continues.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#EFEAE2"/>
        <polygon points="0,42 86,42 116,100 0,100" fill="#6E5A44"/>
        <rect x="26" y="42" width="38" height="58" fill="#182230"/>
        <line x1="24" y1="42" x2="66" y2="42" stroke="#C27D1A" stroke-width="4.5"/>
        <path d="M 26,70 Q 45,60 64,70 L 64,100 L 26,100 Z" fill="#1D6FA5"/>
        <path d="M 76,72 Q 106,60 136,72 T 192,72 L 192,100 L 76,100 Z" fill="#1D6FA5" opacity="0.72"/>
        <rect x="104" y="9" width="80" height="25" fill="#B55D00"/>
        <text x="144" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#FFFFFF">9 DEAD</text>
      </svg>`,
  },
];

// Row 3: 5 Secondary Illustrated Visual Cards (#9-#13)
const SECONDARY_ROW_2 = [
  {
    pin: 9,
    region: 'SOUTH ASIA',
    status: 'OFFICIAL',
    agency: 'WashPost',
    headline: 'Bangladesh lifts garment wage to Tk 17,000',
    summary: 'Board raises entry pay 36% from Tk 12,500 after weeks of unrest; unions march for more.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#E8F0EE"/>
        <polygon points="12,88 12,48 35,34 35,48 58,34 58,48 81,34 81,88" fill="#0E6B6B"/>
        <rect x="22" y="60" width="10" height="14" fill="#FBF7EE"/>
        <rect x="42" y="60" width="10" height="14" fill="#FBF7EE"/>
        <rect x="62" y="60" width="10" height="14" fill="#FBF7EE"/>
        <rect x="98" y="62" width="24" height="26" fill="#7A8A8A"/>
        <rect x="132" y="46" width="24" height="42" fill="#0E6B6B"/>
        <rect x="98" y="9" width="86" height="25" fill="#0E6B6B"/>
        <text x="141" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">Tk 17,000</text>
      </svg>`,
  },
  {
    pin: 10,
    region: 'EUROPE',
    status: 'CONFIRMED',
    agency: 'Guardian',
    headline: 'Russian strikes cut power in 5 Ukraine regions',
    summary: 'Overnight drone and missile waves hit grid sites in Odesa, Kharkiv, and Donetsk.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#1E2736"/>
        <g stroke="#B8C4D4" stroke-width="2.2" fill="none">
          <line x1="48" y1="20" x2="30" y2="90"/><line x1="48" y1="20" x2="66" y2="90"/>
          <line x1="22" y1="36" x2="74" y2="36"/><line x1="26" y1="54" x2="70" y2="54"/>
          <line x1="34" y1="72" x2="62" y2="72"/>
        </g>
        <polyline points="132,52 98,59 108,68 78,76" fill="none" stroke="#E04F3E" stroke-width="3.6"/>
        <circle cx="74" cy="77" r="7" fill="#F4A236"/>
        <rect x="96" y="9" width="88" height="25" fill="#B42318"/>
        <text x="140" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">5 REGIONS</text>
      </svg>`,
  },
  {
    pin: 11,
    region: 'MIDDLE EAST',
    status: 'REPORTED',
    agency: 'Reuters',
    headline: 'Saudis down 4 Houthi drones at Ras Tanura',
    summary: 'Coalition says defences cleared eastern oil hub with no injuries; Houthis claim fire.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#F2ECE4"/>
        <rect x="14" y="52" width="16" height="36" fill="#182230"/>
        <rect x="34" y="38" width="13" height="50" fill="#2D3748"/>
        <rect x="51" y="60" width="24" height="28" fill="#4A5568"/>
        <path d="M 86,88 A 46,46 0 0,1 178,88" fill="none" stroke="#2C5E3B" stroke-width="2.2" stroke-dasharray="4 3"/>
        <path d="M 104,88 A 28,28 0 0,1 160,88" fill="none" stroke="#2C5E3B" stroke-width="2"/>
        <circle cx="116" cy="58" r="5" fill="#B42318"/><circle cx="146" cy="52" r="5" fill="#B42318"/>
        <line x1="112" y1="54" x2="120" y2="62" stroke="#FFFFFF" stroke-width="1.8"/>
        <line x1="142" y1="48" x2="150" y2="56" stroke="#FFFFFF" stroke-width="1.8"/>
        <rect x="98" y="9" width="86" height="25" fill="#A63A1E"/>
        <text x="141" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">4 DRONES</text>
      </svg>`,
  },
  {
    pin: 12,
    region: 'MIDDLE EAST',
    status: 'CONFIRMED',
    agency: 'CNN · Al-Monitor',
    headline: 'Judges urge dropping Netanyahu bribery case',
    summary: 'Jerusalem court summons AG and recommends dropping Case 4000 bribery charge.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#ECEEF2"/>
        <polygon points="14,42 54,20 94,42" fill="#182230"/>
        <rect x="18" y="44" width="72" height="4" fill="#2D3748"/>
        <rect x="24" y="48" width="8" height="34" fill="#4A5568"/>
        <rect x="44" y="48" width="8" height="34" fill="#4A5568"/>
        <rect x="64" y="48" width="8" height="34" fill="#4A5568"/>
        <rect x="80" y="48" width="8" height="34" fill="#4A5568"/>
        <rect x="14" y="82" width="80" height="6" fill="#182230"/>
        <rect x="122" y="52" width="28" height="12" rx="2" fill="#8A5300" transform="rotate(-25 136 58)"/>
        <line x1="138" y1="62" x2="166" y2="82" stroke="#8A5300" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="96" y="9" width="88" height="25" fill="#1D4E89"/>
        <text x="140" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="800" fill="#FFFFFF">CASE 4000</text>
      </svg>`,
  },
  {
    pin: 13,
    region: 'AFRICA',
    status: 'OFFICIAL',
    agency: 'Daily Maverick',
    headline: 'SA court voids Ramaphosa farmgate report',
    summary: 'Western Cape High Court unanimously sets aside 2022 Phala Phala panel findings.',
    art: () => `
      <svg viewBox="0 0 192 100" width="192" height="100" xmlns="http://www.w3.org/2000/svg">
        <rect width="192" height="100" fill="#F2EDE2"/>
        <rect x="18" y="18" width="60" height="68" fill="#FFFFFF" stroke="#182230" stroke-width="2"/>
        <line x1="28" y1="32" x2="68" y2="32" stroke="#9AA3B0" stroke-width="2.6"/>
        <line x1="28" y1="44" x2="64" y2="44" stroke="#9AA3B0" stroke-width="2.6"/>
        <line x1="28" y1="56" x2="68" y2="56" stroke="#9AA3B0" stroke-width="2.6"/>
        <line x1="28" y1="68" x2="54" y2="68" stroke="#9AA3B0" stroke-width="2.6"/>
        <line x1="16" y1="80" x2="80" y2="24" stroke="#9A5B13" stroke-width="4"/>
        <circle cx="136" cy="66" r="16" fill="#2C5E3B"/>
        <path d="M 128,66 L 134,72 L 145,59" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="102" y="9" width="82" height="25" fill="#9A5B13"/>
        <text x="143" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">VOIDED</text>
      </svg>`,
  },
];

// Compact 22-item single-story roundup ("ALSO ON WEDNESDAY 25 NOVEMBER") across 2 concise columns (11 left + 11 right)
const ROUNDUP_LEFT = [
  { reg: 'US', text: 'Oct PCE hits 3.8% YoY (core 3.3%); Q3 GDP 4.3%', agency: 'BEA' },
  { reg: 'US', text: 'Wall Street dips: Nvidia -3.9%, Nasdaq -0.62%', agency: 'AP' },
  { reg: 'US', text: 'Thanksgiving storms hit 25+ states; Pacifica Pier', agency: 'AP' },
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
  // North & Central America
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
  // South America
  [
    [-78.0,8.5],[-75.5,10.5],[-71.5,12.2],[-62.0,10.5],[-52.0,4.8],[-49.0,0.0],[-41.5,-2.8],
    [-35.2,-5.8],[-34.8,-8.0],[-38.5,-13.0],[-39.2,-18.0],[-41.0,-22.5],[-43.2,-23.0],[-48.5,-27.5],
    [-53.5,-33.7],[-58.0,-35.0],[-62.0,-39.0],[-65.0,-43.0],[-67.5,-47.0],[-68.5,-52.5],[-67.0,-55.0],
    [-73.5,-53.0],[-75.5,-46.0],[-73.5,-38.0],[-71.6,-33.0],[-70.5,-20.0],[-71.5,-17.5],[-77.1,-12.0],
    [-81.3,-4.8],[-80.0,-2.0],[-78.0,2.0],[-77.5,7.5]
  ],
  // Iceland, UK & Ireland
  [[-24.0,64.0],[-14.0,65.0],[-16.0,66.4],[-23.5,65.8]],
  [[-5.6,50.1],[-4.9,55.0],[-5.8,58.5],[-1.8,57.7],[1.7,52.5],[1.3,51.1],[-2.0,50.6]],
  [[-10.2,51.8],[-9.9,54.4],[-6.1,55.2],[-6.1,52.2]],
  // Eurasia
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
  // Africa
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
  // Japan, Taiwan, Philippines
  [[140.0,42.0],[145.5,43.3],[144.2,45.2],[141.3,45.4]],
  [[131.0,34.0],[135.5,33.5],[140.8,35.5],[142.0,39.5],[140.5,41.3],[138.8,38.0],[135.5,35.6],[131.0,34.4]],
  [[129.8,31.3],[131.8,31.5],[131.5,33.8],[129.8,33.4]],
  [[120.2,22.0],[121.9,25.2],[121.0,25.2],[120.1,23.2]],
  [[120.0,18.4],[122.4,18.2],[124.2,13.0],[126.2,7.2],[122.2,6.8],[120.5,14.5]],
  // Indonesia, Papua, Solomon Islands
  [[95.3,5.5],[98.5,3.8],[102.5,1.5],[104.5,-1.5],[105.9,-5.8],[104.2,-5.8],[102.0,-3.8],[99.5,-0.5],[96.5,3.2]],
  [[105.2,-6.0],[107.8,-6.0],[110.8,-6.6],[114.4,-7.7],[114.4,-8.7],[111.0,-8.3],[107.8,-7.7],[105.4,-7.0]],
  [[109.0,1.5],[117.5,6.8],[118.8,1.0],[116.0,-3.8],[111.0,-3.3],[109.2,-1.0]],
  [[119.0,1.0],[125.0,1.5],[122.8,-5.2],[119.2,-5.2]],
  [[131.0,-1.5],[141.0,-2.8],[150.5,-10.2],[146.5,-9.5],[141.0,-8.5],[134.5,-4.2]],
  [[155.8,-6.8],[162.0,-10.2],[161.2,-11.0],[155.5,-7.6]],
  // Australia, Tasmania, New Zealand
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

// 13 pins matching Cards #1-#13 exactly!
// dx/dy are tiny leader offsets ONLY for adjacent European/Levant pairs so anchor dot sits on exact (lon,lat) while badges stay 100% uncollided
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
const MAP_H = 142;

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
        <h3 class="sec-hed">${esc(c.headline)}</h3>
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
      <h2 class="hero-hed">${esc(s.headline)}</h2>
      <p class="hero-sum">${esc(s.summary)}</p>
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
    padding: 8px 12px 7px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  /* Masthead (~72px) */
  .masthead {
    border-top: 3px solid #151922;
    border-bottom: 3px double #151922;
    padding: 3px 0 4px 0;
    text-align: center;
  }
  .kicker {
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #464E59;
    text-transform: uppercase;
    margin-bottom: 1px;
  }
  .date-title {
    font-family: 'Times New Roman', Georgia, serif;
    font-size: 48px;
    font-weight: 700;
    line-height: 0.96;
    letter-spacing: 0.015em;
    color: #11151C;
    font-variant-numeric: lining-nums;
    white-space: nowrap;
  }
  .deck {
    font-size: 10.2px;
    font-weight: 600;
    color: #2A313C;
    margin-top: 2px;
    line-height: 1.15;
  }

  /* Band 2: 3 Hero Cards (~254px) */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 11px;
    padding: 8px 0 8px 0;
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
    margin-bottom: 5px;
    line-height: 0;
  }
  .card-art svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .hero-hed {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 15.8px;
    font-weight: 800;
    line-height: 1.14;
    color: #11151C;
    margin-bottom: 3px;
    font-variant-numeric: lining-nums;
  }
  .hero-sum {
    font-size: 10.3px;
    line-height: 1.25;
    color: #252C36;
  }

  /* Bands 3 & 4: Two 5-Card Secondary Illustrated Visual Rows (~222px each) */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 9px;
    padding: 9px 0 9px 0;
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
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 12.6px;
    font-weight: 800;
    line-height: 1.13;
    color: #11151C;
    margin-bottom: 2px;
    font-variant-numeric: lining-nums;
  }
  .sec-sum {
    font-size: 10.0px;
    line-height: 1.20;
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

  /* Band 5: Compact Bottom Band (~202px): 13-Pin Mini-Map + 2-Col Roundup */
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
    line-height: 1.22;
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

  /* Band 6: Clean 1-line Neutral Verification Legend Footer */
  .scope-footer {
    border-top: 1px solid #C8BFA8;
    padding-top: 4px;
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
      <div class="kicker">World News Front Page &middot; Single-Day Record (00:00&ndash;23:59 UTC) &middot; 35 Verified Stories &middot; 10 Regions &middot; 14 Fields</div>
      <h1 class="date-title">Wednesday 25 November 2026</h1>
      <div class="deck">US proposes tariffs on 14 economies &middot; Seoul KOSPI falls 6.16% &middot; Pakistan&rsquo;s 1st astronaut docks at Tiangong &middot; Cairo tanker blast kills 31+</div>
    </header>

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
      <b>25 Nov 2026 (00:00&ndash;23:59 UTC)</b> &middot; All 35 items verified to date &middot; <b>OFFICIAL</b> = authority figure/act &middot; <b>CONFIRMED</b> = multi-agency &middot; <b>REPORTED/CLAIM</b> = attributed &middot; Original vector graphics.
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
