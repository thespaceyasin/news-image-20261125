// Broadsheet poster generator for Wednesday 25 November 2026 (00:00-23:59 UTC)
// Authored from scratch for make.fun news-image-20261125.
// Produces a 1024x1024 RGB PNG (<= 1 MiB) + 300x300 Lanczos preview + DOM typography/overflow audit.

import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const BUILD_DIR = join(ROOT, '.build');
const SCRATCH_PREVIEW =
  'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\f9488b3d-9c3a-4e34-afcc-11cd661f248e\\scratch\\preview-300.png';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// Region palette: muted high-contrast print inks for broadsheet legibility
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

const KEY_NUMBERS = [
  { figure: '14', label: 'US 301 TARIFF TARGETS', sub: '15%–35% proposed', accent: '#1D4E89' },
  { figure: '-6.16%', label: 'SEOUL KOSPI CLOSE', sub: 'SK Hynix -11.1%', accent: '#B42318' },
  { figure: '00:18', label: 'SHENZHOU-24 UTC', sub: '1st Pakistani in orbit', accent: '#2D3A6E' },
  { figure: '31+', label: 'CAIRO TANKER DEAD', sub: '21+ hurt, Al-Warraq', accent: '#9A5B13' },
  { figure: 'A$740m', label: 'AU–SOLOMONS PACT', sub: '10-yr security treaty', accent: '#16658A' },
  { figure: '€570m+', label: 'EU & UK CARTEL FINES', sub: 'EU €471.9m · UK £85m', accent: '#2C5E3B' },
];

const LEAD_STORIES = [
  {
    pin: 1,
    region: 'NORTH AMERICA',
    status: 'OFFICIAL',
    agency: 'USTR · WashPost',
    headline: 'US proposes Section 301 tariffs of 15%–35% on 14 economies',
    summary:
      'USTR targets industrial excess capacity: 15% on EU, Japan, S. Korea, Taiwan and Switzerland; up to 20% China, 25% India, 35% Vietnam. Public hearings open Jan 2027.',
    art: () => `
      <svg viewBox="0 0 318 82" width="318" height="82" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="82" fill="#EFE9DB"/>
        <rect x="0" y="64" width="318" height="18" fill="#1D4E89" opacity="0.16"/>
        <!-- Cargo hull -->
        <polygon points="10,62 136,62 125,74 18,74" fill="#182230"/>
        <rect x="20" y="47" width="20" height="15" fill="#B42318"/>
        <rect x="42" y="47" width="20" height="15" fill="#1D4E89"/>
        <rect x="64" y="47" width="20" height="15" fill="#C27D1A"/>
        <rect x="86" y="47" width="20" height="15" fill="#2C5E3B"/>
        <rect x="31" y="32" width="20" height="14" fill="#1D4E89"/>
        <rect x="53" y="32" width="20" height="14" fill="#B42318"/>
        <rect x="75" y="32" width="20" height="14" fill="#4A5568"/>
        <rect x="110" y="26" width="15" height="36" fill="#2D3748"/>
        <rect x="114" y="18" width="6" height="8" fill="#B42318"/>
        <!-- Tariff barrier wall -->
        <rect x="148" y="10" width="9" height="64" fill="#B42318"/>
        <polygon points="138,36 148,42 138,48" fill="#B42318"/>
        <!-- Rising rate step bars cleanly left of focal badge -->
        <rect x="166" y="50" width="13" height="24" fill="#1D4E89"/>
        <rect x="182" y="40" width="13" height="34" fill="#1D4E89" opacity="0.82"/>
        <rect x="198" y="28" width="13" height="46" fill="#C27D1A"/>
        <rect x="214" y="14" width="13" height="60" fill="#B42318"/>
        <!-- Single bold crisp focal numeral with generous clear margin -->
        <rect x="234" y="10" width="78" height="26" fill="#1D4E89"/>
        <text x="273" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#FFFFFF">15%–35%</text>
        <line x1="0" y1="81.5" x2="318" y2="81.5" stroke="#182230" stroke-width="1"/>
      </svg>`,
  },
  {
    pin: 2,
    region: 'EAST ASIA',
    status: 'CONFIRMED',
    agency: 'Reuters · AP',
    headline: 'Seoul KOSPI drops 6.16% in sharp AI semiconductor sell-off',
    summary:
      'South Korea\'s benchmark closes at 4,697.5 as SK Hynix tumbles 11.1% and Samsung Electronics falls 9.9% amid investor doubts over AI capital returns.',
    art: () => `
      <svg viewBox="0 0 318 82" width="318" height="82" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="82" fill="#F3EAE4"/>
        <!-- Subtle chart gridlines -->
        <line x1="88" y1="18" x2="306" y2="18" stroke="#D5C8BC" stroke-width="1"/>
        <line x1="88" y1="38" x2="306" y2="38" stroke="#D5C8BC" stroke-width="1"/>
        <line x1="88" y1="58" x2="306" y2="58" stroke="#D5C8BC" stroke-width="1"/>
        <!-- Stylized microchip icon -->
        <rect x="18" y="18" width="46" height="46" fill="#182230"/>
        <rect x="26" y="26" width="30" height="30" fill="#2A394D" stroke="#E2B04A" stroke-width="1.5"/>
        <line x1="34" y1="26" x2="34" y2="56" stroke="#E2B04A" stroke-width="1"/>
        <line x1="48" y1="26" x2="48" y2="56" stroke="#E2B04A" stroke-width="1"/>
        <line x1="26" y1="41" x2="56" y2="41" stroke="#E2B04A" stroke-width="1"/>
        <!-- Chip pins -->
        <g stroke="#182230" stroke-width="2.5">
          <line x1="10" y1="26" x2="18" y2="26"/><line x1="10" y1="36" x2="18" y2="36"/>
          <line x1="10" y1="46" x2="18" y2="46"/><line x1="10" y1="56" x2="18" y2="56"/>
          <line x1="64" y1="26" x2="72" y2="26"/><line x1="64" y1="36" x2="72" y2="36"/>
          <line x1="64" y1="46" x2="72" y2="46"/><line x1="64" y1="56" x2="72" y2="56"/>
        </g>
        <!-- Plunge area and jagged crimson line -->
        <polygon points="88,20 128,24 156,34 188,30 222,52 256,48 294,68 294,76 88,76" fill="#B42318" opacity="0.16"/>
        <polyline points="88,20 128,24 156,34 188,30 222,52 256,48 294,68" fill="none" stroke="#B42318" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="298,70 286,70 294,59" fill="#B42318"/>
        <!-- Single bold crisp focal numeral -->
        <rect x="218" y="10" width="90" height="26" fill="#B42318"/>
        <text x="263" y="29" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#FFFFFF">-6.16%</text>
        <line x1="0" y1="81.5" x2="318" y2="81.5" stroke="#182230" stroke-width="1"/>
      </svg>`,
  },
  {
    pin: 3,
    region: 'WORLD & SPACE',
    status: 'CONFIRMED',
    agency: 'Xinhua · Al Jazeera',
    headline: 'Pakistan\'s first astronaut docks at China\'s Tiangong station',
    summary:
      'Shenzhou-24 lifts off from Jiuquan at 00:18 UTC with Tang Hongbo, Wu Yi, and Muhammad Zeeshan Ali — Tiangong\'s first foreign crewmate — docking at 03:56 UTC.',
    art: () => `
      <svg viewBox="0 0 318 82" width="318" height="82" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="82" fill="#132038"/>
        <!-- Stars -->
        <circle cx="24" cy="14" r="1.2" fill="#FBF7EE"/><circle cx="62" cy="22" r="1" fill="#FBF7EE"/>
        <circle cx="110" cy="12" r="1.3" fill="#E2B04A"/><circle cx="195" cy="16" r="1.1" fill="#FBF7EE"/>
        <circle cx="268" cy="14" r="1.2" fill="#FBF7EE"/><circle cx="298" cy="28" r="1" fill="#FBF7EE"/>
        <!-- Earth curvature horizon -->
        <path d="M 0,74 Q 159,48 318,74 L 318,82 L 0,82 Z" fill="#1D5D8C"/>
        <path d="M 0,74 Q 159,48 318,74" fill="none" stroke="#6EC1E4" stroke-width="2"/>
        <!-- Tiangong core + solar wings -->
        <rect x="112" y="34" width="62" height="10" rx="2" fill="#E6ECF2"/>
        <rect x="136" y="28" width="14" height="22" fill="#C4D1DF"/>
        <rect x="122" y="10" width="12" height="24" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="152" y="10" width="12" height="24" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="122" y="44" width="12" height="22" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="152" y="44" width="12" height="22" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <!-- Shenzhou-24 docking capsule -->
        <polygon points="88,35 106,35 110,39 106,43 88,43" fill="#F4A236"/>
        <rect x="66" y="34" width="22" height="10" fill="#D5DEE8"/>
        <rect x="72" y="22" width="10" height="12" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <rect x="72" y="44" width="10" height="12" fill="#2A75B3" stroke="#85C7F2" stroke-width="1"/>
        <!-- Pakistan crescent emblem accent -->
        <circle cx="34" cy="40" r="12" fill="#0E6B44"/>
        <circle cx="36" cy="40" r="7" fill="#FFFFFF"/>
        <circle cx="39" cy="39" r="6" fill="#0E6B44"/>
        <!-- Single bold crisp focal badge -->
        <rect x="206" y="20" width="100" height="26" fill="#E2B04A"/>
        <text x="256" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#132038">00:18 UTC</text>
      </svg>`,
  },
];

