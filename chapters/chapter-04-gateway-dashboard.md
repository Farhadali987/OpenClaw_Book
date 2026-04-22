# Chapter 4: Gateway & Dashboard

---

## English

### What is the Gateway?

The **Gateway** is the heart of OpenClaw — it's the control plane that manages everything:

- **Sessions** — Active conversations across all channels
- **Channels** — Connected messaging platforms
- **Tools** — Available capabilities and skills
- **Event Routing** — Directing messages to the right handler

Think of the Gateway as the air traffic controller for your AI agent: every message from every channel passes through it, gets processed, and receives an intelligent response.

### Starting the Gateway

```bash
# Start the gateway
openclaw gateway start

# Start with verbose logging
openclaw gateway start --verbose

# Start on a custom port
openclaw gateway start --port 4000
```

### The Terminal UI (TUI) Dashboard

OpenClaw uses a **Terminal UI** rather than a traditional web dashboard. This is a deliberate design choice — it's faster, more secure, and doesn't require a browser.

Launch the dashboard:

```bash
openclaw dashboard
```

You'll see an interface like this:

```
╔══════════════════════════════════════════════════════════╗
║  OpenClaw Dashboard v2.4.0        Status: ● Running     ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  📊 Overview                                             ║
║  ├── Active Sessions:  3                                 ║
║  ├── Connected Channels:  2 (WebChat, Telegram)          ║
║  ├── Installed Skills:  12                               ║
║  ├── Messages Today:  47                                 ║
║  └── Uptime:  2d 14h 32m                                ║
║                                                          ║
║  ⚡ Recent Activity                                      ║
║  ├── [14:23] WebChat: "What's the weather?"              ║
║  ├── [14:21] Telegram: "Remind me at 5pm"                ║
║  └── [14:15] WebChat: "Summarize this article"           ║
║                                                          ║
║  [S]essions  [C]hannels  [K]ills  [L]ogs  [Q]uit        ║
╚══════════════════════════════════════════════════════════╝
```

### Dashboard Navigation

Navigate the TUI dashboard with keyboard shortcuts:

| Key | Action |
|-----|--------|
| `S` | View active sessions |
| `C` | Manage channels |
| `K` | Browse installed skills |
| `L` | View live logs |
| `T` | Open tools configuration |
| `M` | Model settings |
| `Q` | Quit dashboard (agent keeps running) |
| `↑/↓` | Navigate lists |
| `Enter` | Select/expand item |
| `Esc` | Go back |

### Sessions View

Press `S` to see all active conversations:

```
╔══════════════════════════════════════════════════════════╗
║  Active Sessions                                         ║
╠══════════════════════════════════════════════════════════╣
║  ID    Channel     User           Last Message    Msgs  ║
║  001   WebChat     Anonymous      2 min ago       12    ║
║  002   Telegram    @farhad_ali    5 min ago       8     ║
║  003   WhatsApp    +92-xxx-xxxx   1 hour ago      3     ║
╠══════════════════════════════════════════════════════════╣
║  [Enter] View  [D]elete  [E]xport  [B]ack               ║
╚══════════════════════════════════════════════════════════╝
```

### Gateway Configuration

The gateway is configured via `~/.openclaw/config/gateway.yml`:

```yaml
# gateway.yml - Gateway Configuration

server:
  port: 3000
  host: "0.0.0.0"
  
security:
  cors_enabled: true
  allowed_origins:
    - "http://localhost:*"
  rate_limit:
    enabled: true
    max_requests: 100
    window_seconds: 60

logging:
  level: "info"        # debug, info, warn, error
  file: "~/.openclaw/logs/gateway.log"
  max_size: "50MB"
  rotation: 7          # days

sessions:
  max_active: 50
  timeout_minutes: 30
  persist: true

performance:
  workers: 4           # Number of worker threads
  queue_size: 1000
  response_timeout: 30 # seconds
```

### Gateway CLI Commands

```bash
# Check gateway status
openclaw gateway status

# View gateway logs
openclaw gateway logs

# View live log stream
openclaw gateway logs --follow

# Restart the gateway
openclaw gateway restart

# Stop the gateway
openclaw gateway stop

# View gateway configuration
openclaw gateway config

# Test gateway connectivity
openclaw gateway ping
```

### WebChat Interface

The built-in WebChat channel provides a local web interface:

```bash
# Open WebChat in your browser
openclaw webchat
```

This opens `http://localhost:3000/chat` in your default browser, giving you a simple chat interface to interact with your agent.

### Monitoring and Health

Check system health:

```bash
# Quick health check
openclaw health

# Detailed system info
openclaw info

# Resource usage
openclaw stats
```

Example output:

```
OpenClaw Health Check
=====================
Gateway:     ● Running (port 3000)
Daemon:      ● Active (PID 12345)
Model:       Claude 3.5 Sonnet
Memory:      245 MB / 512 MB
CPU:         2.3%
Sessions:    3 active
Channels:    2 connected
Skills:      12 loaded
Uptime:      2 days, 14 hours
```

