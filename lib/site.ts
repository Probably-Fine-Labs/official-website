// Single source of truth for site content. Edit here; pages read from it.

export const site = {
  name: "Probably Fine Labs",
  shortName: "pflabs",
  tagline: "Small, sharp tools that are probably fine.",
  description:
    "An independent software lab building focused apps for developers and everyday computer people. No bloat, no drama.",
  url: "https://pflabs.in",
  // TODO: confirm this inbox exists (or change it) before going live.
  email: "hello@pflabs.in",
  youtube: "https://www.youtube.com/@ProbablyFineLabs",
  // Open-source home for the lab's public code.
  github: "https://github.com/Probably-Fine-Labs",
  status: "https://status.pflabs.in",
  location: "Kerala, India",
  founder: "Anandhu Remanan",
  buildTagline: "Human first, with help of AI.",
  keywords: [
    "Probably Fine Labs",
    "pflabs",
    "SysInfo Pro",
    "FileDrop",
    "Web Scanner",
    "Jotr",
    "CardEye",
    "credit card due date tracker",
    "Neversent",
    "prank chat screenshot maker",
    "quick notes for Windows",
    "Windows diagnostics",
    "file transfer without account",
    "subdomain finder",
    "free developer tools",
    "indie software lab",
  ],
};

export type Product = {
  slug: string;
  name: string;
  /** Path under /public. */
  logo: string;
  /** Tile behind logos that need one (e.g. transparent dark artwork). */
  logoBg?: string;
  tagline: string;
  summary: string;
  platforms: string[];
  status: string;
  /** Pre-release products are listed but not counted as "shipped". */
  stage?: "alpha" | "beta" | "coming soon";
  /** Main call to action when it isn't "Open <name>" (e.g. joining an alpha). */
  cta?: { label: string; href: string };
  url: string;
  source?: string;
  highlights: string[];
  features: { title: string; body: string }[];
  links: { label: string; href: string }[];
};