const FEATURE_STORIES = [
  {
    pin: 4,
    region: 'AFRICA',
    status: 'CONFIRMED',
    agency: 'Guardian · CBS News',
    headline: 'Cairo Ring Road fuel tanker explosion kills at least 31',
    summary:
      'Overturned fuel truck near Al-Warraq, Giza sparks fireball at 16:08 UTC, engulfing 25+ vehicles and injuring 21+.',
    art: () => `
      <svg viewBox="0 0 318 54" width="318" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="54" fill="#F2E9DF"/>
        <!-- Highway overpass & support piers -->
        <rect x="0" y="36" width="318" height="10" fill="#2A2F38"/>
        <rect x="26" y="46" width="12" height="8" fill="#5A6270"/>
        <rect x="176" y="46" width="12" height="8" fill="#5A6270"/>
        <rect x="284" y="46" width="12" height="8" fill="#5A6270"/>
        <line x1="10" y1="41" x2="308" y2="41" stroke="#E2B04A" stroke-width="1.6" stroke-dasharray="10 8"/>
        <!-- Smoke & dramatic flame plume -->
        <circle cx="114" cy="17" r="14" fill="#3B4350" opacity="0.52"/>
        <circle cx="136" cy="13" r="12" fill="#3B4350" opacity="0.40"/>
        <path d="M 84,36 Q 94,7 110,22 Q 119,2 134,23 Q 146,13 152,36 Z" fill="#B42318"/>
        <path d="M 98,36 Q 108,16 118,28 Q 127,15 138,36 Z" fill="#F4A236"/>
        <!-- Overturned fuel tanker & cab -->
        <rect x="40" y="24" width="54" height="13" rx="6" fill="#182230" transform="rotate(-7 67 30)"/>
        <rect x="24" y="28" width="14" height="9" rx="2" fill="#4A5260"/>
        <rect x="166" y="28" width="22" height="8" rx="2" fill="#4A5260"/>
        <!-- Single bold crisp callout -->
        <rect x="214" y="7" width="96" height="24" fill="#B42318"/>
        <text x="262" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="800" fill="#FFFFFF">31+ DEAD</text>
      </svg>`,
  },
  {
    pin: 5,
    region: 'OCEANIA',
    status: 'OFFICIAL',
    agency: 'Al Jazeera · Guardian',
    headline: 'Australia and Solomon Islands sign A$740m security pact',
    summary:
      'PMs Albanese and Wale sign 10-year Canberra treaty (A$670m grants, A$70m loans) barring foreign military bases.',
    art: () => `
      <svg viewBox="0 0 318 54" width="318" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="54" fill="#E6EFF3"/>
        <!-- Stylized ocean waves -->
        <path d="M 0,44 Q 40,38 80,44 T 160,44 T 240,44 T 318,44 L 318,54 L 0,54 Z" fill="#16658A" opacity="0.22"/>
        <!-- Australia simplified silhouette -->
        <polygon points="22,30 34,18 52,20 62,14 74,24 72,38 58,42 46,36 28,38" fill="#16658A"/>
        <!-- Solomon Islands archipelago dots -->
        <circle cx="114" cy="18" r="3.5" fill="#0E6B44"/>
        <circle cx="124" cy="22" r="4" fill="#0E6B44"/>
        <circle cx="134" cy="27" r="3.2" fill="#0E6B44"/>
        <!-- Treaty bridge arc -->
        <path d="M 68,20 Q 94,6 116,18" fill="none" stroke="#C27D1A" stroke-width="2.5" stroke-dasharray="4 3"/>
        <!-- Security shield -->
        <path d="M 164,10 L 184,10 L 184,26 Q 184,38 174,44 Q 164,38 164,26 Z" fill="#182230"/>
        <path d="M 169,25 L 173,30 L 180,19" fill="none" stroke="#E2B04A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Single bold crisp callout -->
        <rect x="210" y="13" width="98" height="26" fill="#16658A"/>
        <text x="259" y="31" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">A$740m</text>
      </svg>`,
  },
  {
    pin: 6,
    region: 'EUROPE',
    status: 'OFFICIAL',
    agency: 'EU · UK CMA',
    headline: 'EU and UK fine fragrance cartel €570m+ for price-fixing',
    summary:
      'European Commission levies €471.9m and UK CMA adds £85m on Givaudan, Firmenich, and IFF over Unilever collusion.',
    art: () => `
      <svg viewBox="0 0 318 54" width="318" height="54" xmlns="http://www.w3.org/2000/svg">
        <rect width="318" height="54" fill="#EAEFE9"/>
        <!-- Three stylized fragrance flacons -->
        <rect x="24" y="20" width="20" height="24" rx="2" fill="#2C5E3B"/>
        <rect x="30" y="13" width="8" height="7" fill="#182230"/>
        <rect x="54" y="18" width="22" height="26" rx="2" fill="#1D4E89"/>
        <rect x="61" y="11" width="8" height="7" fill="#182230"/>
        <rect x="86" y="20" width="20" height="24" rx="2" fill="#9A5B13"/>
        <rect x="92" y="13" width="8" height="7" fill="#182230"/>
        <!-- Antitrust red strike bar across cartel -->
        <line x1="16" y1="42" x2="114" y2="14" stroke="#B42318" stroke-width="3.5"/>
        <!-- Justice scales emblem -->
        <line x1="158" y1="12" x2="158" y2="44" stroke="#182230" stroke-width="2.5"/>
        <line x1="138" y1="18" x2="178" y2="18" stroke="#182230" stroke-width="2.5"/>
        <line x1="146" y1="44" x2="170" y2="44" stroke="#182230" stroke-width="3"/>
        <path d="M 138,18 L 132,32 L 144,32 Z" fill="#C27D1A"/>
        <path d="M 178,18 L 172,32 L 184,32 Z" fill="#C27D1A"/>
        <!-- Single bold crisp callout -->
        <rect x="208" y="13" width="100" height="26" fill="#2C5E3B"/>
        <text x="258" y="31" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">€570m+</text>
      </svg>`,
  },
];

