# Chapter 3: Setup Wizard

---

## English

### Overview

After installing OpenClaw, the first thing you'll encounter is the **Setup Wizard** — an interactive Terminal UI (TUI) that walks you through configuring your agent for the first time. The wizard is designed to be beginner-friendly while giving advanced users the flexibility to customize everything.

### Launching the Setup Wizard

If you haven't already run the onboarding during installation, start it now:

```bash
openclaw onboard
```

You'll see a terminal-based interactive interface that guides you through each step.

### Step 1: Choose Your AI Model

The wizard asks which AI model you want to power your agent. OpenClaw is model-agnostic:

```
? Choose your AI model provider:
  > Claude (Anthropic)
    GPT-4o (OpenAI)
    Gemini (Google)
    Local Model (Ollama)
    Custom API Endpoint
```

**Claude (Anthropic)**
- Best overall quality for conversation and coding tasks
- Requires an Anthropic API key

**GPT-4o (OpenAI)**
- Strong general-purpose model
- Requires an OpenAI API key

**Gemini (Google)**
- Good for multimodal tasks
- Requires a Google AI API key

**Local Model (Ollama)**
- Runs completely offline — no API key needed
- Requires Ollama installed separately
- Models like Llama 3, Mistral, or Phi available

**Custom API Endpoint**
- For self-hosted models or alternative providers
- Requires URL and authentication details

### Step 2: Enter API Key

Based on your model choice, enter your API key:

```
? Enter your Anthropic API key: sk-ant-api03-xxxxxxxxxxxx
```

> **Security Note:** Your API key is stored locally in `~/.openclaw/config/` and is never transmitted anywhere except to the model provider's API.

### Step 3: Configure Agent Identity

Set up your agent's name and personality:

```
? What should your agent be called? (default: Claw)
> MyAssistant

? Choose a personality preset:
  > Professional
    Friendly
    Minimal
    Custom (edit SOUL.md later)
```

This creates the `SOUL.md` file in your workspace:

```markdown
# SOUL.md — Agent Personality

You are MyAssistant, a helpful AI agent.
Your tone is professional and clear.
You provide concise, accurate answers.
```

### Step 4: Select Default Channels

Choose which messaging channels to enable:

```
? Select channels to enable (space to toggle):
  [x] WebChat (built-in)
  [ ] WhatsApp
  [ ] Telegram
  [ ] Slack
  [ ] Discord
  [ ] Signal
  [ ] More...
```

> **Note:** WebChat is always enabled by default. You can add more channels later (covered in Chapter 5).

### Step 5: Install Default Skills

The wizard offers to install commonly used skills:

```
? Install recommended skills? (Y/n): Y

Installing skills:
  ✓ web-search       — Search the internet
  ✓ file-manager     — Read and write files
  ✓ code-runner      — Execute code safely
  ✓ calendar         — Manage schedules
  ✓ email            — Send and read emails
  ✓ notes            — Take and search notes
```

Each skill is a modular plugin stored in `~/.openclaw/skills/` with its own `SKILL.md` definition file.

### Step 6: Install the Daemon

The daemon keeps OpenClaw running in the background:

```
? Install OpenClaw as a background service? (Y/n): Y

Installing daemon...
  ✓ Service registered
  ✓ Auto-start enabled
  ✓ Daemon started successfully
```

On Windows, this creates a scheduled task or Windows service that starts OpenClaw automatically on boot.

### Step 7: Confirmation

The wizard displays a summary:

```
╔══════════════════════════════════════╗
║     OpenClaw Setup Complete!         ║
╠══════════════════════════════════════╣
║ Agent Name:    MyAssistant           ║
║ Model:         Claude (Anthropic)    ║
║ Channels:      WebChat               ║
║ Skills:        6 installed           ║
║ Daemon:        Running               ║
║                                      ║
║ Run: openclaw chat                   ║
║ to start talking to your agent!      ║
╚══════════════════════════════════════╝
```

### Configuration Files Created

After the wizard completes, these files are created:

| File | Purpose |
|------|---------|
| `~/.openclaw/workspace/AGENTS.md` | Agent behavior rules |
| `~/.openclaw/workspace/SOUL.md` | Agent personality |
| `~/.openclaw/workspace/TOOLS.md` | Available tools list |
| `~/.openclaw/config/gateway.yml` | Gateway configuration |
| `~/.openclaw/config/channels.yml` | Channel settings |
| `~/.openclaw/config/models.yml` | Model provider settings |

### Re-Running the Setup Wizard

To reconfigure at any time:

```bash
# Full reconfiguration
openclaw onboard --reset

# Just change the model
openclaw config model

# Just change channels
openclaw config channels
```

### Manual Configuration

You can also edit configuration files directly:

```bash
# Open agent behavior in your editor
openclaw edit AGENTS.md

# Open personality config
openclaw edit SOUL.md

# Open gateway config
openclaw edit gateway.yml
```

---

## اردو

### جائزہ

