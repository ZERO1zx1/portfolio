export const profile = {
  fullName: "Ууганбаяр",
  shortName: "Ууганбаяр",
  title: "Developer",
  experience: "2 years of self-directed learning",
  githubHandle: "ZERO1zx1",
  github: "https://github.com/ZERO1zx1",
  repos: "https://github.com/ZERO1zx1?tab=repositories",
  email: "lightdevs01@gmail.com",
  phone: "99417305",
  location: "Remote",
  hosting: ["Firebase", "Railway"],
};

export const bio = {
  concise:
    "Сайн уу, намайг Ууганбаяр гэдэг. Би хоёр жилийн турш программчлалыг бие даан сурч, өөрийн төслүүд дээр ажиллаж байгаа developer. Программ хангамж, веб систем, шинэ технологи, AI model хөгжүүлэлт болон AI agent ашигласан хөгжүүлэлтийн арга барилыг сонирхдог.",
  narrative: [
    "Би хоёр жилийн турш программчлалыг бие даан сурч, өөрийн төслүүд дээр ажиллаж байна.",
    "Веб систем, программ хангамж, шинэ технологи, AI model хөгжүүлэлт болон AI agent ашигласан хөгжүүлэлтийн арга барилыг судалдаг.",
    "Хийсэн зүйлээ төсөл, source code, техникийн шийдвэрээрээ харуулахыг зорьдог.",
  ],
};

export const navItems = [
  { id: "about", label: "Танилцуулга", index: "01." },
  { id: "skills", label: "Чадвар", index: "02." },
  { id: "projects", label: "Төслүүд", index: "03." },
  { id: "resume", label: "CV", index: "04." },
  { id: "achievements", label: "Achievements", index: "05." },
];

export const values = [
  {
    number: "01",
    title: "Сониуч зангаас эхэлнэ",
    copy: "“Яагаад?” гэдгээс эхэлж, өөрөө туршиж байж ойлгоно.",
    color: "lime",
  },
  {
    number: "02",
    title: "Хийж байж сурна",
    copy: "Онолыг жижиг ч гэсэн ажилладаг төсөл болгон баталгаажуулна.",
    color: "purple",
  },
  {
    number: "03",
    title: "Ахиц дэвшлээ хуваалцана",
    copy: "GitHub дээр ахиц, туршилт, шийдлүүдээ хадгалж сурна.",
    color: "cyan",
  },
];

export const skills = [
  {
    icon: "HTML",
    name: "HTML5",
    levelLabel: "In use",
    copy: "Semantic бүтэц, accessibility, цэгцтэй контент.",
    color: "#e9ff70",
  },
  {
    icon: "CSS",
    name: "CSS3",
    levelLabel: "In use",
    copy: "Responsive layout, animation, visual system.",
    color: "#59e5ff",
  },
  {
    icon: "PY",
    name: "Python",
    levelLabel: "In use",
    copy: "Automation, logic, tools, project structure.",
    color: "#b69cff",
  },
  {
    icon: "RS",
    name: "Rust",
    levelLabel: "Exploring",
    copy: "Tauri desktop app development, systems thinking, and safe tooling.",
    color: "#f3f4f6",
  },
  {
    icon: "SB",
    name: "Supabase",
    levelLabel: "Exploring",
    copy: "Database-backed web workflows, auth concepts, and hosted data.",
    color: "#ffd166",
  },
  {
    icon: "FL",
    name: "Arch Linux",
    levelLabel: "Environment",
    copy: "Өдөр тутмын хөгжүүлэлтийн орчин ба tooling.",
    color: "#61dafb",
  },
  {
    icon: "API",
    name: "AI Model Development",
    levelLabel: "Workflow",
    copy: "AI model хөгжүүлэлт болон agent-д суурилсан хөгжүүлэлтийн workflow.",
    color: "#ff7bbf",
    wide: true,
  },
  {
    icon: "FB",
    name: "Skills",
    levelLabel: "Workflow",
    copy: "Давтагдах хөгжүүлэлтийн ажлыг зааварчилж, цэгцлэх арга.",
    color: "#ffd166",
  },
  {
    icon: "RW",
    name: "Plugins",
    levelLabel: "Workflow",
    copy: "Хөгжүүлэлтийн хэрэгслүүдийг холбож ашиглах workflow.",
    color: "#b69cff",
  },
];