### Remote Access with Tailscale

To access your OpenClaw agent from anywhere:

```bash
# Install Tailscale (if not already installed)
# Visit: https://tailscale.com/download

# Enable remote access
openclaw config remote --enable

# Show your Tailscale access URL
openclaw remote url
```

This lets you interact with your agent from any device on your Tailscale network.

---

## اردو

### گیٹ وے کیا ہے؟

**گیٹ وے** OpenClaw کا دل ہے — یہ کنٹرول پلین ہے جو سب کچھ منظم کرتا ہے:

- **سیشنز** — تمام چینلز پر فعال گفتگو
- **چینلز** — منسلک میسجنگ پلیٹ فارمز
- **ٹولز** — دستیاب صلاحیتیں اور سکلز
- **ایونٹ روٹنگ** — پیغامات کو صحیح ہینڈلر تک پہنچانا

گیٹ وے کو اپنے AI ایجنٹ کے لیے ائیر ٹریفک کنٹرولر سمجھیں: ہر چینل سے ہر پیغام اس سے گزرتا ہے، پروسیس ہوتا ہے، اور ذہین جواب حاصل کرتا ہے۔

### گیٹ وے شروع کرنا

```bash
# گیٹ وے شروع کریں
openclaw gateway start

# تفصیلی لاگنگ کے ساتھ شروع کریں
openclaw gateway start --verbose

# حسب ضرورت پورٹ پر شروع کریں
openclaw gateway start --port 4000
```

### ٹرمینل UI (TUI) ڈیش بورڈ

OpenClaw روایتی ویب ڈیش بورڈ کے بجائے **ٹرمینل UI** استعمال کرتا ہے۔ یہ ایک جان بوجھ کر ڈیزائن کا انتخاب ہے — یہ تیز تر، زیادہ محفوظ ہے، اور براؤزر کی ضرورت نہیں۔

ڈیش بورڈ شروع کریں:

```bash
openclaw dashboard
```

### ڈیش بورڈ نیویگیشن

TUI ڈیش بورڈ میں کی بورڈ شارٹ کٹس سے نیویگیٹ کریں:

| کلید | عمل |
|------|------|
| `S` | فعال سیشنز دیکھیں |
| `C` | چینلز کا انتظام |
| `K` | انسٹال شدہ سکلز براؤز کریں |
| `L` | لائیو لاگز دیکھیں |
| `T` | ٹولز کنفیگریشن کھولیں |
| `M` | ماڈل سیٹنگز |
| `Q` | ڈیش بورڈ بند کریں (ایجنٹ چلتا رہتا ہے) |

### سیشنز ویو

تمام فعال گفتگو دیکھنے کے لیے `S` دبائیں۔ آپ ہر سیشن کی ID، چینل، صارف، آخری پیغام اور پیغامات کی تعداد دیکھ سکتے ہیں۔

### گیٹ وے کنفیگریشن

گیٹ وے `~/.openclaw/config/gateway.yml` کے ذریعے ترتیب دیا جاتا ہے۔ اس میں آپ سرور پورٹ، سیکیورٹی سیٹنگز، لاگنگ، سیشنز اور پرفارمنس کنفیگر کر سکتے ہیں۔

### گیٹ وے CLI کمانڈز

```bash
# گیٹ وے اسٹیٹس چیک کریں
openclaw gateway status

# گیٹ وے لاگز دیکھیں
openclaw gateway logs

# لائیو لاگ سٹریم دیکھیں
openclaw gateway logs --follow

# گیٹ وے ری اسٹارٹ کریں
openclaw gateway restart

# گیٹ وے بند کریں
openclaw gateway stop
```

### WebChat انٹرفیس

بلٹ ان WebChat چینل ایک مقامی ویب انٹرفیس فراہم کرتا ہے:

```bash
# اپنے براؤزر میں WebChat کھولیں
openclaw webchat
```

یہ آپ کے ڈیفالٹ براؤزر میں `http://localhost:3000/chat` کھولتا ہے، جو آپ کو اپنے ایجنٹ کے ساتھ بات چیت کا ایک سادہ انٹرفیس دیتا ہے۔

### نگرانی اور صحت

سسٹم کی صحت چیک کریں:

```bash
# فوری صحت کی جانچ
openclaw health

# تفصیلی سسٹم معلومات
openclaw info

# وسائل کا استعمال
openclaw stats
```

### Tailscale کے ساتھ ریموٹ رسائی

اپنے OpenClaw ایجنٹ تک کہیں سے بھی رسائی کے لیے:

```bash
# ریموٹ رسائی فعال کریں
openclaw config remote --enable

# اپنا Tailscale رسائی URL دکھائیں
openclaw remote url
```

یہ آپ کو اپنے Tailscale نیٹ ورک پر کسی بھی ڈیوائس سے اپنے ایجنٹ کے ساتھ بات چیت کرنے دیتا ہے۔

---

[← Previous: Setup Wizard](chapter-03-setup-wizard.md) | [Next: Channels Setup →](chapter-05-channels-setup.md)
