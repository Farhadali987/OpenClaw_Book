// Chapter content split by language
// Each chapter has 'en' and 'ur' markdown content

const chapter1en = `### What is OpenClaw?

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

\`\`\`
+---------------------------------------------+
|                  OpenClaw                    |
+-------------+---------------+---------------+
|   Gateway   |    Agent      |    Skills     |
|  (Control)  |  (AI Brain)   |  (Plugins)    |
+-------------+---------------+---------------+
|  Channels   |  Workspaces   |   ClawHub     |
| (20+ apps)  |  (Isolated)   |  (Community)  |
+-------------+---------------+---------------+
\`\`\`

- **Gateway** — The control plane that manages sessions, channels, tool availability, and event routing
- **Agent** — The AI brain configured via instruction files (AGENTS.md, SOUL.md, TOOLS.md)
- **Skills** — Modular capability plugins stored in workspace subdirectories
- **Channels** — Connectors to messaging platforms (WhatsApp, Telegram, Slack, etc.)
- **Workspaces** — Isolated environments at \`~/.openclaw/workspace\`

### Who is OpenClaw For?

- **Developers** who want a programmable AI assistant
- **Small businesses** needing customer support automation
- **Students** learning about AI agents and automation
- **Privacy-conscious users** who want local AI without cloud dependency
- **Power users** who want to unify all their messaging under one AI agent

### Tech Stack

- **Runtime:** Node.js (v22.16+ or v24 recommended)
- **Language:** TypeScript
- **Package Manager:** pnpm
- **Containerization:** Docker (for sandboxed execution)
- **Networking:** Optional Tailscale for remote access

### How is OpenClaw Different?

| Feature | OpenClaw | ChatGPT | Claude |
|---------|----------|---------|--------|
| Self-hosted | Yes | No | No |
| Open Source | Yes | No | No |
| Multi-channel | 20+ channels | Web/App only | Web/App only |
| Local-first | Yes | Cloud only | Cloud only |
| Model-agnostic | Yes | GPT only | Claude only |
| Custom skills | Yes (100+) | Limited (GPTs) | Limited (MCP) |
| Free | Yes | Freemium | Freemium |`;

const chapter1ur = `### OpenClaw کیا ہے؟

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
| ملٹی چینل ان باکس | ایک ایجنٹ، تمام پلیٹ فارمز |
| وائس ویک + ٹاک | macOS، iOS اور Android پر اپنے ایجنٹ سے بات کریں |
| لائیو کینوس | بصری ایجنٹ سے چلنے والے ورک اسپیسز |
| سینڈ باکسڈ ایگزیکیوشن | محفوظ کوڈ چلانا |
| 100+ بلٹ ان سکلز | ماڈیولر صلاحیتیں |
| ClawHub | کمیونٹی مارکیٹ پلیس |

### OpenClaw کس کے لیے ہے؟

- **ڈویلپرز** جو پروگرام ایبل AI اسسٹنٹ چاہتے ہیں
- **چھوٹے کاروبار** جنہیں کسٹمر سپورٹ آٹومیشن کی ضرورت ہے
- **طلبہ** جو AI ایجنٹس اور آٹومیشن سیکھ رہے ہیں
- **رازداری سے آگاہ صارفین** جو بغیر کلاؤڈ انحصار کے لوکل AI چاہتے ہیں
- **پاور صارفین** جو اپنی تمام میسجنگ کو ایک AI ایجنٹ کے تحت متحد کرنا چاہتے ہیں`;