export const projects = [
  {
    id: "agentcore",
    title: "AgentCore",
    type: "Featured project",
    year: "2026",
    link: "https://github.com/ZERO1zx1/AgentCore",
    repo: "ZERO1zx1/AgentCore",
    copy: "Python дээр AI workflow болон developer tooling-ийн санааг туршиж, найдвартай ажиллах урсгалыг судалж буй төсөл.",
    detail:
      "AI workflow болон developer tooling-ийн санааг Python дээр туршиж, төлөвлөх, гүйцэтгэх, шалгах урсгалыг илүү найдвартай болгоход чиглэсэн суралцах төсөл.",
    tech: ["Python", "AI tools", "Automation"],
    focus: "Python · AI workflow",
    status: "Active experiment",
    challenge:
      "Олон алхамтай ажлыг ойлгомжтой, шалгаж болох жижиг урсгал болгох.",
    lesson: "Том таамгаас илүү жижиг, баталгаажсан алхам найдвартай байдаг.",
    next: "Бодит төслүүдтэй холбох integration-уудаа нэмэх.",
    featured: true,
  },
  {
    id: "codecraft",
    title: "CodeCraft",
    type: "Web experience",
    year: "2026",
    link: "https://github.com/ZERO1zx1/Code_Craft_Academy",
    repo: "ZERO1zx1/Code_Craft_Academy",
    copy: "Сургалтын агуулга, кодын дасгал, орчин үеийн веб интерфэйсийг нэгтгэх туршилт.",
    detail:
      "Сургалтын агуулга, кодын дасгал, ойлгомжтой интерфэйсийг нэг орчинд мэдрүүлэх зорилготой frontend туршилт.",
    tech: ["HTML", "CSS", "JavaScript"],
    focus: "HTML · CSS · JavaScript",
    status: "Growing project",
    challenge: "Сургалтын агуулгыг цэгцтэй, ойлгомжтой интерфэйстэй нэгтгэх.",
    lesson: "Сайн бүтэц нь гоё харагдацаас дутахгүй чухал.",
    next: "Дасгал болон хэрэглэгчийн feedback урсгалыг баяжуулах.",
  },
  {
    id: "vortex",
    title: "Vortex",
    type: "Creative experiment",
    year: "In progress",
    link: "https://github.com/ZERO1zx1/Vortex_bot-website",
    repo: "ZERO1zx1/Vortex_bot-website",
    copy: "JavaScript interaction, visual motion, бүтээлч frontend санаануудыг турших лаборатори.",
    detail:
      "JavaScript-ийн event, interaction, motion ойлголтыг бүтээлч веб туршлага болгон хэрэгжүүлэх жижиг лаборатори.",
    tech: ["JavaScript", "UI motion", "Experiment"],
    focus: "Interaction · Visual motion",
    status: "In progress",
    challenge: "Motion-ийг гоёл биш, ойлгомжтой interaction болгон ашиглах.",
    lesson: "Жижиг хөдөлгөөн интерфэйсийн мэдрэмжийг их өөрчилдөг.",
    next: "Keyboard болон touch interaction-ийг турших.",
  },
  {
    id: "volttray",
    title: "VoltTray",
    type: "Desktop application",
    year: "2026",
    link: "https://github.com/ZERO1zx1/VoltTray_app",
    repo: "ZERO1zx1/VoltTray_app",
    copy: "Windows болон Linux-д зориулсан local-first battery monitor desktop app.",
    detail:
      "Tauri дээр бүтээгдсэн, Windows болон Linux-ийн battery мэдээллийг local-first байдлаар харуулах desktop application.",
    tech: ["Tauri", "Rust", "React"],
    focus: "Desktop · System tooling",
    status: "Open source",
    challenge:
      "Олон үйлдлийн систем дээр хөнгөн, найдвартай tray experience бүтээх.",
    lesson: "Системийн түвшний жижиг хэрэгсэл ч сайн UX шаарддаг.",
    next: "Hardware discovery болон telemetry-г өргөжүүлэх.",
  },
  {
    id: "model",
    title: "Model",
    type: "AI experiment",
    year: "2026",
    link: "https://github.com/ZERO1zx1/Model",
    repo: "ZERO1zx1/Model",
    copy: "Qwen3 0.6B model-ийг судалж, AI model development workflow туршсан төсөл.",
    detail:
      "Жижиг хэлний model, inference болон AI development workflow-ийг ойлгох зорилготой туршилтын repository.",
    tech: ["Python", "AI", "Qwen3"],
    focus: "Model · Experiment",
    status: "Learning project",
    challenge:
      "Model development-ийн үндсэн алхмуудыг бодит туршилтаар ойлгох.",
    lesson: "Жижиг model дээрх туршилт том системийн ойлголтыг өгдөг.",
    next: "Evaluation болон reproducible training workflow нэмэх.",
  },
  {
    id: "yutoedu",
    title: "YutoEdu",
    type: "Education platform",
    year: "2026",
    link: "https://github.com/ZERO1zx1/YutoEdu",
    repo: "ZERO1zx1/YutoEdu",
    copy: "Монголын төрийн болон хувийн сургуулиудад зориулсан education system.",
    detail:
      "Сургалтын оролцогчид болон сургуулийн үйл ажиллагааг нэгтгэх education system-ийн хөгжүүлэлтийн төсөл.",
    tech: ["Web", "Education", "System"],
    focus: "Product · Education",
    status: "Project work",
    challenge:
      "Олон төрлийн хэрэглэгчийн хэрэгцээг нэг ойлгомжтой системд нэгтгэх.",
    lesson: "Бодит хэрэглэгчийн асуудал бүтээгдэхүүний чиглэлийг тодорхойлдог.",
    next: "User roles болон workflow-уудыг нарийвчлах.",
  },
  {
    id: "trivia-quiz",
    title: "Trivia Quiz",
    type: "Full-stack platform",
    year: "2026",
    link: "https://github.com/ZERO1zx1/trivia-quiz",
    repo: "ZERO1zx1/trivia-quiz",
    copy: "Quiz, Discord bot, economy, multiplayer room болон admin dashboard-ийг нэгтгэсэн платформ.",
    detail:
      "Тоглоомын quiz experience, Discord bot, multiplayer room, economy болон admin dashboard-ийг нэг системд холбосон томоохон туршилт.",
    tech: ["Web", "Discord", "Backend"],
    focus: "Platform · Multiplayer",
    status: "Growing project",
    challenge:
      "Олон feature-тэй системийн state болон хэрэглэгчийн урсгалыг цэгцлэх.",
    lesson: "Feature нэмэхээс илүү системийн уялдаа чухал.",
    next: "Realtime room болон moderation flow сайжруулах.",
  },
  {
    id: "ai-agent-book",
    title: "AI Agent Book MN",
    type: "Open-source translation",
    year: "2026",
    link: "https://github.com/ZERO1zx1/ai-agent-book",
    repo: "ZERO1zx1/ai-agent-book",
    copy: "AI Agent-ийн мэдлэгийг Монгол хэлээр хүртээмжтэй болгох community translation project.",
    detail:
      "Bojie Li-ийн AI Agent номын албан ёсны Монгол community translation-ийг хөгжүүлж буй open-source төсөл.",
    tech: ["AI Agents", "Open source", "Mongolian"],
    focus: "Knowledge · Community",
    status: "Open source",
    challenge: "Техникийн нарийн ойлголтыг Монгол хэлээр ойлгомжтой хүргэх.",
    lesson: "Мэдлэг хуваалцах нь өөрөө гүнзгий суралцах арга.",
    next: "Орчуулга болон visual learning материалыг нэмэх.",
  },
];