// 8 balanced, timezone-verified UTC anchors across Wednesday 25 November 2026 (00:00-23:59 UTC)
const UTC_TIMELINE = [
  { time: '00:18', text: 'Shenzhou-24 launches from Jiuquan with Pakistan\'s 1st astronaut' },
  { time: '03:56', text: 'Shenzhou-24 docks with China\'s Tiangong space station' },
  { time: '06:30', text: 'Seoul KOSPI closes -6.16%; Tokyo Nikkei closes -2.78%' },
  { time: '11:00', text: 'EU (€471.9m) & UK CMA (£85m) issue fragrance cartel fines' },
  { time: '13:30', text: 'US Oct PCE inflation hits 3.8% YoY (core 3.3%); Q3 GDP 4.3%' },
  { time: '16:08', text: 'Cairo Ring Road fuel tanker overturns and explodes (31+ dead)' },
  { time: '19:00', text: 'Fed Beige Book flags steady growth and persistent cost pressures' },
  { time: '21:55', text: 'UEFA Champions League Wed ends: Lille 2-1 Bayern, Brugge 0-3 Liverpool' },
];

// 30 single-line regional briefs (15 Left + 15 Right) + 6 illustrated = 36 verified stories, 10 regions, 14 fields
const LEFT_BRIEFS = [
  {
    region: 'NORTH AMERICA',
    items: [
      { text: 'US Oct PCE inflation rises to 3.8% YoY (core 3.3%); Q3 GDP grows 4.3%', agency: 'BEA · Guardian' },
      { text: 'Wall Street dips: Nvidia -3.9%, Nasdaq -0.62%, S&P 500 -0.25%', agency: 'AP' },
      { text: 'Thanksgiving storms hit 25+ states; king tides wreck Pacifica Pier', agency: 'AP · Reuters' },
    ],
  },
  {
    region: 'EUROPE',
    items: [
      { text: 'Overnight Russian strikes cut power in 5 Ukraine regions, incl. Odesa', agency: 'Guardian' },
      { text: 'Von der Leyen backs energy truce; EU chiefs boost Ukraine air cover', agency: 'EU · Reuters' },
      { text: 'Greece 24-hour general strike halts ferries, Athens rail, and flights', agency: 'AFP · AP' },
    ],
  },
  {
    region: 'MIDDLE EAST',
    items: [
      { text: 'Strait of Hormuz: IRGC says 2 tankers hit mines on restricted lanes', tag: 'CLAIM', agency: 'CBS News' },
      { text: 'Houthis claim Ras Tanura refinery attack; Saudi coalition blocks drones', tag: 'CLAIM', agency: 'Al Jazeera' },
      { text: 'Gaza: Israeli Al-Shati strike kills Hamas officer; 11 dead across Strip', tag: 'REPORTED', agency: 'Al-Monitor' },
    ],
  },
  {
    region: 'AFRICA',
    items: [
      { text: 'Eastern DR Congo fighting forces WHO Ebola teams to evacuate zones', agency: 'AP · WHO' },
      { text: 'South Africa High Court sets aside 2022 Phala Phala report on Ramaphosa', agency: 'Daily Maverick' },
      { text: 'Cape Town\'s Biovac secures €75m EIB loan for African vaccine plant', agency: 'EIB' },
    ],
  },
  {
    region: 'LATIN AMERICA',
    items: [
      { text: 'Brazil condemns proposed US Section 301 tariffs on aircraft and sugar', agency: 'Reuters' },
      { text: 'Brazil\'s central bank and CMN pass strict household debt credit rules', agency: 'Reuters' },
      { text: 'Mexico marks Nov 25 anti-violence day; crowds march in Mexico City', agency: 'UN Women · AP' },
    ],
  },
];