const chapter2en = `### Prerequisites

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| OS | Windows 10 (64-bit) | Windows 11 |
| RAM | 4 GB | 8 GB+ |
| Disk Space | 2 GB | 5 GB+ |
| Node.js | v22.16 | v24 |
| Internet | Required for initial setup | Broadband |

### Step 1: Install Node.js

\`\`\`bash
node --version
# Should show: v22.16.0 or higher

npm --version
# Should show: 10.x or higher
\`\`\`

### Step 2: Install OpenClaw via npm

\`\`\`bash
npm install -g openclaw@latest
openclaw --version
\`\`\`

### Step 3: Alternative Installation Methods

**Windows Installer (.exe)** — Download from GitHub releases and run the wizard.

**One-Liner Script:**
\`\`\`bash
curl -fsSL https://openclaw.im/install.sh | bash
\`\`\`

**Docker:**
\`\`\`bash
docker pull openclaw/openclaw:latest
docker run -d --name openclaw -p 3000:3000 -v openclaw_data:/root/.openclaw openclaw/openclaw:latest
\`\`\`

### Step 4: Run the Onboarding

\`\`\`bash
openclaw onboard --install-daemon
\`\`\`

### Step 5: Verify Everything Works

\`\`\`bash
openclaw status
openclaw chat "Hello, are you working?"
\`\`\`

### Post-Installation Directory Structure

\`\`\`
~/.openclaw/
+-- workspace/          # Agent workspace
|   +-- AGENTS.md       # Agent behavior
|   +-- SOUL.md         # Agent personality
|   +-- TOOLS.md        # Available tools
+-- config/             # Configuration files
+-- skills/             # Installed skills
+-- logs/               # Log files
+-- data/               # Persistent data
\`\`\``;

const chapter2ur = `### شرائط

| تقاضا | کم از کم | تجویز کردہ |
|--------|----------|------------|
| OS | Windows 10 (64-bit) | Windows 11 |
| RAM | 4 GB | 8 GB+ |
| ڈسک اسپیس | 2 GB | 5 GB+ |
| Node.js | v22.16 | v24 |

### مرحلہ 1: Node.js انسٹال کریں

Node.js کی آفیشل ویب سائٹ سے LTS ورژن ڈاؤن لوڈ کریں۔

### مرحلہ 2: npm کے ذریعے OpenClaw انسٹال کریں

\`\`\`bash
npm install -g openclaw@latest
openclaw --version
\`\`\`

### مرحلہ 3: متبادل طریقے

- **Windows انسٹالر** — GitHub سے ڈاؤن لوڈ کریں
- **ون لائنر:** \`curl -fsSL https://openclaw.im/install.sh | bash\`
- **Docker:** \`docker pull openclaw/openclaw:latest\`

### مرحلہ 4: آن بورڈنگ چلائیں

\`\`\`bash
openclaw onboard --install-daemon
\`\`\`

### مرحلہ 5: تصدیق کریں

\`\`\`bash
openclaw status
openclaw chat "Hello, are you working?"
\`\`\``;

const chapter3en = `### Overview

The **Setup Wizard** is an interactive Terminal UI (TUI) that walks you through configuring your agent for the first time.

\`\`\`bash
openclaw onboard
\`\`\`

### Step 1: Choose Your AI Model

OpenClaw is model-agnostic — choose from:
- **Claude (Anthropic)** — Best overall quality
- **GPT-4o (OpenAI)** — Strong general-purpose
- **Gemini (Google)** — Good for multimodal tasks
- **Local Model (Ollama)** — Runs completely offline
- **Custom API Endpoint** — For self-hosted models

### Step 2: Enter API Key

Your API key is stored locally and never transmitted except to the model provider.

### Step 3: Configure Agent Identity

Set your agent's name and personality preset (Professional, Friendly, Minimal, or Custom).

### Step 4: Select Default Channels

Choose which messaging channels to enable. WebChat is always enabled by default.

### Step 5: Install Default Skills

Recommended skills include: web-search, file-manager, code-runner, calendar, email, notes.

### Step 6: Install the Daemon

The daemon keeps OpenClaw running in the background as a system service.

### Step 7: Confirmation

Summary of your configuration is displayed. Run \`openclaw chat\` to start!

### Re-Running the Setup

\`\`\`bash
openclaw onboard --reset     # Full reconfiguration
openclaw config model        # Change model only
openclaw config channels     # Change channels only
\`\`\``;