export const products: Product[] = [
  {
    slug: "sysinfopro",
    name: "SysInfo Pro",
    logo: "/products/sysinfopro.png",
    tagline: "Find out why. Then fix it.",
    summary:
      "Free Windows diagnostics with developer tools. Ranks what's actually slowing your PC down and tells you what to try.",
    platforms: ["Windows"],
    status: "v3.2",
    url: "https://sysinfopro.imanandhu.in",
    source: "https://github.com/anandhuremanan/sysinfopro",
    highlights: ["Slowdown diagnosis", "Dev & network doctor", "MIT licensed"],
    features: [
      {
        title: "Why so slow",
        body: "Ranks what is holding the PC back right now — a busy program, a Defender scan — and suggests what to try.",
      },
      {
        title: "Network doctor",
        body: "Checks adapter, router, DNS and internet in order, then names the link that failed.",
      },
      {
        title: "Dev doctor",
        body: "Shows which python, node or java runs when you type it, and why another copy wins.",
      },
      {
        title: "Dev caches",
        body: "Sizes package caches and old build folders, and frees the ones unused for months.",
      },
      {
        title: "Duplicates",
        body: "Finds files with identical contents and sends the extra copies to the Recycle Bin.",
      },
      {
        title: "Floating widget",
        body: "A tiny always-on-top window with CPU, memory, battery and free space.",
      },
    ],
    links: [
      {
        label: "Microsoft Store",
        href: "https://apps.microsoft.com/detail/9pd2g09hcxk3?cid=DevShareMCLPCS",
      },
      {
        label: "GitHub releases",
        href: "https://github.com/anandhuremanan/sysinfopro/releases/latest",
      },
    ],
  },
  {
    slug: "filedrop",
    name: "FileDrop",
    logo: "/products/filedrop-icon.png",
    tagline: "Transfer files instantly.",
    summary:
      "Move files between devices with a six-digit code. No account, nothing to install on the web, files deleted after transfer.",
    platforms: ["Web", "Windows", "Android"],
    status: "stable",
    url: "https://filedrop.pflabs.in",
    highlights: ["No sign-up", "Cross-platform", "Auto-delete"],
    features: [
      {
        title: "No account",
        body: "Open it and send. There is nothing to sign up for.",
      },
      {
        title: "Six-digit code",
        body: "Pair any two devices with a short code instead of cables or logins.",
      },
      {
        title: "Auto-delete",
        body: "Files are removed once the transfer completes.",
      },
      {
        title: "Native apps",
        body: "Dedicated apps for Windows and Android, plus the web.",
      },
    ],
    links: [
      {
        label: "Microsoft Store",
        href: "https://apps.microsoft.com/detail/9p1wqhjj8hkc?cid=DevShareMCLPCS",
      },
      {
        label: "Playstore Link",
        href: "https://play.google.com/store/apps/details?id=com.probablyfinelabs.filedrop",
      },
    ],
  },
  {
    slug: "webscanner",
    name: "Web Scanner",
    logo: "/products/webscanner.svg",
    tagline: "See what's publicly discoverable.",
    summary:
      "Map every publicly discoverable subdomain and URL of a website — from passive recon to a full crawl.",
    platforms: ["Web", "CLI", "Open source"],
    status: "open source",
    url: "https://webscanner.imanandhu.in",
    source: "https://github.com/anandhuremanan/Web-Scanner",
    highlights: [
      "Passive / standard / full",
      "Source labeling",
      "MIT licensed",
    ],
    features: [
      {
        title: "Passive scan",
        body: "Builds a map from certificate logs, web archives and DNS without touching the target.",
      },
      {
        title: "Standard scan",
        body: "Checks which subdomains are live and reads robots.txt and sitemaps.",
      },
      {
        title: "Full crawl",
        body: "Follows links on live hosts to find routes sitemaps don't list.",
      },
      {
        title: "Source labeling",
        body: "Every result shows how it was discovered.",
      },
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/anandhuremanan/Web-Scanner",
      },
    ],
  },
  {
    slug: "jotr",
    name: "Jotr",
    logo: "/products/jotr.png",
    tagline: "Catch it before it's gone.",
    summary:
      "The tiny Windows notepad that pops up with one shortcut, takes your thought, and gets out of the way.",
    platforms: ["Windows 10 & 11"],
    status: "live",
    url: "https://jotr.pflabs.in",
    cta: {
      label: "Download from Microsoft Store",
      href: "https://apps.microsoft.com/detail/9p2x8g0fxx8v?hl=en-GB&gl=IN",
    },
    highlights: ["Alt + X to capture", "Tags & search", "Offline, no account"],
    features: [
      {
        title: "One keystroke away",
        body: "Press Alt + X anywhere and a small note window opens with the cursor ready. Ctrl + Enter saves it and it's gone.",
      },
      {
        title: "Tags in every colour",
        body: "Work, Personal, Ideas and more. Rename, recolour or add your own; deleting a tag never deletes its notes.",
      },
      {
        title: "A dashboard for later",
        body: "Search everything, filter by tag, sort by newest or last edited, and pin the notes that matter.",
      },
      {
        title: "Never loses a draft",
        body: "Closing a window with text in it asks whether to save, discard or keep the draft.",
      },
      {
        title: "Rich text, images & export",
        body: "Headings, lists and pasted screenshots. Export any note as PDF, Word or Markdown.",
      },
      {
        title: "Yours, offline",
        body: "No account, no sign-in, no cloud. Notes live on your own drive, with backups built in.",
      },
    ],
    links: [{ label: "Product site", href: "https://jotr.pflabs.in" }],
  },
  {
    slug: "cardeye",
    name: "CardEye",
    logo: "/products/cardeye.svg",
    tagline: "Every card. Every due date.",
    summary:
      "One calm place for your credit cards, EMIs and subscriptions. Reads your banks' alert emails, keeps balances and due dates current, and reminds you before you pay.",
    platforms: ["Android"],
    status: "early alpha",
    stage: "alpha",
    url: "https://cardeye.pflabs.in",
    cta: { label: "Join the alpha", href: "https://cardeye.pflabs.in/#alpha" },
    highlights: [
      "Due dates & paid bills",
      "Spend insights",
      "Encrypted, no account",
    ],
    features: [
      {
        title: "Updates itself from Gmail",
        body: "Connect Gmail once, read-only. CardEye reads only your banks' card-alert emails and keeps balances current, on your phone.",
      },
      {
        title: "Never miss a due date",
        body: "Reminders before every card bill, EMI and subscription renewal. Amounts stay off the lock screen unless you choose.",
      },
      {
        title: "Know which bills are paid",
        body: "Each cycle's bill is marked paid from payment emails or with one tap. Part payments count, and reminders stop once paid.",
      },
      {
        title: "See where it goes",
        body: "Spending by category and by card for any month or billing cycle, and what's left from salary after bills, EMIs and subscriptions.",
      },
      {
        title: "Private by design",
        body: "No account, no servers, no tracking. Encrypted on your phone with AES-256, behind an MPIN or fingerprint. Never asks for bank logins.",
      },
      {
        title: "Backed up, still private",
        body: "Encrypted backups to Android backup or your own Google Drive, locked with a password only you know.",
      },
    ],
    links: [{ label: "Product site", href: "https://cardeye.pflabs.in" }],
  },
  {
    slug: "neversent",
    name: "Neversent",
    logo: "/products/neversent.svg",
    tagline: "Chats that never happened.",
    summary:
      "Make WhatsApp-style chat screenshots for pranks between friends. Write both sides, change the details and download a PNG.",
    platforms: ["Web"],
    status: "just for fun",
    url: "https://neversent.pflabs.in",
    source: "https://github.com/Probably-Fine-Labs/neversent",
    cta: {
      label: "Make a chat",
      href: "https://neversent.pflabs.in",
    },
    highlights: ["iPhone, Android, iPad, Web", "Full-size PNGs", "No sign-up"],
    features: [
      {
        title: "Four kinds of screen",
        body: "iPhone, Android, iPad and WhatsApp Web, in light or dark mode.",
      },
      {
        title: "Every kind of message",
        body: "Text, photos, stickers, voice messages, calls and deleted messages, with replies, reactions and ticks.",
      },
      {
        title: "Change the details",
        body: "One-to-one or group chats, automatic message times, status bar, wallpaper and bubble colours.",
      },
      {
        title: "Full-size PNGs",
        body: "Download or copy one screen, or save the whole chat as one tall image.",
      },
      {
        title: "Stays in your browser",
        body: "Drafts, photos and screenshots are never uploaded. No accounts, analytics or ads.",
      },
      {
        title: "Keep it between friends",
        body: 'Let them in on the joke soon after. Never use it to impersonate, harass or scam anyone, or as proof. Posting publicly? Turn on the "fake chat" stamp. Not affiliated with WhatsApp or Meta.',
      },
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/Probably-Fine-Labs/neversent",
      },
    ],
  },
];