const RIGHT_BRIEFS = [
  {
    region: 'EAST ASIA',
    items: [
      { text: 'Tokyo Nikkei falls 2.78% to 57,012 as Kioxia (-12.1%) leads chip slide', agency: 'Reuters' },
      { text: 'China\'s Foreign Ministry slams US Section 301 tariffs as manipulation', agency: 'Guardian' },
      { text: 'Urban residents across Tokyo and Osaka protest rapid AI datacenter boom', agency: 'Reuters · SCMP' },
    ],
  },
  {
    region: 'SOUTH ASIA',
    items: [
      { text: 'Bangladesh raises garment minimum wage 36% to 17,000 taka; unions march', agency: 'WashPost' },
      { text: 'India: PM Modi reviews Rs 78,000cr rail, road & power projects at PRAGATI', agency: 'The Hindu · PIB' },
      { text: 'World Bank approves financing to deepen India\'s corporate bond markets', agency: 'World Bank' },
    ],
  },
  {
    region: 'SE ASIA',
    items: [
      { text: 'Indonesia: flash flood in Bogor illegal gold mine kills 9, traps 17+', agency: 'WashPost' },
      { text: 'Nvidia tells Dell & Supermicro to halt AI server shipments to 4 states', tag: 'REPORTED', agency: 'CNA' },
      { text: 'ASEAN disaster ministers open 14th Jakarta talks on 2026-2030 resilience', agency: 'ASEAN' },
    ],
  },
  {
    region: 'OCEANIA',
    items: [
      { text: 'Australia passes online safety law fining tech firms up to 5% of revenue', agency: 'Guardian' },
      { text: 'Tasmania: Flinders Island bushfire burns 14,500 ha, damages 6 homes', agency: 'Guardian' },
      { text: 'New Zealand: Radio NZ staff rally against 58 cuts amid NZ$11.8m deficit', agency: 'IFJ' },
    ],
  },
  {
    region: 'WORLD & SPACE',
    items: [
      { text: 'Space: ESA\'s Hera reveals stadium-sized DART crater on asteroid Dimorphos', agency: 'ESA' },
      { text: 'Chess: World champion D. Gukesh draws Game 2 vs Sindarov in Geneva (1-1)', agency: 'Guardian · FIDE' },
      { text: 'Football: UCL Wed — Lille 2-1 Bayern, Brugge 0-3 Liverpool, Sabah 1-4 Barca', agency: 'UEFA' },
    ],
  },
];