const chapter3ur = `### جائزہ

**سیٹ اپ وزرڈ** ایک انٹرایکٹو ٹرمینل UI ہے جو آپ کو پہلی بار ایجنٹ ترتیب دینے میں رہنمائی کرتا ہے۔

### مرحلہ 1: AI ماڈل منتخب کریں

- **Claude** — بہترین مجموعی معیار
- **GPT-4o** — عام مقصد
- **Gemini** — ملٹی موڈل
- **Ollama** — مکمل طور پر آف لائن
- **کسٹم** — سیلف ہوسٹڈ ماڈلز

### مرحلہ 2: API کلید درج کریں

آپ کی کلید مقامی طور پر محفوظ ہوتی ہے۔

### مرحلہ 3: ایجنٹ شناخت

نام اور شخصیت مقرر کریں۔

### مرحلہ 4: چینلز منتخب کریں

WebChat ہمیشہ فعال رہتا ہے۔ مزید بعد میں شامل کریں۔

### مرحلہ 5: سکلز انسٹال کریں

web-search، file-manager، code-runner، calendar، email، notes

### مرحلہ 6: ڈیمن انسٹال کریں

پس منظر میں چلتا رہتا ہے۔

### مرحلہ 7: تصدیق

تمام ترتیبات کا خلاصہ دکھایا جاتا ہے۔`;

const chapter4en = `### What is the Gateway?

The **Gateway** is the heart of OpenClaw — it manages sessions, channels, tools, and event routing.

### Starting the Gateway

\`\`\`bash
openclaw gateway start
openclaw gateway start --verbose
openclaw gateway start --port 4000
\`\`\`

### The TUI Dashboard

Launch with \`openclaw dashboard\` — navigate with keyboard shortcuts:

| Key | Action |
|-----|--------|
| S | View active sessions |
| C | Manage channels |
| K | Browse installed skills |
| L | View live logs |
| T | Open tools configuration |
| M | Model settings |
| Q | Quit dashboard |

### Gateway Configuration

Edit \`~/.openclaw/config/gateway.yml\` for server port, security, logging, sessions, and performance settings.

### Gateway CLI Commands

\`\`\`bash
openclaw gateway status
openclaw gateway logs
openclaw gateway logs --follow
openclaw gateway restart
openclaw gateway stop
\`\`\`

### WebChat Interface

\`\`\`bash
openclaw webchat
# Opens http://localhost:3000/chat
\`\`\`

### Monitoring

\`\`\`bash
openclaw health
openclaw info
openclaw stats
\`\`\``;

const chapter4ur = `### گیٹ وے کیا ہے؟

**گیٹ وے** OpenClaw کا دل ہے — یہ سیشنز، چینلز، ٹولز اور ایونٹ روٹنگ کا انتظام کرتا ہے۔

### TUI ڈیش بورڈ

\`openclaw dashboard\` سے شروع کریں۔ کی بورڈ شارٹ کٹس سے نیویگیٹ کریں۔

### گیٹ وے CLI کمانڈز

\`\`\`bash
openclaw gateway status
openclaw gateway logs
openclaw gateway restart
openclaw gateway stop
\`\`\`

### WebChat انٹرفیس

\`\`\`bash
openclaw webchat
# http://localhost:3000/chat کھولتا ہے
\`\`\`

### نگرانی

\`\`\`bash
openclaw health
openclaw info
openclaw stats
\`\`\``;

const chapter5en = `### What are Channels?

Channels connect messaging platforms to your OpenClaw agent. OpenClaw supports **20+ platforms** unified into a single inbox.

### Supported Channels

WebChat (built-in), WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Google Chat, Microsoft Teams, IRC, Matrix, LINE, Mattermost, Nextcloud Talk, Nostr, Synology Chat, Tlon, Twitch, Feishu, Zalo, WeChat, QQ.

### General Setup

\`\`\`bash
openclaw channel add <channel-name>
openclaw channel config <channel-name>
openclaw channel test <channel-name>
openclaw channel remove <channel-name>
openclaw channel list
\`\`\`

### Setting Up Telegram

1. Create a bot via \`@BotFather\` in Telegram
2. Copy the API token
3. \`openclaw channel add telegram\`
4. Enter your token
5. \`openclaw channel test telegram\`

### Setting Up WhatsApp

\`\`\`bash
openclaw channel add whatsapp
\`\`\`
Choose: WhatsApp Business API, WhatsApp Web Bridge, or Baileys.

### Setting Up Slack

1. Create a Slack App at api.slack.com/apps
2. \`openclaw channel add slack\`
3. Enter Bot Token, App Token, and Signing Secret

### Setting Up Discord

1. Create app at discord.com/developers/applications
2. Enable Privileged Gateway Intents
3. \`openclaw channel add discord\`
4. \`openclaw channel invite discord\`

### Managing Channels

\`\`\`bash
openclaw channel list
openclaw channel stats telegram
openclaw channel pause whatsapp
openclaw channel resume whatsapp
\`\`\``;

