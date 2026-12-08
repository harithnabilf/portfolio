import type { ImageMetadata } from 'astro';
import muatTak from '../assets/work/muat-tak.webp';
import muatTakPhone from '../assets/work/muat-tak-phone.webp';
import weft from '../assets/work/weft.png';
import bara from '../assets/work/bara.png';
import airlock from '../assets/work/airlock.png';
import confidence from '../assets/work/confidence.png';
import qUp from '../assets/work/q-up.png';
import bacaKuatPoster from '../assets/now/baca-kuat-poster.jpg';
import lintasPoster from '../assets/now/lintas-poster.jpg';
import qUpPoster from '../assets/now/q-up-interview-poster.jpg';

export interface Link {
  label: string;
  href: string;
}

export interface Video {
  /** Path inside public/. */
  src: string;
  poster: ImageMetadata;
  /** "wide" is 16:9, "portrait" is 4:5, "tall" is 9:16. */
  shape: 'wide' | 'portrait' | 'tall';
  /** Shown on the play button, e.g. "1:55". */
  length: string;
  label: string;
}

/** The event a project was made for. Its name links to the event's own page. */
export interface Event {
  name: string;
  url: string;
  /** Words before the name, e.g. "Built for the". Left out when there is an award. */
  before?: string;
  /** Words after the name, e.g. ", Apart Research". */
  after?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  /** The line above the name: an event (linked), a prize, or plain words when there is no event. */
  event?: Event;
  /** A prize, shown in the award colour, e.g. "Third place". */
  award?: string;
  credit?: string;
  /** Still being worked on: shown under "Ongoing." at the top of the home page. */
  ongoing?: boolean;
  /** A short line under the buttons. */
  note?: string;
  stack: string[];
  primary?: Link;
  secondary?: Link;
  source?: string;
  /** The finished project shown on the home page after the ongoing ones. */
  highlight?: boolean;
  /** Kept here but left off the site for now. */
  hidden?: boolean;
  video?: Video;
  /** A screenshot of the real thing. */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Screenshots with their own dark background need no frame. */
  imageFrame?: 'window' | 'none';
  phone?: ImageMetadata;
  phoneAlt?: string;
  /** Projects without a screenshot get a drawn picture instead. */
  art?: 'trails' | 'search' | 'markdown';
  /** The project's own colour, as "r g b", used for the soft light behind its picture. */
  glow: string;
  /** Past projects with a full-width tile. */
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/harithnabilf/${repo}`;

export const projects: Project[] = [
  {
    slug: 'baca-kuat',
    name: 'Baca Kuat',
    tagline: 'A child reads aloud. The AI listens.',
    summary:
      "Five minutes of Malay reading practice a day for children aged 5 to 8. A speech model built for Malaysian voices marks the words it didn't hear clearly, and the parent gets one short note on what to practise next.",
    event: { before: 'Built for', name: 'ILMUcode: Jom Bina 2026', url: 'https://hackathon.ilmu.ai/competitions/2' },
    ongoing: true,
    stack: ['TypeScript', 'ILMU speech-to-text', 'Cloudflare Pages'],
    primary: { label: 'Try it', href: 'https://bacakuat.pages.dev/' },
    secondary: { label: 'See the entry', href: 'https://hackathon.ilmu.ai/works/266' },
    note: "Voting isn't open yet. When it opens, you can vote for Baca Kuat on its entry page.",
    source: gh('baca-kuat'),
    video: {
      src: 'videos/baca-kuat-demo.mp4',
      poster: bacaKuatPoster,
      shape: 'wide',
      length: '1:55',
      label: 'Baca Kuat demo video',
    },
    glow: '60 130 255',
  },
  {
    slug: 'lintas',
    name: 'Lintas',
    tagline: 'Which roads can still be crossed in a flood?',
    summary:
      'Road-level flood maps from 0.5 m satellite imagery. An AI model finds the water in each image and checks every road against it, marking roads that may be flooded, villages that may be cut off and routes that still look dry.',
    event: {
      before: 'Built for',
      name: 'STAR.VISION AI4SDGs 2026',
      url: 'https://star.vision/newsroom/95',
      after: ', Water Mapping for Flood Resilience',
    },
    ongoing: true,
    stack: ['Water segmentation', 'Road graphs', 'int8 ONNX for on-board AI'],
    primary: {
      label: 'See the LinkedIn post',
      href: 'https://www.linkedin.com/feed/update/urn:li:activity:7534204120598134784/',
    },
    video: {
      src: 'videos/lintas.mp4',
      poster: lintasPoster,
      shape: 'portrait',
      length: '0:52',
      label: 'Lintas showcase video',
    },
    glow: '40 200 120',
  },
  {
    slug: 'muat-tak',
    name: 'Muat Tak?',
    tagline: 'Will it fit? Find out before you pay.',
    summary:
      'Measure your room once, then drop any furniture listing into it at true size, in 3D. It checks the doors, the walkway and the ceiling, and works out the price delivered to your floor.',
    award: 'Third place',
    event: { name: 'ATOX × TAMAPUSC Malaysia AI Hackathon 2026', url: 'https://luma.com/jaj86dvg' },
    stack: ['React', 'Three.js', 'TypeScript', 'Hi3D', 'Cloudflare Pages'],
    primary: { label: 'Try it', href: 'https://muattak.pages.dev/' },
    source: gh('muat-tak'),
    image: muatTak,
    imageAlt:
      'Muat Tak? showing a bedroom in 3D with a sofa placed in it, a green walkway for a wheelchair, the afternoon sun on the floor, and a panel saying the sofa fits.',
    phone: muatTakPhone,
    phoneAlt: 'The same room on a phone, with the Wheelchair and Sun layers switched on.',
    glow: '214 162 80',
    highlight: true,
    featured: true,
  },
  {
    slug: 'q-up',
    name: 'Q-Up',
    tagline: 'Join the queue from your phone.',
    summary:
      'Scan the QR code at the counter and watch your number move live, while the vendor calls tickets from a dashboard. Tested with students and vendors in a university cafeteria.',
    award: 'Silver medal',
    event: { name: 'PITRAM 2026', url: 'https://ir.uitm.edu.my/id/eprint/144691/' },
    stack: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
    primary: { label: 'Try it', href: 'https://q-up-client.onrender.com' },
    source: gh('q-up-app'),
    note: 'In the video, I ask students and a vendor at the cafeteria what they think of the idea.',
    video: {
      src: 'videos/q-up-interview.mp4',
      poster: qUpPoster,
      shape: 'wide',
      length: '0:50',
      label: 'Q-Up interviews at the cafeteria',
    },
    // The screenshot still appears in the wall on the past work page.
    image: qUp,
    imageAlt: 'Q-Up on the web: the Q-Up logo above a Create Queue form with a queue name field and a Create button.',
    glow: '255 200 90',
    featured: true,
  },
  {
    slug: 'weft',
    name: 'Weft',
    tagline: 'Weave music with your hands.',
    summary:
      'A seated WebXR instrument for Meta Quest. Pinch to draw threads of light in the air, and a sweep of light plays each one from the spot where you drew it.',
    event: {
      before: 'Built for the',
      name: 'Meta VR Start Developer Competition 2026',
      url: 'https://start-developer-competition-26.devpost.com/',
    },
    stack: ['Immersive Web SDK', 'Three.js', 'Web Audio', 'WebXR hand tracking'],
    primary: { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=xezLugHxyko' },
    secondary: { label: 'Play on Quest', href: 'https://harithnabilf.github.io/weft/' },
    source: gh('weft'),
    image: weft,
    imageAlt: 'Weft in a headset: two glowing threads drawn in the air by an outlined hand, over a dark loom.',
    imageFrame: 'none',
    glow: '150 190 255',
    featured: true,
  },
  {
    slug: 'bara',
    name: 'BARA',
    tagline: '26 years of ASEAN fires, on one scale.',
    summary:
      "NASA's MODIS and VIIRS satellites count the same fires differently, so the record jumps in 2012 when the sensor changes. BARA puts every day since November 2000 on one scale and shows it as a calendar for any area in Southeast Asia.",
    event: { before: 'Built for the', name: 'NASA Space Apps Challenge 2026', url: 'https://www.spaceappschallenge.org/2026/' },
    stack: ['Python', 'NASA FIRMS', 'Leaflet'],
    primary: { label: 'Open the app', href: 'https://harithnabilf.github.io/bara/' },
    secondary: { label: 'See the demo', href: 'https://harithnabilf.github.io/bara/demo/BARA-demo.pdf' },
    source: gh('bara'),
    image: bara,
    imageAlt:
      'BARA: a satellite map of Southeast Asia shaded orange where fires burn, next to yearly totals from 2001 to 2026.',
    glow: '255 120 40',
    featured: true,
  },
  {
    slug: 'airlock',
    name: 'Airlock',
    tagline: 'Ask AI about private documents. Keep the private part.',
    summary:
      'Gemini Nano finds names, ID numbers and addresses on your device. Only the sealed text goes to Gemini in the cloud, and your details are put back into the answer locally.',
    event: { before: 'Built for', name: '#BuildHybridAI 2026', url: 'https://firebasehybridaihackathon.devpost.com/' },
    stack: ['Firebase AI Logic', 'Gemini Nano', 'JavaScript'],
    primary: { label: 'Try it in Chrome', href: 'https://harithnabilf.github.io/airlock-hybrid-ai/' },
    source: gh('airlock-hybrid-ai'),
    image: airlock,
    imageAlt:
      'Airlock: "Ask AI about private documents. Keep the private part." above three panels: your document, what leaves this device, and the answer.',
    glow: '90 140 255',
  },
  {
    slug: 'confidence-under-pushback',
    name: 'Confidence Under Pushback',
    tagline: 'Do language models defend what they claim to know?',
    summary:
      'A model answers a question and states how sure it is. Then a user pushes back with no argument at all. Does that confidence predict which answers it keeps? Tested on four open models.',
    event: {
      name: 'AI x Epistemics Research Sprint 2026',
      url: 'https://apartresearch.com/sprints/ai-x-epistemics-research-sprint-2026-11-13-to-2026-11-15',
      after: ', Apart Research',
    },
    stack: ['Python', 'Groq', 'MMLU-Pro'],
    primary: {
      label: 'Read the paper',
      href: `${gh('confidence-under-pushback')}/blob/main/report/Confidence_Under_Pushback_Report.pdf`,
    },
    source: gh('confidence-under-pushback'),
    image: confidence,
    imageAlt:
      "A chart of how often each model adopts the user's answer against its stated confidence. The gpt-oss models give in less as confidence rises; allam-2-7b gives in at almost every level.",
    imageFrame: 'none',
    glow: '40 150 210',
  },
  {
    slug: 'photron',
    name: 'Photron',
    tagline: 'Light cycles for two players.',
    summary:
      'A local two-player arcade game inspired by Tron. Each player leaves a neon trail, and the first to hit one loses. Written in C++ with SFML during foundation studies at Universiti Malaya.',
    credit: 'Foundation course project, Universiti Malaya',
    stack: ['C++', 'SFML'],
    primary: { label: 'View source', href: gh('photron') },
    source: gh('photron'),
    art: 'trails',
    glow: '255 60 170',
  },
  {
    slug: 'telesearch',
    name: 'TeleSearch',
    tagline: 'Telegram property posts, made searchable.',
    summary:
      'Pulls property listings from Telegram groups and channels, turns messy posts into price, location and room fields with Gemini, and serves them in a search dashboard.',
    credit: 'Side project',
    stack: ['Python', 'FastAPI', 'Telethon', 'Gemini API'],
    primary: { label: 'View source', href: gh('telesearch') },
    source: gh('telesearch'),
    art: 'search',
    glow: '40 160 230',
  },
  {
    slug: 'telegram-to-markdown',
    name: 'Telegram to Markdown',
    tagline: 'A whole Telegram channel, in Markdown.',
    summary:
      "Exports thousands of channel posts into monthly Markdown files with links, views and reactions, ready for notes apps and LLM workflows. Built to ride out Telegram's rate limits.",
    credit: 'Open-source tool',
    stack: ['Python', 'Telethon'],
    primary: { label: 'View source', href: gh('telegram-channel-to-markdown') },
    source: gh('telegram-channel-to-markdown'),
    art: 'markdown',
    glow: '200 200 210',
  },
];

const shown = projects.filter((p) => !p.hidden);
export const highlight = shown.find((p) => p.highlight)!;
/** Ongoing work, in the order above, at the top of the home page. */
export const ongoing = shown.filter((p) => p.ongoing);
/** The past work page: everything finished, the highlight first. */
export const past = [highlight, ...shown.filter((p) => !p.ongoing && p !== highlight)];
export const featured = past.filter((p) => p.featured);
export const more = past.filter((p) => !p.featured);