export const achievements = [
  {
    id: "nasa-space-apps-2026",
    title: "NASA Space Apps Challenge 2026",
    type: "Hackathon certificate",
    date: "November 14–15, 2026",
    award: "Galactic Problem Solver",
    copy: "NASA Space Apps Challenge-д оролцож, Дэлхий болон сансарт тулгарч буй асуудлуудыг шийдэх сорилтууд дээр ажилласан.",
    image: "/certificates/nasa-space-apps-2026-clean.png",
    links: [
      {
        label: "YouTube demo",
        href: "https://www.youtube.com/watch?v=3lzuGjrM9_4",
      },
      { label: "Parallax-X", href: "https://github.com/BeBecpp/PARALLAX-X/" },
      { label: "Live demo", href: "https://parallax-x-lyart.vercel.app/" },
      { label: "Model", href: "https://github.com/ZERO1zx1/Model" },
    ],
  },
  {
    id: "hacktoberfest-2026",
    title: "Hacktoberfest Hack Day Ulaanbaatar",
    type: "Hackathon attendance",
    date: "October 24, 2026",
    award: "Erxes Hub · In person",
    copy: "Hacktoberfest Hack Day Ulaanbaatar × Erxes Hub арга хэмжээнд биечлэн оролцсон.",
    image: "/certificates/hacktoberfest-2026-clean.png",
    links: [
      {
        label: "Team GitHub",
        href: "https://github.com/brkh1222-byte/Hacktoberfest-Team--22",
      },
    ],
  },
];

export const journey = [
  {
    number: "01",
    date: "SELF-DIRECTED",
    title: "Өөрөө сурч, хийж эхлэв",
    copy: "Онолыг жижиг төсөл болгон туршиж, хөгжүүлэлтийн сууриа өөрийн хурдаар байгуулж байна.",
  },
  {
    number: "02",
    date: "PROJECTS",
    title: "Бодит төслөөр баталгаажуулна",
    copy: "Программ хангамж, веб систем, automation болон AI workflow-ийн санаануудыг ажилладаг зүйл болгон хөгжүүлдэг.",
  },
  {
    number: "03",
    date: "NEXT",
    title: "Илүү сайн системүүд рүү",
    copy: "React, Python, JavaScript, Rust, Supabase болон agent-д суурилсан workflow-оо тасралтгүй өргөжүүлж байна.",
  },
];