const chapter5ur = `### چینلز کیا ہیں؟

چینلز میسجنگ پلیٹ فارمز کو آپ کے ایجنٹ سے جوڑتے ہیں۔ OpenClaw **20+ پلیٹ فارمز** کو سپورٹ کرتا ہے۔

### عام سیٹ اپ

\`\`\`bash
openclaw channel add <channel-name>
openclaw channel test <channel-name>
openclaw channel list
\`\`\`

### Telegram سیٹ اپ

1. BotFather سے بوٹ بنائیں
2. ٹوکن کاپی کریں
3. \`openclaw channel add telegram\`

### WhatsApp سیٹ اپ

\`\`\`bash
openclaw channel add whatsapp
\`\`\`

### Slack سیٹ اپ

api.slack.com/apps پر ایپ بنائیں، پھر \`openclaw channel add slack\`

### Discord سیٹ اپ

discord.com/developers پر ایپ بنائیں، پھر \`openclaw channel add discord\``;

const chapter6en = `### Understanding AI Agents

An OpenClaw agent is an **autonomous system** that can understand natural language, execute tasks, maintain context, and operate across multiple channels.

### Agent Configuration Files

#### AGENTS.md — Behavior Rules
Defines what your agent does and how it behaves: role, rules, capabilities, and boundaries.

#### SOUL.md — Personality
Defines who your agent is: identity, personality, communication style, and greetings.

#### TOOLS.md — Available Tools
Defines what tools your agent can access: enabled tools and permissions.

### Skills System

Skills are modular plugins that extend your agent's capabilities.

\`\`\`bash
openclaw skills list
openclaw skills install weather
openclaw skills search "data analysis"
openclaw skills create my-custom-skill
\`\`\`

### Agent Workspaces

Each agent operates in an isolated workspace at \`~/.openclaw/workspace/\`.

### Conversation Memory

\`\`\`bash
openclaw history
openclaw history search "budget"
openclaw history clear
\`\`\`

### Multi-Agent Setup

\`\`\`bash
openclaw agent create work-assistant
openclaw agent create personal-assistant
openclaw agent use work-assistant
openclaw agent list
\`\`\``;

const chapter6ur = `### AI ایجنٹس کو سمجھنا

OpenClaw میں AI ایجنٹ ایک **خودمختار نظام** ہے جو قدرتی زبان سمجھتا ہے، کام انجام دیتا ہے، سیاق و سباق برقرار رکھتا ہے۔

### ایجنٹ کنفیگریشن فائلز

- **AGENTS.md** — رویے کے قوانین
- **SOUL.md** — شخصیت
- **TOOLS.md** — دستیاب ٹولز

### سکلز سسٹم

\`\`\`bash
openclaw skills list
openclaw skills install weather
openclaw skills create my-custom-skill
\`\`\`

### ملٹی ایجنٹ سیٹ اپ

\`\`\`bash
openclaw agent create work-assistant
openclaw agent use work-assistant
openclaw agent list
\`\`\``;