// High-fidelity geographic coastlines in [lon, lat] pairs projected through Tom Patterson's Natural Earth formula
const WORLD_POLYGONS = [
  // North America + Baja California + Gulf of Mexico + Yucatan + Central America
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
  // Baffin Island & Greenland
  [[-80,72],[-65,68],[-62,62],[-74,64],[-84,70]],
  [[-50,60],[-42,60],[-24,70],[-18,80],[-46,82],[-64,76],[-54,68]],
  // Cuba & Hispaniola
  [[-84.9,21.9],[-79.5,22.8],[-74.2,20.1],[-77.8,19.8],[-82.5,22.5]],
  [[-74.4,18.5],[-68.4,18.4],[-69.8,19.9],[-73.5,19.8]],
  // South America
  [
    [-78.0,8.5],[-75.5,10.5],[-71.5,12.2],[-62.0,10.5],[-52.0,4.8],[-49.0,0.0],[-41.5,-2.8],
    [-35.2,-5.8],[-34.8,-8.0],[-38.5,-13.0],[-39.2,-18.0],[-41.0,-22.5],[-43.2,-23.0],[-48.5,-27.5],
    [-53.5,-33.7],[-58.0,-35.0],[-62.0,-39.0],[-65.0,-43.0],[-67.5,-47.0],[-68.5,-52.5],[-67.0,-55.0],
    [-73.5,-53.0],[-75.5,-46.0],[-73.5,-38.0],[-71.6,-33.0],[-70.5,-20.0],[-71.5,-17.5],[-77.1,-12.0],
    [-81.3,-4.8],[-80.0,-2.0],[-78.0,2.0],[-77.5,7.5]
  ],
  // Iceland
  [[-24.0,64.0],[-14.0,65.0],[-16.0,66.4],[-23.5,65.8]],
  // UK & Ireland
  [[-5.6,50.1],[-4.9,55.0],[-5.8,58.5],[-1.8,57.7],[1.7,52.5],[1.3,51.1],[-2.0,50.6]],
  [[-10.2,51.8],[-9.9,54.4],[-6.1,55.2],[-6.1,52.2]],
  // Eurasia (Mainland Europe + Scandinavia + Russia + Anatolia + Arabia + India + SE Asia + China + Korea)
  [
    // Western & Northern Europe
    [-5.6,36.0],[-9.0,37.0],[-9.3,43.0],[-1.8,43.4],[-4.8,48.4],[1.8,50.9],[4.8,53.0],[8.6,54.0],
    [8.2,57.1],[10.6,57.7],[10.0,54.4],[14.3,53.9],[18.6,54.4],[21.1,56.0],[24.1,57.0],[28.0,60.0],
    // Scandinavia & Baltic
    [21.5,60.5],[21.0,63.5],[24.5,65.8],[19.5,63.0],[17.8,59.3],[13.0,55.5],[11.5,58.8],[5.2,59.0],
    [5.0,62.0],[12.0,66.5],[18.5,69.8],[29.5,70.5],[40.0,66.5],[44.0,67.5],
    // Arctic Siberia to Bering Strait
    [60.0,69.5],[72.0,72.5],[104.0,77.0],[135.0,72.0],[168.0,70.0],[179.0,66.0],[164.0,60.0],
    [157.0,51.0],[161.0,59.0],[141.0,54.0],[135.5,44.0],[131.0,42.5],
    // Korean Peninsula
    [129.4,39.5],[129.4,35.5],[126.5,34.5],[126.2,36.6],[125.0,38.0],[124.4,39.8],
    // Bohai, China East Coast, Indochina & Malay Peninsula
    [119.5,39.5],[118.0,38.5],[122.5,37.2],[121.8,31.2],[120.0,26.0],[114.2,22.3],[110.2,20.2],
    [106.7,20.8],[107.8,16.5],[109.3,12.8],[105.0,8.6],[100.5,13.5],[103.5,4.5],[103.8,1.3],
    [100.3,5.4],[98.5,10.0],[97.8,16.5],[94.3,16.0],[92.3,20.8],[91.8,22.3],
    // Bangladesh, India, Pakistan, Iran & Persian Gulf (Strait of Hormuz open between 56.3,27.1 and 56.4,26.2)
    [88.5,21.6],[85.8,19.8],[80.3,13.1],[77.5,8.1],[74.8,13.0],[72.8,19.0],[69.0,22.3],[67.0,24.9],
    [60.6,25.3],[56.3,27.1],[52.5,27.5],[50.0,29.0],[48.5,29.9],[51.5,25.3],[54.4,24.4],[56.4,26.2],
    // Arabian Peninsula, Red Sea east coast, Levant & Anatolia
    [59.8,22.5],[54.0,17.0],[45.0,12.8],[43.5,12.7],[39.1,21.5],[34.9,29.5],[34.3,31.3],[35.8,35.5],
    [36.0,36.8],[30.5,36.5],[26.3,39.0],[29.0,41.2],[36.0,41.5],[41.6,41.6],[39.0,47.0],[36.5,45.3],
    [33.5,44.5],[30.7,46.5],[29.6,45.2],[28.0,41.2],[23.8,37.8],[20.0,39.5],[13.8,45.6],[12.3,45.4],
    [15.8,41.8],[18.4,40.1],[15.7,37.9],[12.5,41.8],[8.9,44.4],[3.2,42.5],[0.0,38.5]
  ],
  // Africa (connected realistically at Sinai/Suez)
  [
    [-17.4,14.7],[-16.0,21.0],[-13.2,27.8],[-9.5,32.5],[-5.8,35.8],[3.0,36.8],[10.5,37.1],
    [11.5,33.2],[15.2,32.2],[20.0,32.5],[25.1,31.6],[29.9,31.2],[32.3,31.3],[34.2,31.3],
    [34.3,27.8],[32.5,29.9],[33.8,27.2],[35.5,24.0],[37.2,19.6],[43.3,12.6],[51.3,11.8],
    [45.3,2.0],[41.6,-1.6],[39.3,-6.8],[40.6,-10.5],[40.6,-15.0],[34.8,-19.8],[32.6,-26.0],
    [31.0,-29.9],[28.0,-33.0],[25.6,-34.0],[20.0,-34.8],[18.4,-34.4],[17.9,-32.8],[16.5,-28.6],
    [15.1,-26.6],[14.5,-22.9],[11.8,-17.2],[13.2,-8.8],[12.3,-6.0],[9.4,0.4],[9.3,4.0],
    [3.4,6.4],[-4.0,5.2],[-7.6,4.4],[-13.2,8.5],[-16.5,12.0]
  ],
  // Madagascar
  [[44.0,-25.2],[46.8,-12.5],[49.8,-15.5],[47.2,-25.0]],
  // Sri Lanka
  [[79.8,9.5],[81.8,7.3],[80.4,5.9],[79.7,7.8]],
  // Japan (Hokkaido, Honshu, Kyushu)
  [[140.0,42.0],[145.5,43.3],[144.2,45.2],[141.3,45.4]],
  [[131.0,34.0],[135.5,33.5],[140.8,35.5],[142.0,39.5],[140.5,41.3],[138.8,38.0],[135.5,35.6],[131.0,34.4]],
  [[129.8,31.3],[131.8,31.5],[131.5,33.8],[129.8,33.4]],
  // Taiwan & Philippines
  [[120.2,22.0],[121.9,25.2],[121.0,25.2],[120.1,23.2]],
  [[120.0,18.4],[122.4,18.2],[124.2,13.0],[126.2,7.2],[122.2,6.8],[120.5,14.5]],
  // Sumatra, Java (full 2.5 deg thickness so Bogor sits solidly on land), Borneo, Sulawesi, Papua
  [[95.3,5.5],[98.5,3.8],[102.5,1.5],[104.5,-1.5],[105.9,-5.8],[104.2,-5.8],[102.0,-3.8],[99.5,-0.5],[96.5,3.2]],
  [[105.2,-6.0],[107.8,-6.0],[110.8,-6.6],[114.4,-7.7],[114.4,-8.7],[111.0,-8.3],[107.8,-7.7],[105.4,-7.0]],
  [[109.0,1.5],[117.5,6.8],[118.8,1.0],[116.0,-3.8],[111.0,-3.3],[109.2,-1.0]],
  [[119.0,1.0],[125.0,1.5],[122.8,-5.2],[119.2,-5.2]],
  [[131.0,-1.5],[141.0,-2.8],[150.5,-10.2],[146.5,-9.5],[141.0,-8.5],[134.5,-4.2]],
  // Solomon Islands
  [[155.8,-6.8],[162.0,-10.2],[161.2,-11.0],[155.5,-7.6]],
  // Australia (true NSW/ACT/Victoria/Queensland/WA/NT coast) + Tasmania
  [
    [114.0,-22.0],[122.2,-18.0],[130.8,-12.4],[136.8,-12.2],[136.0,-15.5],[141.5,-16.5],
    [142.5,-10.7],[145.8,-16.9],[150.5,-22.5],[153.5,-28.0],[152.9,-31.5],[151.3,-33.9],
    [150.0,-37.5],[146.4,-39.1],[144.9,-37.8],[140.7,-38.0],[138.6,-34.9],[131.0,-31.5],
    [122.0,-34.0],[115.1,-34.3],[113.5,-25.0]
  ],
  [[144.7,-40.8],[148.3,-40.9],[147.0,-43.5],[145.3,-43.2]],
  // New Zealand (North & South Islands)
  [[172.8,-34.5],[178.5,-37.7],[175.3,-41.5],[173.8,-39.0]],
  [[172.7,-40.8],[174.2,-41.7],[168.4,-46.6],[166.5,-45.8]],
];

