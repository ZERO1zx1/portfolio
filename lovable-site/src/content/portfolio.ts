import volttray from "@/assets/volttray.webp.asset.json";

export const site = {
  name: "Light Dev Studio",
  owner: "Light",
  handle: "ZERO1zx1",
  githubUrl: "https://github.com/ZERO1zx1",
  email: "lightdevs01@gmail.com",
  hero: "I’m Light. I build web apps and desktop tools, experiment with AI agents, and work on cybersecurity and forensics challenges.",
  about:
    "I develop on Arch Linux and work with TypeScript, React, Python, and Rust/Tauri. My projects range from a Mongolian comics platform to local-first desktop tools and experimental AI runtimes. I also translate technical material into Mongolian. I’m open to development and open-source collaboration.",
};

export const inquiryUrl = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry")}`;

export const whoami = [
  { key: "name", value: "Light" },
  { key: "github", value: "@ZERO1zx1" },
  { key: "role", value: "Self-taught developer · high school student" },
  { key: "base", value: "Mongolia" },
  { key: "env", value: "Arch Linux" },
  { key: "stack", value: "TypeScript · React · Python · Rust/Tauri" },
  { key: "status", value: "Open to freelance projects and collaboration" },
];

export type ProjectStatus = "live" | "dev" | "experimental" | "merged" | "public";

export type Project = {
  /** Used by the terminal: `open <id>`. */
  id: string;
  aliases?: string[];
  name: string;
  kind: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  points: string[];
  links: { label: string; href: string }[];
  /** Shown instead of links when there is nothing public to link to. */
  note?: string;
  image?: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    id: "gungoo",
    name: "Gungoo",
    kind: "Web platform",
    status: "live",
    statusLabel: "Live",
    summary:
      "I built a Mongolian digital comics platform for online reading, digital comic purchases, and a personal library.",
    points: ["Online reading", "Digital comic purchases", "Personal library"],
    links: [{ label: "Visit gungoo.org", href: "https://gungoo.org/" }],
  },
  {
    id: "volttray",
    name: "VoltTray",
    kind: "Desktop app",
    status: "public",
    statusLabel: "Open source",
    summary:
      "A local-first Windows and Linux tray app that shows laptop and peripheral battery levels. Read-only device access and an English/Mongolian interface.",
    points: ["Windows · Linux", "Read-only device access", "English / Mongolian"],
    links: [
      { label: "Source", href: "https://github.com/ZERO1zx1/VoltTray_app" },
      { label: "App site", href: "https://zero1zx1.github.io/VoltTray_app/" },
    ],
    image: {
      src: volttray.url,
      width: 400,
      height: 480,
      alt: "VoltTray tray popup listing devices and their battery levels, shown with sample data",
    },
  },
  {
    id: "office",
    aliases: ["agent-office", "ai-agent-office"],
    name: "AI Agent Office",
    kind: "Desktop project",
    status: "dev",
    statusLabel: "In development",
    summary:
      "An in-development desktop project combining a 3D office with AI agent workflows and local inference.",
    points: ["3D office", "AI agent workflows", "Local inference"],
    links: [],
    note: "Not released yet — no public build or source link.",
  },
  {
    id: "agentcore",
    name: "AgentCore",
    kind: "Agent runtime",
    status: "experimental",
    statusLabel: "Experimental",
    summary:
      "An experimental Python/TypeScript agent runtime with modular tools, budget tracking, and checkpoint-based recovery.",
    points: ["Python · TypeScript", "Modular tools", "Budget tracking", "Checkpoint recovery"],
    links: [{ label: "Source", href: "https://github.com/ZERO1zx1/AgentCore" }],
  },
  {
    id: "codecraft",
    aliases: ["codecraft-academy"],
    name: "CodeCraft Academy",
    kind: "Learning platform",
    status: "public",
    statusLabel: "Public repo",
    summary:
      "A Mongolian-first browser coding academy with 120 interactive lessons covering HTML, CSS, JavaScript, Python, and Git.",
    points: ["120 interactive lessons", "HTML · CSS · JavaScript", "Python · Git"],
    links: [{ label: "Source", href: "https://github.com/ZERO1zx1/Code_Craft_Academy" }],
  },
  {
    id: "book",
    aliases: ["ai-agent-book", "ai-agents-in-depth"],
    name: "AI Agents in Depth · Mongolian",
    kind: "Translation",
    status: "merged",
    statusLabel: "Merged upstream",
    summary:
      "I translated the book and localized the diagrams into Mongolian; the contribution was merged upstream.",
    points: ["Book translation", "Localized diagrams"],
    links: [
      { label: "Upstream repo", href: "https://github.com/bojieli/ai-agent-book" },
      { label: "Merged PR", href: "https://github.com/bojieli/ai-agent-book/pull/1157" },
    ],
  },
  {
    id: "devtrack",
    name: "DevTrack",
    kind: "Web dashboard",
    status: "public",
    statusLabel: "Public repo",
    summary:
      "A Flask dashboard for tracking tasks, projects, contributions, streaks, and progress.",
    points: ["Flask", "Tasks · projects", "Contributions · streaks"],
    links: [{ label: "Source", href: "https://github.com/ZERO1zx1/devtrack" }],
  },
];

export const services = {
  intro:
    "I’m open to freelance projects and collaborations. I build websites, online stores, internal tools, and automations for small businesses and teams.",
  items: [
    {
      id: "web",
      title: "Websites & online stores",
      text: "Landing pages, catalogs, online reading platforms, and checkout flows.",
      example: { label: "Example of my work: Gungoo", href: "#gungoo" },
    },
    {
      id: "tools",
      title: "Business tools",
      text: "Dashboards, admin panels, and tools for tracking orders, tasks, or customer requests.",
    },
    {
      id: "ai",
      title: "AI & automation",
      text: "AI assistants, Discord integrations, and automations for repetitive work.",
    },
    {
      id: "desktop",
      title: "Desktop & custom software",
      text: "Linux and Windows utilities, prototypes, and tools for specific workflows.",
    },
  ] as { id: string; title: string; text: string; example?: { label: string; href: string } }[],
};

export const security = {
  areas: ["CTF reverse engineering", "Core-dump forensics", "Packet analysis"],
  /** Finding and evidence stay null until the owner provides a write-up. Never invent them. */
  khiimori: {
    name: "KHIIMORI",
    type: "Go core-dump challenge",
    status: "Solved",
    finding: null as string | null,
    evidence: null as string[] | null,
    links: [] as { label: string; href: string }[],
  },
  policy: "No flags, private captures, or credentials are published here.",
};
