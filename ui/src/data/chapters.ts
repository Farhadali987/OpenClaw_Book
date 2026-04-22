export interface Chapter {
  id: number;
  slug: string;
  title: {
    en: string;
    ur: string;
  };
  icon: string;
  description: {
    en: string;
    ur: string;
  };
}

export const chapters: Chapter[] = [
  {
    id: 1,
    slug: "introduction",
    title: { en: "Introduction to OpenClaw", ur: "OpenClaw کا تعارف" },
    icon: "1",
    description: {
      en: "What is OpenClaw, key features, architecture, and tech stack",
      ur: "OpenClaw کیا ہے، اہم خصوصیات، فن تعمیر اور ٹیک اسٹیک",
    },
  },
  {
    id: 2,
    slug: "installation",
    title: { en: "Installation on Windows", ur: "Windows پر انسٹالیشن" },
    icon: "2",
    description: {
      en: "Step-by-step installation via npm, Docker, and Windows installer",
      ur: "npm، Docker اور Windows انسٹالر کے ذریعے مرحلہ وار انسٹالیشن",
    },
  },
  {
    id: 3,
    slug: "setup-wizard",
    title: { en: "Setup Wizard", ur: "سیٹ اپ وزرڈ" },
    icon: "3",
    description: {
      en: "First-time configuration — model, API key, personality, channels, and skills",
      ur: "پہلی بار ترتیب — ماڈل، API کلید، شخصیت، چینلز اور سکلز",
    },
  },
  {
    id: 4,
    slug: "gateway-dashboard",
    title: { en: "Gateway & Dashboard", ur: "گیٹ وے اور ڈیش بورڈ" },
    icon: "4",
    description: {
      en: "The control plane, TUI dashboard, sessions, and gateway configuration",
      ur: "کنٹرول پلین، TUI ڈیش بورڈ، سیشنز اور گیٹ وے ترتیب",
    },
  },
  {
    id: 5,
    slug: "channels-setup",
    title: { en: "Channels Setup", ur: "چینلز سیٹ اپ" },
    icon: "5",
    description: {
      en: "Connect 20+ platforms — Telegram, WhatsApp, Slack, Discord, and more",
      ur: "20+ پلیٹ فارمز سے جڑیں — Telegram، WhatsApp، Slack، Discord اور مزید",
    },
  },
  {
    id: 6,
    slug: "ai-agent-basics",
    title: { en: "AI Agent Basics", ur: "AI ایجنٹ بنیادیات" },
    icon: "6",
    description: {
      en: "AGENTS.md, SOUL.md, TOOLS.md, skills system, and workspaces",
      ur: "AGENTS.md، SOUL.md، TOOLS.md، سکلز سسٹم اور ورک اسپیسز",
    },
  },
  {
    id: 7,
    slug: "practical-examples",
    title: { en: "Practical Examples", ur: "عملی مثالیں" },
    icon: "7",
    description: {
      en: "Email assistant, support bot, code reviewer, daily briefing, and more",
      ur: "ای میل اسسٹنٹ، سپورٹ بوٹ، کوڈ ریویور، یومیہ بریفنگ اور مزید",
    },
  },
  {
    id: 8,
    slug: "troubleshooting",
    title: { en: "Troubleshooting", ur: "مسائل حل کرنا" },
    icon: "8",
    description: {
      en: "Common issues with installation, gateway, channels, models, and performance",
      ur: "انسٹالیشن، گیٹ وے، چینلز، ماڈلز اور پرفارمنس کے عام مسائل",
    },
  },
  {
    id: 9,
    slug: "best-practices",
    title: { en: "Best Practices", ur: "بہترین طریقے" },
    icon: "9",
    description: {
      en: "Security, performance optimization, operations, and cost management",
      ur: "سیکیورٹی، پرفارمنس آپٹیمائزیشن، آپریشنز اور لاگت کا انتظام",
    },
  },
  {
    id: 10,
    slug: "conclusion",
    title: { en: "Conclusion", ur: "اختتام" },
    icon: "10",
    description: {
      en: "Summary, next steps, community resources, and the future of personal AI",
      ur: "خلاصہ، اگلے اقدامات، کمیونٹی وسائل اور ذاتی AI کا مستقبل",
    },
  },
];

export function getChapter(id: number): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}
