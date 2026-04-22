# Chapter 1: Introduction to OpenClaw

---

## English

### What is OpenClaw?

OpenClaw is a free, open-source, self-hosted personal AI agent that runs on your own devices. Originally created by Austrian developer Peter Steinberger and first published in November 2025 as "Clawdbot," it was later renamed to "Moltbot" in January 2026 (after trademark concerns from Anthropic), and then to **OpenClaw** three days later.

As of March 2026, OpenClaw had amassed over **247,000 GitHub stars** and **47,700 forks**, making it one of the fastest-growing open-source projects of 2026.

### What Makes OpenClaw Special?

Unlike cloud-based AI platforms, OpenClaw is **local-first**. This means:

- **Your data stays on your machine** — no cloud dependency required
- **You own your agent** — full control over behavior, personality, and capabilities
- **Model-agnostic** — works with Claude, GPT-4o, Gemini, and local models via Ollama
- **Self-hosted** — runs on your own hardware, your own rules

### Key Features

| Feature | Description |
|---------|-------------|
| Multi-Channel Inbox | One agent, all platforms (WhatsApp, Telegram, Slack, Discord, and 20+ more) |
| Voice Wake + Talk | Speak to your agent on macOS, iOS, and Android |
| Live Canvas | Visual agent-driven workspaces |
| Sandboxed Execution | Safe code execution via Docker, SSH, or OpenShell backends |
| 100+ Built-in Skills | Modular capabilities that extend your agent |
| ClawHub | Community marketplace to share and discover skills |
| Companion Apps | Desktop (macOS) and mobile apps available |

### Architecture Overview

OpenClaw follows a modular architecture:

```
┌─────────────────────────────────────────────┐
│                  OpenClaw                    │
├─────────────┬───────────────┬───────────────┤
│   Gateway   │    Agent      │    Skills     │
│  (Control)  │  (AI Brain)   │  (Plugins)    │
├─────────────┼───────────────┼───────────────┤
│  Channels   │  Workspaces   │   ClawHub     │
│ (20+ apps)  │ (Isolated)    │  (Community)  │
└─────────────┴───────────────┴───────────────┘
```

- **Gateway** — The control plane that manages sessions, channels, tool availability, and event routing
- **Agent** — The AI brain configured via instruction files (AGENTS.md, SOUL.md, TOOLS.md)
- **Skills** — Modular capability plugins stored in workspace subdirectories
- **Channels** — Connectors to messaging platforms (WhatsApp, Telegram, Slack, etc.)
- **Workspaces** — Isolated environments at `~/.openclaw/workspace`

### Who is OpenClaw For?

- **Developers** who want a programmable AI assistant
- **Small businesses** needing customer support automation
- **Students** learning about AI agents and automation
- **Privacy-conscious users** who want local AI without cloud dependency
- **Power users** who want to unify all their messaging under one AI agent

### Tech Stack

OpenClaw is built with:

- **Runtime:** Node.js (v22.16+ or v24 recommended)
- **Language:** TypeScript
- **Package Manager:** pnpm
- **Containerization:** Docker (for sandboxed execution)
- **Networking:** Optional Tailscale for remote access

### How is OpenClaw Different from Other AI Tools?

| Feature | OpenClaw | ChatGPT | Claude |
|---------|----------|---------|--------|
| Self-hosted | Yes | No | No |
| Open Source | Yes | No | No |
| Multi-channel | 20+ channels | Web/App only | Web/App only |
| Local-first | Yes | Cloud only | Cloud only |
| Model-agnostic | Yes | GPT only | Claude only |
| Custom skills | Yes (100+) | Limited (GPTs) | Limited (MCP) |
| Free | Yes | Freemium | Freemium |

---

## اردو

### OpenClaw کیا ہے؟

OpenClaw ایک مفت، اوپن سورس، سیلف ہوسٹڈ ذاتی AI ایجنٹ ہے جو آپ کے اپنے ڈیوائسز پر چلتا ہے۔ اسے آسٹریائی ڈویلپر Peter Steinberger نے بنایا تھا اور نومبر 2025 میں "Clawdbot" کے نام سے شائع کیا۔ بعد میں جنوری 2026 میں Anthropic کی طرف سے ٹریڈ مارک خدشات کی وجہ سے اسے "Moltbot" کا نام دیا گیا، اور پھر تین دن بعد **OpenClaw** میں تبدیل کر دیا گیا۔