// Subtle inland reference features (Caspian Sea, Lake Victoria) + major regional border lines
const INLAND_WATER = [
  [[47.5,46.8],[53.5,45.5],[53.5,37.0],[49.0,37.5],[47.0,43.0]], // Caspian Sea
  [[31.8,-0.5],[34.0,-0.2],[34.2,-2.6],[31.7,-2.6]],              // Lake Victoria
];

const REGION_BORDERS = [
  [[-123.0,49.0],[-95.0,49.0],[-83.0,42.5],[-75.0,45.0],[-67.0,45.0]], // US-Canada
  [[-117.1,32.5],[-106.5,31.8],[-97.2,26.0]],                           // US-Mexico
  [[74.0,37.0],[88.0,49.0],[119.5,49.8],[135.0,48.5],[130.5,42.5]],     // China north/Mongolia/Russia
  [[74.0,37.0],[79.0,31.0],[88.0,27.5],[97.0,28.0],[102.0,21.5],[108.0,21.5]], // China south
  [[25.0,31.6],[25.0,22.0],[36.5,22.0]],                                // Egypt
  [[22.0,51.5],[32.0,52.0],[38.5,49.5],[38.0,47.0]],                    // Ukraine
];

const MAP_PINS = [
  { id: 1, lon: -77.04, lat: 38.90, region: 'NORTH AMERICA', label: 'DC', land: true },
  { id: 2, lon: 126.98, lat: 37.57, region: 'EAST ASIA', label: 'Seoul', land: true },
  { id: 3, lon: 100.29, lat: 40.96, region: 'WORLD & SPACE', label: 'Jiuquan', land: true },
  { id: 4, lon: 31.24, lat: 30.04, region: 'AFRICA', label: 'Cairo', land: true },
  { id: 5, lon: 149.13, lat: -35.28, region: 'OCEANIA', label: 'Canberra', land: true },
  { id: 6, lon: 4.35, lat: 50.85, region: 'EUROPE', label: 'Brussels', land: true },
  { id: 7, lon: 30.52, lat: 50.45, region: 'EUROPE', label: 'Kyiv', land: true },
  { id: 8, lon: 56.27, lat: 26.57, region: 'MIDDLE EAST', label: 'Hormuz', land: false },
  { id: 9, lon: 29.22, lat: -1.66, region: 'AFRICA', label: 'E. DRC', land: true },
  { id: 10, lon: 90.41, lat: 23.81, region: 'SOUTH ASIA', label: 'Dhaka', land: true },
  { id: 11, lon: 106.80, lat: -6.60, region: 'SE ASIA', label: 'Bogor', land: true },
  { id: 12, lon: -47.88, lat: -15.79, region: 'LATIN AMERICA', label: 'Brasilia', land: true },
  { id: 13, lon: -99.13, lat: 19.43, region: 'LATIN AMERICA', label: 'Mexico City', land: true },
  { id: 14, lon: 18.42, lat: -33.92, region: 'AFRICA', label: 'Cape Town', land: true },
];

// Tom Patterson's Natural Earth projection — identical transform applied to every coastline, border, graticule, and pin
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
  const x = 6 + ((rx - NE_BOUNDS.xMin) / (NE_BOUNDS.xMax - NE_BOUNDS.xMin)) * 472;
  const y = 3 + ((ry - NE_BOUNDS.yMin) / (NE_BOUNDS.yMax - NE_BOUNDS.yMin)) * 118;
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
    if (p.land && !inLand) failures.push(`Pin ${p.id} (${p.label}) fell outside land polygon`);
    if (!p.land && inLand) failures.push(`Pin ${p.id} (${p.label}) expected in strait water, fell on land`);
  }
  if (failures.length > 0) {
    throw new Error('Map geography check failed: ' + failures.join('; '));
  }
}