export type Person = {
  name: string;
  /** Optional portrait features; anything left out is picked from the name. */
  look?: import("@/components/Avatar").AvatarLook;
  role: string;
  bio: string;
  location?: string;
  links: {
    label: "Web" | "GitHub" | "LinkedIn" | "X" | "YouTube";
    href: string;
  }[];
};

export const people: Person[] = [
  {
    name: "Anandhu Remanan",
    role: "Founder · Software Engineer",
    bio: "Builds the tools he wishes existed. Usually deep inside someone's codebase.",
    location: "Kerala, India",
    links: [
      { label: "Web", href: "https://imanandhu.in" },
      { label: "GitHub", href: "https://github.com/anandhuremanan" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/anandhuremanan/",
      },
      { label: "X", href: "https://twitter.com/anandhu_or" },
    ],
  },
  {
    name: "Akshai Jayaraj",
    look: { hair: "ShortMessy" },
    role: "Founding Engineer · Electronics & Software",
    bio: "Works where circuits meet code: designs the hardware and writes the software that runs on it. Built Jotr.",
    location: "Kerala, India",
    links: [{ label: "GitHub", href: "https://github.com/dev-akshai-jayaraj" }],
  },
  {
    name: "Amalraj A",
    look: {
      body: "Shirt",
      face: "SmileTeeth",
      hair: "ShortVolumed",
      facialHair: "FullMedium",
      accessory: "None",
    },
    role: "Product Feedback, Testing & Outreach",
    bio: "Brings new product ideas, tests our apps, and helps refine them with feedback. Shares what we build with people who could use it.",
    links: [{ label: "GitHub", href: "https://github.com/Amalrajambali" }],
  },
];

export const principles = [
  {
    title: "Respect your time",
    body: "Fast to open, quick to be useful, no dark patterns.",
  },
  { title: "Do one thing well", body: "Focused tools over feature soup." },
  {
    title: "Privacy by default",
    body: "We collect only what a feature needs, nothing more.",
  },
];