مارچ 2026 تک، OpenClaw نے **247,000 سے زیادہ GitHub ستارے** اور **47,700 فورکس** حاصل کر لیے تھے، جو اسے 2026 کے سب سے تیزی سے بڑھنے والے اوپن سورس پروجیکٹس میں سے ایک بنا دیتا ہے۔

### OpenClaw کیوں خاص ہے؟

کلاؤڈ پر مبنی AI پلیٹ فارمز کے برعکس، OpenClaw **لوکل فرسٹ** ہے۔ اس کا مطلب ہے:

- **آپ کا ڈیٹا آپ کی مشین پر رہتا ہے** — کلاؤڈ پر انحصار نہیں
- **آپ اپنے ایجنٹ کے مالک ہیں** — رویے، شخصیت اور صلاحیتوں پر مکمل کنٹرول
- **ماڈل سے آزاد** — Claude، GPT-4o، Gemini، اور Ollama کے ذریعے لوکل ماڈلز کے ساتھ کام کرتا ہے
- **سیلف ہوسٹڈ** — آپ کے اپنے ہارڈویئر پر، آپ کے اپنے قوانین

### اہم خصوصیات

| خصوصیت | تفصیل |
|---------|--------|
| ملٹی چینل ان باکس | ایک ایجنٹ، تمام پلیٹ فارمز (WhatsApp، Telegram، Slack، Discord اور 20 سے زیادہ) |
| وائس ویک + ٹاک | macOS، iOS اور Android پر اپنے ایجنٹ سے بات کریں |
| لائیو کینوس | بصری ایجنٹ سے چلنے والے ورک اسپیسز |
| سینڈ باکسڈ ایگزیکیوشن | Docker، SSH یا OpenShell بیک اینڈز کے ذریعے محفوظ کوڈ چلانا |
| 100+ بلٹ ان سکلز | ماڈیولر صلاحیتیں جو آپ کے ایجنٹ کو بہتر بناتی ہیں |
| ClawHub | سکلز شیئر کرنے اور دریافت کرنے کے لیے کمیونٹی مارکیٹ پلیس |
| کمپینین ایپس | ڈیسک ٹاپ (macOS) اور موبائل ایپس دستیاب |

### فن تعمیر کا جائزہ

OpenClaw ایک ماڈیولر فن تعمیر پر عمل کرتا ہے:

- **گیٹ وے** — کنٹرول پلین جو سیشنز، چینلز، ٹول کی دستیابی، اور ایونٹ روٹنگ کا انتظام کرتا ہے
- **ایجنٹ** — AI دماغ جو ہدایات فائلوں (AGENTS.md, SOUL.md, TOOLS.md) کے ذریعے ترتیب دیا جاتا ہے
- **سکلز** — ماڈیولر صلاحیت پلگ انز جو ورک اسپیس ذیلی ڈائریکٹریز میں محفوظ ہوتے ہیں
- **چینلز** — میسجنگ پلیٹ فارمز سے کنیکٹرز (WhatsApp, Telegram, Slack وغیرہ)
- **ورک اسپیسز** — `~/.openclaw/workspace` پر الگ تھلگ ماحول

### OpenClaw کس کے لیے ہے؟

- **ڈویلپرز** جو پروگرام ایبل AI اسسٹنٹ چاہتے ہیں
- **چھوٹے کاروبار** جنہیں کسٹمر سپورٹ آٹومیشن کی ضرورت ہے
- **طلبہ** جو AI ایجنٹس اور آٹومیشن سیکھ رہے ہیں
- **رازداری سے آگاہ صارفین** جو بغیر کلاؤڈ انحصار کے لوکل AI چاہتے ہیں
- **پاور صارفین** جو اپنی تمام میسجنگ کو ایک AI ایجنٹ کے تحت متحد کرنا چاہتے ہیں

### ٹیکنالوجی اسٹیک

OpenClaw اس کے ساتھ بنایا گیا ہے:

- **رن ٹائم:** Node.js (v22.16+ یا v24 تجویز کردہ)
- **زبان:** TypeScript
- **پیکیج مینیجر:** pnpm
- **کنٹینرائزیشن:** Docker (سینڈ باکسڈ ایگزیکیوشن کے لیے)
- **نیٹ ورکنگ:** ریموٹ رسائی کے لیے اختیاری Tailscale

---

[Next Chapter: Installation on Windows →](chapter-02-installation.md)