function buildWorldMapSvg() {
  verifyPinGeography();

  // Natural Earth curved outer ocean globe frame
  const globePts = [];
  for (let lat = 80; lat >= -56; lat -= 4) globePts.push(projectLonLat(180, lat));
  for (let lon = 180; lon >= -170; lon -= 10) globePts.push(projectLonLat(lon, -56));
  for (let lat = -56; lat <= 80; lat += 4) globePts.push(projectLonLat(-170, lat));
  for (let lon = -170; lon <= 180; lon += 10) globePts.push(projectLonLat(lon, 80));
  const globePath = globePts.map((pt) => pt.join(',')).join(' ');

  // Graticule parallels & meridians in Natural Earth projection
  const latLines = [60, 30, 0, -30]
    .map((lat) => {
      const pts = [];
      for (let lon = -170; lon <= 180; lon += 10) pts.push(projectLonLat(lon, lat).join(','));
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="#B7CAD6" stroke-width="0.55" stroke-dasharray="${lat === 0 ? '4 2' : '2 3'}"/>`;
    })
    .join('');

  const lonLines = [-120, -60, 0, 60, 120]
    .map((lon) => {
      const pts = [];
      for (let lat = -56; lat <= 80; lat += 6) pts.push(projectLonLat(lon, lat).join(','));
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="#C5D5DF" stroke-width="0.45"/>`;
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

  const borderLines = REGION_BORDERS.map((line) => {
    const pts = line.map(([lon, lat]) => projectLonLat(lon, lat).join(',')).join(' ');
    return `<polyline points="${pts}" fill="none" stroke="#B2A58C" stroke-width="0.55" stroke-dasharray="2 1.5"/>`;
  }).join('');

  const pinEls = MAP_PINS.map((p) => {
    const [x, y] = projectLonLat(p.lon, p.lat);
    const col = REGION_COLORS[p.region];
    const isTwoDigit = p.id >= 10;
    const shape = isTwoDigit
      ? `<ellipse cx="${x}" cy="${y}" rx="7.8" ry="5.7" fill="${col}" stroke="#FBF7EE" stroke-width="1.15"/>`
      : `<circle cx="${x}" cy="${y}" r="5.7" fill="${col}" stroke="#FBF7EE" stroke-width="1.15"/>`;
    return `
      <g class="map-pin" data-id="${p.id}" data-x="${x}" data-y="${y}">
        ${shape}
        <text x="${x}" y="${(y + 3.2).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" ${isTwoDigit ? 'letter-spacing="-0.4"' : ''} fill="#FFFFFF">${p.id}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 484 124" width="484" height="124" xmlns="http://www.w3.org/2000/svg">
      <rect width="484" height="124" fill="#F4EFE2"/>
      <polygon points="${globePath}" fill="#DCE9F0" stroke="#97ADBA" stroke-width="0.8"/>
      ${lonLines}
      ${latLines}
      ${landPaths}
      ${waterPaths}
      ${borderLines}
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

function renderStatusBadge(status) {
  const styles = {
    OFFICIAL: 'background:#1D4E89;color:#FFFFFF;',
    CONFIRMED: 'background:#2C5E3B;color:#FFFFFF;',
    REPORTED: 'background:#8A5300;color:#FFFFFF;',
    CLAIM: 'background:#B42318;color:#FFFFFF;',
  };
  return `<span class="badge" style="${styles[status] || ''}">${esc(status)}</span>`;
}

function renderBriefColumn(groups) {
  return groups
    .map(
      (g) => `
      <div class="brief-group">
        <div class="brief-region" style="border-left:4px solid ${REGION_COLORS[g.region]};color:${REGION_COLORS[g.region]};">${esc(g.region)}</div>
        ${g.items
          .map(
            (item) => `
          <div class="brief-row">
            <span class="brief-text">${item.tag ? `<span class="inline-tag tag-${item.tag.toLowerCase()}">${esc(item.tag)}</span> ` : ''}${esc(item.text)}</span>
            <span class="brief-agency">${esc(item.agency)}</span>
          </div>`
          )
          .join('')}
      </div>`
    )
    .join('');
}

function buildHtml() {
  const keyNumsHtml = KEY_NUMBERS.map(
    (k) => `
    <div class="knum-cell">
      <div class="knum-fig" style="color:${k.accent};">${esc(k.figure)}</div>
      <div class="knum-label">${esc(k.label)}</div>
      <div class="knum-sub">${esc(k.sub)}</div>
    </div>`
  ).join('');

  const leadsHtml = LEAD_STORIES.map(
    (s) => `
    <article class="lead-col">
      <div class="card-meta">
        <span class="pin-dot" style="background:${REGION_COLORS[s.region]};">${s.pin}</span>
        <span class="card-region" style="color:${REGION_COLORS[s.region]};">${esc(s.region)}</span>
        ${renderStatusBadge(s.status)}
        <span class="card-agency">${esc(s.agency)}</span>
      </div>
      <div class="card-art">${s.art()}</div>
      <h2 class="lead-hed">${esc(s.headline)}</h2>
      <p class="card-sum">${esc(s.summary)}</p>
    </article>`
  ).join('');

  const featuresHtml = FEATURE_STORIES.map(
    (s) => `
    <article class="feat-col">
      <div class="card-meta">
        <span class="pin-dot" style="background:${REGION_COLORS[s.region]};">${s.pin}</span>
        <span class="card-region" style="color:${REGION_COLORS[s.region]};">${esc(s.region)}</span>
        ${renderStatusBadge(s.status)}
        <span class="card-agency">${esc(s.agency)}</span>
      </div>
      <div class="card-art">${s.art()}</div>
      <h3 class="feat-hed">${esc(s.headline)}</h3>
      <p class="card-sum">${esc(s.summary)}</p>
    </article>`
  ).join('');

  const timelineHtml = UTC_TIMELINE.map(
    (row) => `
    <div class="utc-row">
      <span class="utc-time">${esc(row.time)}</span>
      <span class="utc-dot"></span>
      <span class="utc-text">${esc(row.text)}</span>
    </div>`
  ).join('');

  const mapKeyHtml = MAP_PINS.map(
    (p) =>
      `<span class="mk-item"><span class="mk-dot" style="background:${REGION_COLORS[p.region]};">${p.id}</span>${esc(p.label)}</span>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>25 November 2026 — World News Broadsheet</title>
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

  /* Band 1: Masthead */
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

  /* Band 2: Top Key Numbers */
  .knums {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    border-bottom: 1.5px solid #151922;
    padding: 4px 0 4px 0;
    background: #F4EFE2;
  }
  .knum-cell {
    padding: 0 6px;
    text-align: center;
    border-right: 1px solid #C8BFA8;
  }
  .knum-cell:last-child { border-right: none; }
  .knum-fig {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 19.5px;
    font-weight: 800;
    line-height: 1.05;
    font-variant-numeric: tabular-nums lining-nums;
  }
  .knum-label {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.01em;
    color: #151922;
    margin-top: 1px;
    line-height: 1.1;
  }
  .knum-sub {
    font-size: 9.5px;
    color: #464E59;
    line-height: 1.1;
  }

  /* Band 3: Lead Trio */
  .leads-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 11px;
    padding: 4px 0 4px 0;
    border-bottom: 1.5px solid #151922;
  }
  .lead-col {
    border-right: 1px solid #CFC6B2;
    padding-right: 11px;
  }
  .lead-col:last-child {
    border-right: none;
    padding-right: 0;
  }

  /* Band 4: Feature Row */
  .feat-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 11px;
    padding: 4px 0 4px 0;
    border-bottom: 1.5px solid #151922;
  }
  .feat-col {
    border-right: 1px solid #CFC6B2;
    padding-right: 11px;
  }
  .feat-col:last-child {
    border-right: none;
    padding-right: 0;
  }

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
    width: 14px;
    height: 14px;
    border-radius: 50%;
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
    margin-bottom: 3px;
    line-height: 0;
  }
  .card-art svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .lead-hed {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 15.2px;
    font-weight: 800;
    line-height: 1.12;
    color: #11151C;
    margin-bottom: 2px;
    font-variant-numeric: lining-nums;
  }
  .feat-hed {
    font-family: Arial, 'Segoe UI', sans-serif;
    font-size: 12.8px;
    font-weight: 800;
    line-height: 1.13;
    color: #11151C;
    margin-bottom: 2px;
    font-variant-numeric: lining-nums;
  }
  .card-sum {
    font-size: 10.1px;
    line-height: 1.22;
    color: #252C36;
  }

  /* Band 5: Map + UTC Timeline + Full-Width Map Key */
  .middle-band {
    display: grid;
    grid-template-columns: 486px 1fr;
    column-gap: 12px;
    row-gap: 3px;
    padding: 4px 0 4px 0;
    border-bottom: 1.5px solid #151922;
  }
  .panel-hdr {
    font-family: Arial, sans-serif;
    font-size: 10.2px;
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
  .map-wrap {
    line-height: 0;
    border: 1px solid #A9B8C2;
  }
  .utc-col {
    display: flex;
    flex-direction: column;
  }
  .utc-list {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1px 0;
  }
  .utc-list::before {
    content: '';
    position: absolute;
    left: 41.5px;
    top: 7px;
    bottom: 7px;
    width: 1.5px;
    background: #C8BFA8;
  }
  .utc-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9.7px;
    line-height: 1.15;
    white-space: nowrap;
    position: relative;
  }
  .utc-time {
    font-family: Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 800;
    color: #B42318;
    width: 34px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .utc-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #151922;
    border: 1px solid #FBF7EE;
    flex-shrink: 0;
    z-index: 1;
  }
  .utc-text {
    color: #1B212C;
    font-weight: 500;
  }
  .map-legend {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    color: #262D38;
    background: #F4EFE2;
    border-top: 0.5px solid #CFC6B2;
    padding: 2px 5px;
    line-height: 1.15;
    white-space: nowrap;
  }
  .mk-item {
    display: inline-flex;
    align-items: center;
    gap: 2.5px;
    font-weight: 600;
  }
  .mk-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 14px;
    height: 13.5px;
    padding: 0 2.5px;
    border-radius: 7px;
    color: #FFFFFF;
    font-family: Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 800;
  }

  /* Band 6: 10-Region Briefs */
  .briefs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    padding: 3px 0 3px 0;
  }
  .brief-col {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .brief-col:first-child {
    border-right: 1px solid #CFC6B2;
    padding-right: 12px;
  }
  .brief-group {
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .brief-region {
    font-family: Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 800;
    letter-spacing: 0.04em;
    padding-left: 5px;
    line-height: 1.15;
    margin-bottom: 0.5px;
  }
  .brief-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 6px;
    font-size: 9.7px;
    line-height: 1.24;
    border-bottom: 0.5px dotted #D6CEBC;
    padding-bottom: 1px;
  }
  .brief-text {
    color: #171D26;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-agency {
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
    padding: 0 3px;
    line-height: 1.05;
    color: #FFFFFF;
  }
  .tag-claim { background: #B42318; }
  .tag-reported { background: #8A5300; }

  /* Band 7: Crimson-Framed Date Check Exclusions Bar */
  .date-check {
    border: 1.5px solid #B42318;
    background: #FAF0EE;
    padding: 3px 8px;
    font-size: 9.5px;
    line-height: 1.22;
    color: #2A1615;
  }
  .dc-label {
    font-family: Arial, sans-serif;
    font-weight: 800;
    color: #B42318;
    letter-spacing: 0.03em;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="kicker">World News Front Page &middot; Strict Single-Day Record (00:00&ndash;23:59 UTC) &middot; 36 Verified Stories &middot; 10 Regions &middot; 14 Fields</div>
      <h1 class="date-title">Wednesday 25 November 2026</h1>
      <div class="deck">US proposes tariffs on 14 economies &middot; KOSPI drops 6.16% &middot; Pakistan&rsquo;s 1st astronaut docks at Tiangong &middot; Cairo tanker blast kills 31+</div>
    </header>

    <section class="knums" aria-label="Key Numbers">
      ${keyNumsHtml}
    </section>

    <section class="leads-grid" aria-label="Top Lead Stories">
      ${leadsHtml}
    </section>

    <section class="feat-grid" aria-label="Feature Stories">
      ${featuresHtml}
    </section>

    <section class="middle-band">
      <div>
        <div class="panel-hdr">
          <span>WHERE IT HAPPENED</span>
          <span class="panel-sub">14 key datelines across 10 regions (Natural-Earth)</span>
        </div>
        <div class="map-wrap">${buildWorldMapSvg()}</div>
      </div>
      <div class="utc-col">
        <div class="panel-hdr">
          <span>THE DAY IN UTC (00:00&ndash;23:59)</span>
          <span class="panel-sub">Timezone-verified global milestones</span>
        </div>
        <div class="utc-list">
          ${timelineHtml}
        </div>
      </div>
      <div class="map-legend">${mapKeyHtml}</div>
    </section>

    <section class="briefs-grid" aria-label="Regional Briefs">
      <div class="brief-col">${renderBriefColumn(LEFT_BRIEFS)}</div>
      <div class="brief-col">${renderBriefColumn(RIGHT_BRIEFS)}</div>
    </section>

    <footer class="date-check">
      <span class="dc-label">DATE CHECK (EXCLUDED AS NON-25 NOV UTC):</span>
      <b>Nov 18 (H-7):</b> Voyager 1 reaches 1 light-day.
      <b>Nov 23 (H-2):</b> Rosstat 490k leak; UK Myanmar sanctions; FBI/USDA hacks.
      <b>Nov 24 (H-1):</b> CAS restores Senegal AFCON; Russia Duma budget; SpaceX USSF-266; UNSC AI debate; Argentina INDEC EMAE; UCL Tue ties.
      <b>Nov 26 (H+1):</b> BBC Trump-suit appeal; India SC food-label order.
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
      const briefOverflows = [];
      for (const el of document.querySelectorAll('.brief-text, .utc-row, .map-legend, .date-title')) {
        if (el.scrollWidth > el.clientWidth + 1) {
          briefOverflows.push({ cls: el.className, sw: el.scrollWidth, cw: el.clientWidth, text: el.textContent.trim() });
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
          if (d < 11.8) pinOverlaps.push({ a: pins[i].id, b: pins[j].id, dist: Number(d.toFixed(1)) });
        }
      }
      const lastChild = page.lastElementChild.getBoundingClientRect();
      document.getElementById('audit-report').textContent = JSON.stringify({
        scrollHeight: page.scrollHeight,
        lastBottom: Number(lastChild.bottom.toFixed(1)),
        minFont: Number(minFont.toFixed(2)),
        minFontEl,
        briefOverflows,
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

  // 1. Run headless Chrome DOM audit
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

  // 2. Capture exact 1024x1024 screenshot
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

  // 3. Optimize to crisp RGB 1024x1024 PNG (<= 1 MiB) and render 300x300 Lanczos preview
  const pyCode = [
    'from PIL import Image',
    'import os, sys',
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
