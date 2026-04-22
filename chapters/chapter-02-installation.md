# Chapter 2: Installation on Windows

---

## English

### Prerequisites

Before installing OpenClaw, make sure your Windows system meets these requirements:

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| OS | Windows 10 (64-bit) | Windows 11 |
| RAM | 4 GB | 8 GB+ |
| Disk Space | 2 GB | 5 GB+ |
| Node.js | v22.16 | v24 |
| Internet | Required for initial setup | Broadband |

### Step 1: Install Node.js

OpenClaw requires Node.js v22.16 or later.

1. Visit the official Node.js website: **https://nodejs.org**
2. Download the **LTS** version (v22.x or v24.x)
3. Run the installer — accept defaults
4. Verify installation:

```bash
node --version
# Should show: v22.16.0 or higher

npm --version
# Should show: 10.x or higher
```

> **Tip:** If you already have Node.js installed, update it:
> ```bash
> npm install -g n
> n lts
> ```

### Step 2: Install OpenClaw via npm

Open a terminal (PowerShell or Command Prompt) and run:

```bash
npm install -g openclaw@latest
```

Verify the installation:

```bash
openclaw --version
```

### Step 3: Alternative Installation Methods

#### Method A: Windows Installer (.exe)

1. Download the latest `.exe` installer from the OpenClaw releases page on GitHub
2. Double-click the installer
3. Follow the installation wizard
4. OpenClaw will be added to your PATH automatically

#### Method B: One-Liner Script

Open Git Bash or WSL and run:

```bash
curl -fsSL https://openclaw.im/install.sh | bash
```

#### Method C: Docker Installation

If you prefer Docker:

```bash
# Pull the official image
docker pull openclaw/openclaw:latest

# Run OpenClaw in a container
docker run -d \
  --name openclaw \
  -p 3000:3000 \
  -v openclaw_data:/root/.openclaw \
  openclaw/openclaw:latest
```

### Step 4: Run the Onboarding

After installation, run the onboarding command:

```bash
openclaw onboard --install-daemon
```

This command will:
1. Launch the interactive setup wizard
2. Install the OpenClaw daemon as a system service
3. Create the workspace directory at `~/.openclaw/workspace`
4. Generate default configuration files

### Step 5: Verify Everything Works

Run a quick health check:

```bash
# Check if the daemon is running
openclaw status

# Start a quick test conversation
openclaw chat "Hello, are you working?"
```

You should see a response from your OpenClaw agent confirming everything is operational.

### Post-Installation Directory Structure

After successful installation, your system will have:

```
~/.openclaw/
├── workspace/          # Agent workspace
│   ├── AGENTS.md       # Agent behavior configuration
│   ├── SOUL.md         # Agent personality
│   └── TOOLS.md        # Available tools
├── config/             # Configuration files
│   ├── gateway.yml     # Gateway settings
│   └── channels.yml    # Channel configurations
├── skills/             # Installed skills
├── logs/               # Log files
└── data/               # Persistent data
```

### Updating OpenClaw

To update to the latest version:

```bash
npm update -g openclaw
```

Or for a clean reinstall:

```bash
npm uninstall -g openclaw
npm install -g openclaw@latest
```

### Uninstalling OpenClaw

To completely remove OpenClaw:

```bash
# Stop the daemon
openclaw daemon stop

# Uninstall the package
npm uninstall -g openclaw

# (Optional) Remove all data
rm -rf ~/.openclaw
```

---

## اردو

### شرائط

OpenClaw انسٹال کرنے سے پہلے، یقینی بنائیں کہ آپ کا Windows سسٹم ان تقاضوں کو پورا کرتا ہے:

| تقاضا | کم از کم | تجویز کردہ |
|--------|----------|------------|
| OS | Windows 10 (64-bit) | Windows 11 |
| RAM | 4 GB | 8 GB+ |
| ڈسک اسپیس | 2 GB | 5 GB+ |
| Node.js | v22.16 | v24 |
| انٹرنیٹ | ابتدائی سیٹ اپ کے لیے ضروری | براڈبینڈ |

### مرحلہ 1: Node.js انسٹال کریں

OpenClaw کو Node.js v22.16 یا اس سے بعد کا ورژن درکار ہے۔