const chapter7en = `### Example 1: Personal Email Assistant

Skills: email, summarizer. Agent checks email, summarizes new messages, drafts replies, and sends with your approval.

\`\`\`bash
openclaw chat "Check my emails and summarize what's new"
openclaw chat "Draft a reply to Ahmed about the deadline"
\`\`\`

### Example 2: Customer Support Bot

Skills: faq-responder, ticket-creator, knowledge-base. Answers from your FAQ, creates tickets for unresolved issues.

### Example 3: Code Review Assistant

Skills: code-runner, git-helper, code-review. Checks for security vulnerabilities, performance issues, style consistency.

\`\`\`bash
openclaw chat "Review this Python file: ~/projects/app/main.py"
openclaw chat "Run the tests in ~/projects/app"
\`\`\`

### Example 4: Daily Briefing Agent

Skills: web-search, weather, calendar, news. Sends daily briefing at 8 AM with weather, schedule, headlines, and reminders.

\`\`\`bash
openclaw schedule create --name "morning-briefing" --cron "0 8 * * *" --command "Send me my daily briefing"
\`\`\`

### Example 5: Document Translator

Skills: translator, file-manager. Translates documents between English and Urdu.

### Example 6: Meeting Notes Assistant

Skills: voice-transcribe, summarizer, notes. Records meeting notes and creates structured summaries with action items.`;

const chapter7ur = `### مثال 1: ای میل اسسٹنٹ

ای میلز چیک کرتا ہے، خلاصہ کرتا ہے، اور آپ کی منظوری سے جوابات بھیجتا ہے۔

### مثال 2: کسٹمر سپورٹ بوٹ

FAQ سے جواب دیتا ہے، حل نہ ہونے والے مسائل کے لیے ٹکٹ بناتا ہے۔

### مثال 3: کوڈ ریویو اسسٹنٹ

سیکیورٹی، پرفارمنس اور اسٹائل کے مسائل چیک کرتا ہے۔

### مثال 4: یومیہ بریفنگ

موسم، شیڈول، خبریں اور یاد دہانیاں۔

### مثال 5: دستاویز مترجم

انگریزی اور اردو کے درمیان ترجمہ۔

### مثال 6: میٹنگ نوٹس

میٹنگ کا خلاصہ اور ایکشن آئٹمز بناتا ہے۔`;

const chapter8en = `### Installation Issues

**Permission error:**
\`\`\`bash
# Run as Administrator on Windows
npm install -g openclaw@latest
\`\`\`

**Node.js too old:** Update via nvm or download from nodejs.org

### Gateway Issues

**Port in use:**
\`\`\`bash
netstat -ano | findstr :3000
openclaw gateway start --port 4000
\`\`\`

**Gateway crashes:** Check \`openclaw gateway logs\` and restart with \`--verbose\`

### Channel Issues

**Telegram not responding:**
1. Verify token: \`openclaw channel test telegram\`
2. Check gateway: \`openclaw gateway status\`
3. Restart: \`openclaw channel restart telegram\`

**WhatsApp not receiving:**
\`\`\`bash
openclaw channel status whatsapp
openclaw channel test whatsapp
openclaw channel restart whatsapp
\`\`\`

### AI Model Issues

**Invalid API key:** Run \`openclaw config model\` to update

**Slow responses:** Try \`openclaw chat --model claude-haiku-4-5\` for faster model

### General Debugging

\`\`\`bash
openclaw health
openclaw gateway logs --tail 50
openclaw gateway start --log-level debug
npm update -g openclaw
\`\`\``;

const chapter8ur = `### انسٹالیشن کے مسائل

بطور ایڈمنسٹریٹر چلائیں یا Node.js اپ ڈیٹ کریں۔

### گیٹ وے کے مسائل

\`\`\`bash
openclaw gateway logs
openclaw gateway start --port 4000
\`\`\`

### چینل کے مسائل

\`\`\`bash
openclaw channel test telegram
openclaw channel restart whatsapp
\`\`\`

### AI ماڈل کے مسائل

\`\`\`bash
openclaw config model
openclaw chat --model claude-haiku-4-5
\`\`\`

### عام ڈیبگنگ

\`\`\`bash
openclaw health
openclaw gateway logs --tail 50
npm update -g openclaw
\`\`\``;

