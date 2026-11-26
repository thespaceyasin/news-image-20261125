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
      { text: 'US proposes up to 25% tariff on India, reducible to 17% via trade pact', agency: 'The Hindu' },
      { text: 'World Bank approves financing to deepen India\'s corporate bond markets', agency: 'World Bank' },
    ],
  },
  {
    region: 'SE ASIA',
    items: [
      { text: 'Indonesia: flash flood in Bogor illegal gold mine kills 9, traps 17+', agency: 'WashPost' },
      { text: 'Nvidia tells Dell & Supermicro to halt AI server shipments to 4 states', tag: 'REPORTED', agency: 'CNA' },
      { text: 'Philippines deports 139 Indonesians rescued from Pasay online scam hub', agency: 'CNA' },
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

// Refined Natural-Earth coastlines in [lon, lat] pairs for crisp cartography
const WORLD_POLYGONS = [
  // North America + Central America
  [[-166,65],[-156,71],[-134,69],[-115,69],[-95,68],[-92,62],[-82,63],[-78,53],[-65,59],[-55,52],[-60,45],[-70,42],[-75,35],[-80,25],[-83,30],[-90,29],[-97,26],[-96,19],[-87,21],[-84,10],[-78,8],[-86,12],[-93,15],[-105,20],[-114,31],[-117,33],[-124,41],[-125,49],[-136,58],[-152,60],[-162,56]],
  // Greenland
  [[-50,60],[-42,60],[-24,70],[-18,80],[-46,82],[-64,76],[-54,68]],
  // Cuba & Hispaniola
  [[-85,22],[-75,20],[-77,22],[-84,23]],
  // South America
  [[-78,9],[-70,12],[-60,8],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-52,-33],[-62,-40],[-68,-54],[-74,-52],[-73,-38],[-71,-18],[-81,-5],[-79,2]],
  // Mainland Europe (clean Iberian, Italian, Balkan, Baltic, and Eastern bounds)
  [[-9,37],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[14,54],[20,55],[24,57],[28,60],[39,65],[43,66],[43,48],[38,45],[29,41],[24,37],[20,39],[16,40],[13,44],[8,44],[3,42],[-5,36]],
  // Scandinavia (separate clean peninsula)
  [[5,59],[10,64],[18,69],[28,71],[32,68],[28,60],[21,60],[18,56],[12,56],[10,59]],
  // UK & Ireland
  [[-6,50],[-5,55],[-2,58],[2,52],[-2,50]],
  [[-10,52],[-9,55],[-6,54],[-7,52]],
  // Africa
  [[-17,15],[-13,28],[-6,35],[10,37],[12,33],[24,32],[33,31],[36,24],[43,12],[51,12],[42,2],[40,-10],[35,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[2,6],[-8,5],[-16,11]],
  // Madagascar
  [[44,-25],[47,-13],[50,-15],[47,-25]],
  // Eurasia + Arabian Peninsula + India + SE Asia
  [[27,41],[36,36],[35,31],[44,13],[54,17],[60,22],[56,26],[49,30],[56,27],[67,25],[73,20],[77,8],[81,16],[88,22],[94,18],[98,16],[101,3],[104,2],[103,12],[109,13],[107,21],[114,22],[122,31],[120,38],[127,35],[129,39],[135,44],[142,54],[160,60],[176,66],[168,70],[135,72],[105,76],[75,72],[60,69],[43,66],[43,48],[48,40],[40,42],[30,41]],
  // Sri Lanka
  [[80,9],[82,7],[80,6],[79,8]],
  // Japan
  [[130,31],[136,34],[141,38],[145,44],[141,42],[139,35],[131,33]],
  // Taiwan & Philippines
  [[120,22],[122,25],[121,25],[120,22]],
  [[120,18],[124,14],[126,7],[122,7],[121,14]],
  // Sumatra, Java, Borneo, Sulawesi, New Guinea
  [[95,5],[106,-6],[103,-6],[95,2]],
  [[105,-6],[115,-8],[115,-6.5],[106,-5.5]],
  [[109,1],[118,5],[118,-3],[110,-3]],
  [[119,1],[125,1],[122,-5],[119,-4]],
  [[132,-2],[141,-3],[150,-10],[146,-9],[136,-5]],
  // Solomon Islands
  [[156,-7],[162,-10],[161,-11],[156,-8]],
  // Australia + Tasmania
  [[114,-22],[122,-18],[131,-12],[136,-12],[142,-11],[146,-18],[153,-26],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113,-26]],
  [[145,-41],[148,-41],[147,-43],[145,-43]],
  // New Zealand
  [[173,-35],[178,-38],[175,-41],[173,-39]],
  [[171,-41],[174,-42],[168,-46],[167,-45]],
];

const MAP_PINS = [
  { id: 1, lon: -77.0, lat: 38.9, region: 'NORTH AMERICA', label: 'DC' },
  { id: 2, lon: 127.0, lat: 37.6, region: 'EAST ASIA', label: 'Seoul' },
  { id: 3, lon: 100.3, lat: 41.0, region: 'WORLD & SPACE', label: 'Jiuquan' },
  { id: 4, lon: 31.2, lat: 30.1, region: 'AFRICA', label: 'Cairo' },
  { id: 5, lon: 149.1, lat: -35.3, region: 'OCEANIA', label: 'Canberra' },
  { id: 6, lon: 4.4, lat: 50.8, region: 'EUROPE', label: 'Brussels' },
  { id: 7, lon: 30.5, lat: 50.4, region: 'EUROPE', label: 'Kyiv' },
  { id: 8, lon: 56.3, lat: 26.6, region: 'MIDDLE EAST', label: 'Hormuz' },
  { id: 9, lon: 29.2, lat: -1.6, region: 'AFRICA', label: 'E. DRC' },
  { id: 10, lon: 90.4, lat: 23.8, region: 'SOUTH ASIA', label: 'Dhaka' },
  { id: 11, lon: 106.8, lat: -6.6, region: 'SE ASIA', label: 'Bogor' },
  { id: 12, lon: -47.9, lat: -15.8, region: 'LATIN AMERICA', label: 'Brasilia' },
  { id: 13, lon: -99.1, lat: 19.4, region: 'LATIN AMERICA', label: 'Mexico City' },
  { id: 14, lon: 18.4, lat: -33.9, region: 'AFRICA', label: 'Cape Town' },
];

function projectLonLat(lon, lat) {
  const x = ((lon + 168) / 352) * 484;
  const y = ((76 - lat) / 132) * 124;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function buildWorldMapSvg() {
  const landPaths = WORLD_POLYGONS.map((poly) => {
    const pts = poly.map(([lon, lat]) => projectLonLat(lon, lat).join(',')).join(' ');
    return `<polygon points="${pts}" fill="#E6DCC4" stroke="#7E735E" stroke-width="0.7" stroke-linejoin="round"/>`;
  }).join('');

  // Graticule lines
  const latLines = [60, 30, 0, -30].map((lat) => {
    const [, y] = projectLonLat(0, lat);
    return `<line x1="0" y1="${y}" x2="484" y2="${y}" stroke="#BACAD3" stroke-width="0.6" stroke-dasharray="${lat === 0 ? '4 2' : '2 3'}"/>`;
  }).join('');

  const pinEls = MAP_PINS.map((p) => {
    const [x, y] = projectLonLat(p.lon, p.lat);
    const col = REGION_COLORS[p.region];
    return `
      <g class="map-pin" data-id="${p.id}" data-x="${x}" data-y="${y}">
        <circle cx="${x}" cy="${y}" r="6.5" fill="${col}" stroke="#FBF7EE" stroke-width="1.3"/>
        <text x="${x}" y="${(y + 3.2).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF">${p.id}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 484 124" width="484" height="124" xmlns="http://www.w3.org/2000/svg">
      <rect width="484" height="124" fill="#DFEAF0"/>
      ${latLines}
      ${landPaths}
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
    font-size: 50px;
    font-weight: 700;
    line-height: 0.94;
    letter-spacing: 0.03em;
    color: #11151C;
    font-variant-numeric: lining-nums;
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
    width: 13px;
    height: 13px;
    border-radius: 50%;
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
      <h1 class="date-title">25 NOVEMBER 2026</h1>
      <div class="deck">Wednesday &mdash; US proposes tariffs on 14 economies; KOSPI drops 6.16%; Pakistan&rsquo;s 1st astronaut docks at Tiangong; Cairo tanker blast kills 31+</div>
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
      <b>Nov 26 (H+1):</b> BBC Trump-suit appeal.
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
      for (const el of document.querySelectorAll('.brief-text, .utc-row, .map-legend')) {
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
          if (d < 13.5) pinOverlaps.push({ a: pins[i].id, b: pins[j].id, dist: Number(d.toFixed(1)) });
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