1. Node.js کی آفیشل ویب سائٹ پر جائیں: **https://nodejs.org**
2. **LTS** ورژن ڈاؤن لوڈ کریں (v22.x یا v24.x)
3. انسٹالر چلائیں — ڈیفالٹس قبول کریں
4. انسٹالیشن کی تصدیق کریں:

```bash
node --version
# یہ دکھائے: v22.16.0 یا اس سے اوپر

npm --version
# یہ دکھائے: 10.x یا اس سے اوپر
```

### مرحلہ 2: npm کے ذریعے OpenClaw انسٹال کریں

ٹرمینل کھولیں (PowerShell یا Command Prompt) اور چلائیں:

```bash
npm install -g openclaw@latest
```

انسٹالیشن کی تصدیق کریں:

```bash
openclaw --version
```

### مرحلہ 3: متبادل انسٹالیشن طریقے

#### طریقہ A: Windows انسٹالر (.exe)

1. GitHub پر OpenClaw ریلیز پیج سے تازہ ترین `.exe` انسٹالر ڈاؤن لوڈ کریں
2. انسٹالر پر ڈبل کلک کریں
3. انسٹالیشن وزرڈ کی پیروی کریں
4. OpenClaw خود بخود آپ کے PATH میں شامل ہو جائے گا

#### طریقہ B: ون لائنر اسکرپٹ

Git Bash یا WSL کھولیں اور چلائیں:

```bash
curl -fsSL https://openclaw.im/install.sh | bash
```

#### طریقہ C: Docker انسٹالیشن

اگر آپ Docker ترجیح دیتے ہیں:

```bash
# آفیشل امیج ڈاؤن لوڈ کریں
docker pull openclaw/openclaw:latest

# کنٹینر میں OpenClaw چلائیں
docker run -d \
  --name openclaw \
  -p 3000:3000 \
  -v openclaw_data:/root/.openclaw \
  openclaw/openclaw:latest
```

### مرحلہ 4: آن بورڈنگ چلائیں

انسٹالیشن کے بعد، آن بورڈنگ کمانڈ چلائیں:

```bash
openclaw onboard --install-daemon
```

یہ کمانڈ:
1. انٹرایکٹو سیٹ اپ وزرڈ شروع کرے گی
2. OpenClaw ڈیمن کو سسٹم سروس کے طور پر انسٹال کرے گی
3. `~/.openclaw/workspace` پر ورک اسپیس ڈائریکٹری بنائے گی
4. ڈیفالٹ کنفیگریشن فائلز تیار کرے گی

### مرحلہ 5: سب کچھ کام کر رہا ہے تصدیق کریں

فوری صحت کی جانچ چلائیں:

```bash
# چیک کریں کہ ڈیمن چل رہا ہے
openclaw status

# فوری ٹیسٹ گفتگو شروع کریں
openclaw chat "Hello, are you working?"
```

آپ کو اپنے OpenClaw ایجنٹ سے جواب نظر آئے گا جو تصدیق کرے گا کہ سب کچھ کام کر رہا ہے۔

### انسٹالیشن کے بعد ڈائریکٹری کی ساخت

کامیاب انسٹالیشن کے بعد، آپ کے سسٹم میں ہوگا:

```
~/.openclaw/
├── workspace/          # ایجنٹ ورک اسپیس
│   ├── AGENTS.md       # ایجنٹ رویے کی ترتیب
│   ├── SOUL.md         # ایجنٹ شخصیت
│   └── TOOLS.md        # دستیاب ٹولز
├── config/             # کنفیگریشن فائلز
│   ├── gateway.yml     # گیٹ وے سیٹنگز
│   └── channels.yml    # چینل کنفیگریشنز
├── skills/             # انسٹال شدہ سکلز
├── logs/               # لاگ فائلز
└── data/               # مستقل ڈیٹا
```

### OpenClaw کو اپ ڈیٹ کرنا

تازہ ترین ورژن میں اپ ڈیٹ کے لیے:

```bash
npm update -g openclaw
```

### OpenClaw کو ان انسٹال کرنا

OpenClaw کو مکمل طور پر ہٹانے کے لیے:

```bash
# ڈیمن بند کریں
openclaw daemon stop

# پیکیج ان انسٹال کریں
npm uninstall -g openclaw

# (اختیاری) تمام ڈیٹا ہٹائیں
rm -rf ~/.openclaw
```

---

[← Previous: Introduction](chapter-01-introduction.md) | [Next: Setup Wizard →](chapter-03-setup-wizard.md)