const chapter9en = `### Security Best Practices

1. **Protect API Keys** — Use environment variables, never commit to git
2. **Limit Permissions** — Only enable tools your agent needs
3. **Sandboxed Execution** — Always run code in Docker sandbox
4. **Rate Limiting** — Prevent abuse and runaway costs
5. **Audit Logging** — Track all agent actions
6. **Secure Remote Access** — Use TLS and authentication

### Performance Best Practices

| Use Case | Model | Why |
|----------|-------|-----|
| Quick answers | Claude Haiku | Fast, cheap |
| General tasks | Claude Sonnet | Good balance |
| Complex reasoning | Claude Opus | Most capable |
| Offline use | Llama 3 (Ollama) | No API costs |

- Enable response caching
- Manage conversation length
- Disable unused skills

### Operational Best Practices

\`\`\`bash
openclaw config backup --enable --interval daily
openclaw health --watch
npm update -g openclaw
\`\`\`

- Use git for configuration version control
- Test before deploying changes
- Set spending alerts with \`openclaw config budget\``;

const chapter9ur = `### سیکیورٹی

- API کلیدیں ماحولیاتی متغیرات میں رکھیں
- صرف ضروری ٹولز فعال کریں
- کوڈ سینڈ باکس میں چلائیں
- شرح حد فعال کریں

### پرفارمنس

| استعمال | ماڈل | وجہ |
|---------|------|-----|
| فوری جوابات | Claude Haiku | تیز |
| عام کام | Claude Sonnet | توازن |
| پیچیدہ | Claude Opus | قابل |

### آپریشنز

\`\`\`bash
openclaw config backup --enable --interval daily
openclaw health --watch
npm update -g openclaw
\`\`\``;

const chapter10en = `### What You've Learned

| Chapter | Topic |
|---------|-------|
| 1 | Introduction — What OpenClaw is and why it matters |
| 2 | Installation — npm, Docker, and Windows installer |
| 3 | Setup Wizard — First-time configuration |
| 4 | Gateway — Control plane and TUI dashboard |
| 5 | Channels — Connecting 20+ platforms |
| 6 | Agents — Configuration, skills, and workspaces |
| 7 | Examples — Real-world use cases |
| 8 | Troubleshooting — Common issues and fixes |
| 9 | Best Practices — Security, performance, operations |
| 10 | Conclusion — Next steps and resources |

### Next Steps

1. **Build a custom skill:** \`openclaw skills create my-first-skill\`
2. **Explore ClawHub:** \`openclaw skills search --sort popular\`
3. **Join the community** — GitHub, Discord, Forum
4. **Contribute** — Fix bugs, write docs, create skills

### The Future of Personal AI

OpenClaw is at the forefront of the personal AI revolution. Key trends: smaller local models, more channels, better skills, enterprise features, and mobile-first experiences.

### Final Thoughts

Start small. Use it every day. Expand gradually. Back up regularly. Stay updated.

**Happy building!**`;

const chapter10ur = `### آپ نے کیا سیکھا

10 ابواب میں آپ نے OpenClaw کا مکمل تعارف، انسٹالیشن، ترتیب، چینلز، ایجنٹس، عملی مثالیں، مسائل حل کرنا اور بہترین طریقے سیکھے۔

### اگلے اقدامات

1. اپنی پہلی سکل بنائیں
2. ClawHub دریافت کریں
3. کمیونٹی میں شامل ہوں
4. OpenClaw میں حصہ ڈالیں

### ذاتی AI کا مستقبل

OpenClaw ذاتی AI انقلاب میں سب سے آگے ہے۔ چھوٹے ماڈلز، زیادہ چینلز، بہتر سکلز — مستقبل روشن ہے۔

### آخری خیالات

چھوٹے سے شروع کریں۔ ہر روز استعمال کریں۔ آہستہ آہستہ پھیلائیں۔ باقاعدگی سے بیک اپ لیں۔

**خوش تعمیر!**`;

export const chapterContent: Record<number, { en: string; ur: string }> = {
  1: { en: chapter1en, ur: chapter1ur },
  2: { en: chapter2en, ur: chapter2ur },
  3: { en: chapter3en, ur: chapter3ur },
  4: { en: chapter4en, ur: chapter4ur },
  5: { en: chapter5en, ur: chapter5ur },
  6: { en: chapter6en, ur: chapter6ur },
  7: { en: chapter7en, ur: chapter7ur },
  8: { en: chapter8en, ur: chapter8ur },
  9: { en: chapter9en, ur: chapter9ur },
  10: { en: chapter10en, ur: chapter10ur },
};