OpenClaw انسٹال کرنے کے بعد، سب سے پہلی چیز جو آپ کو ملے گی وہ **سیٹ اپ وزرڈ** ہے — ایک انٹرایکٹو ٹرمینل UI (TUI) جو آپ کو پہلی بار اپنے ایجنٹ کو ترتیب دینے میں رہنمائی کرتا ہے۔ وزرڈ کو ابتدائی صارفین کے لیے آسان بنایا گیا ہے جبکہ ایڈوانسڈ صارفین کو سب کچھ حسب ضرورت بنانے کی لچک دیتا ہے۔

### سیٹ اپ وزرڈ شروع کرنا

اگر آپ نے انسٹالیشن کے دوران آن بورڈنگ نہیں چلائی، تو اب شروع کریں:

```bash
openclaw onboard
```

آپ کو ایک ٹرمینل پر مبنی انٹرایکٹو انٹرفیس نظر آئے گا جو ہر مرحلے میں آپ کی رہنمائی کرتا ہے۔

### مرحلہ 1: اپنا AI ماڈل منتخب کریں

وزرڈ پوچھتا ہے کہ آپ اپنے ایجنٹ کو کس AI ماڈل سے چلانا چاہتے ہیں۔ OpenClaw ماڈل سے آزاد ہے:

- **Claude (Anthropic)** — گفتگو اور کوڈنگ کاموں کے لیے بہترین مجموعی معیار
- **GPT-4o (OpenAI)** — مضبوط عام مقصد کا ماڈل
- **Gemini (Google)** — ملٹی موڈل کاموں کے لیے اچھا
- **لوکل ماڈل (Ollama)** — مکمل طور پر آف لائن چلتا ہے — کوئی API کلید نہیں چاہیے
- **کسٹم API اینڈ پوائنٹ** — سیلف ہوسٹڈ ماڈلز کے لیے

### مرحلہ 2: API کلید درج کریں

آپ کے ماڈل کے انتخاب کی بنیاد پر، اپنی API کلید درج کریں:

```
? Enter your Anthropic API key: sk-ant-api03-xxxxxxxxxxxx
```

> **سیکیورٹی نوٹ:** آپ کی API کلید مقامی طور پر `~/.openclaw/config/` میں محفوظ ہوتی ہے اور ماڈل فراہم کنندہ کی API کے علاوہ کہیں بھی نہیں بھیجی جاتی۔

### مرحلہ 3: ایجنٹ کی شناخت ترتیب دیں

اپنے ایجنٹ کا نام اور شخصیت مقرر کریں:

- ایجنٹ کا نام منتخب کریں (ڈیفالٹ: Claw)
- شخصیت کا پری سیٹ منتخب کریں: پروفیشنل، دوستانہ، کم سے کم، یا حسب ضرورت

یہ آپ کے ورک اسپیس میں `SOUL.md` فائل بناتا ہے۔

### مرحلہ 4: ڈیفالٹ چینلز منتخب کریں

منتخب کریں کہ کون سے میسجنگ چینلز فعال کرنے ہیں:

- **WebChat** (بلٹ ان) — ہمیشہ بطور ڈیفالٹ فعال
- WhatsApp، Telegram، Slack، Discord، Signal، اور مزید

> **نوٹ:** آپ بعد میں مزید چینلز شامل کر سکتے ہیں (باب 5 میں بیان کیا گیا ہے)۔

### مرحلہ 5: ڈیفالٹ سکلز انسٹال کریں

وزرڈ عام طور پر استعمال ہونے والی سکلز انسٹال کرنے کی پیشکش کرتا ہے:

- **web-search** — انٹرنیٹ تلاش کریں
- **file-manager** — فائلز پڑھیں اور لکھیں
- **code-runner** — کوڈ محفوظ طریقے سے چلائیں
- **calendar** — شیڈولز کا انتظام کریں
- **email** — ای میلز بھیجیں اور پڑھیں
- **notes** — نوٹس لیں اور تلاش کریں

### مرحلہ 6: ڈیمن انسٹال کریں

ڈیمن OpenClaw کو پس منظر میں چلاتا رہتا ہے۔ Windows پر، یہ ایک شیڈولڈ ٹاسک یا Windows سروس بناتا ہے جو بوٹ پر خود بخود OpenClaw شروع کرتی ہے۔

### مرحلہ 7: تصدیق

وزرڈ ایک خلاصہ دکھاتا ہے جس میں آپ کے ایجنٹ کا نام، ماڈل، چینلز، سکلز اور ڈیمن کی حالت شامل ہوتی ہے۔

### سیٹ اپ وزرڈ دوبارہ چلانا

کسی بھی وقت دوبارہ ترتیب دینے کے لیے:

```bash
# مکمل دوبارہ ترتیب
openclaw onboard --reset

# صرف ماڈل تبدیل کریں
openclaw config model

# صرف چینلز تبدیل کریں
openclaw config channels
```

### دستی ترتیب

آپ کنفیگریشن فائلز کو براہ راست بھی ایڈٹ کر سکتے ہیں:

```bash
# اپنے ایڈیٹر میں ایجنٹ رویہ کھولیں
openclaw edit AGENTS.md

# شخصیت کی ترتیب کھولیں
openclaw edit SOUL.md

# گیٹ وے ترتیب کھولیں
openclaw edit gateway.yml
```

---

[← Previous: Installation](chapter-02-installation.md) | [Next: Gateway & Dashboard →](chapter-04-gateway-dashboard.md)
