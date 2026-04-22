# Chapter 5: Channels Setup

---

## English

### What are Channels?

Channels are the messaging platforms that connect to your OpenClaw agent. One of OpenClaw's most powerful features is its ability to unify **20+ messaging platforms** into a single AI-powered inbox. You talk to the same agent from any platform.

### Supported Channels

| Channel | Type | Setup Difficulty |
|---------|------|-----------------|
| WebChat | Built-in | None (always on) |
| WhatsApp | Messaging | Medium |
| Telegram | Messaging | Easy |
| Slack | Workspace | Easy |
| Discord | Community | Easy |
| Signal | Messaging | Medium |
| iMessage | Messaging | Hard (macOS only, via BlueBubbles) |
| Google Chat | Workspace | Medium |
| Microsoft Teams | Workspace | Medium |
| IRC | Chat | Easy |
| Matrix | Decentralized | Easy |
| LINE | Messaging | Medium |
| Mattermost | Workspace | Easy |
| Nextcloud Talk | Workspace | Easy |
| Nostr | Decentralized | Easy |
| Synology Chat | Workspace | Easy |
| Tlon | Community | Easy |
| Twitch | Streaming | Easy |
| Feishu | Workspace | Medium |
| Zalo | Messaging | Medium |
| WeChat | Messaging | Hard |
| QQ | Messaging | Hard |

### General Channel Setup

All channels follow a similar pattern:

```bash
# Enable a channel
openclaw channel add <channel-name>

# Configure a channel
openclaw channel config <channel-name>

# Test a channel connection
openclaw channel test <channel-name>

# Disable a channel
openclaw channel remove <channel-name>

# List all channels
openclaw channel list
```

### Setting Up Telegram

Telegram is one of the easiest channels to set up.

**Step 1:** Create a bot via BotFather

1. Open Telegram and search for `@BotFather`
2. Send `/newbot`
3. Follow the prompts to name your bot
4. Copy the **API token** provided

**Step 2:** Add the Telegram channel

```bash
openclaw channel add telegram
```

**Step 3:** Enter your bot token when prompted

```
? Enter your Telegram Bot Token: 1234567890:ABCdefGHIjklMNOpqrSTUvwxYZ
```

**Step 4:** Test the connection

```bash
openclaw channel test telegram
```

**Step 5:** Start chatting! Open Telegram and send a message to your bot.

### Setting Up WhatsApp

WhatsApp requires the WhatsApp Business API or a bridge service.

**Step 1:** Add the WhatsApp channel

```bash
openclaw channel add whatsapp
```

**Step 2:** Choose your connection method

```
? WhatsApp connection method:
  > WhatsApp Business API (recommended)
    WhatsApp Web Bridge
    Baileys (unofficial)
```

**Step 3:** For WhatsApp Business API:

```
? Enter your WhatsApp Business API URL: https://your-wa-api.example.com
? Enter your API key: your-api-key-here
? Enter your phone number ID: 1234567890
```

**Step 4:** Verify the connection

```bash
openclaw channel test whatsapp
```

### Setting Up Slack

**Step 1:** Create a Slack App

1. Go to `api.slack.com/apps`
2. Click "Create New App"
3. Choose "From Manifest"
4. Select your workspace

**Step 2:** Add the Slack channel

```bash
openclaw channel add slack
```

**Step 3:** Enter credentials

```
? Enter your Slack Bot Token (xoxb-...): xoxb-your-token-here
? Enter your Slack App Token (xapp-...): xapp-your-token-here
? Enter your Signing Secret: your-signing-secret
```

**Step 4:** Test and invite the bot to channels

```bash
openclaw channel test slack
```

Then in Slack, invite the bot: `/invite @YourBotName`

### Setting Up Discord

**Step 1:** Create a Discord Application

1. Go to `discord.com/developers/applications`
2. Click "New Application"
3. Go to "Bot" section and create a bot
4. Copy the **Bot Token**
5. Under "Privileged Gateway Intents," enable:
   - Message Content Intent
   - Server Members Intent

**Step 2:** Add the Discord channel

```bash
openclaw channel add discord
```

**Step 3:** Enter your bot token

```
? Enter your Discord Bot Token: MTIzNDU2Nzg5MDEy...
```

**Step 4:** Generate an invite link and add the bot to your server

```bash
openclaw channel invite discord
# Opens a browser with the OAuth2 invite URL
```

**Step 5:** Test

```bash
openclaw channel test discord
```

### Channel Configuration File

All channel settings are stored in `~/.openclaw/config/channels.yml`:

```yaml
# channels.yml - Channel Configuration

channels:
  webchat:
    enabled: true
    port: 3000
    
  telegram:
    enabled: true
    token: "1234567890:ABCdefGHIjklMNOpqrSTUvwxYZ"
    
  whatsapp:
    enabled: true
    method: "business_api"
    api_url: "https://your-wa-api.example.com"
    api_key: "your-api-key"
    phone_id: "1234567890"
    
  slack:
    enabled: true
    bot_token: "xoxb-your-token"
    app_token: "xapp-your-token"
    signing_secret: "your-secret"
    
  discord:
    enabled: false
    bot_token: "your-discord-token"

# Global channel settings
settings:
  default_language: "en"
  auto_reply: true
  typing_indicator: true
  max_message_length: 4096
  rate_limit:
    messages_per_minute: 30
```

### Multi-Channel Routing

You can configure different behaviors per channel:

```yaml
# In AGENTS.md
## Channel-Specific Rules

When responding on Telegram:
- Keep messages short (under 300 chars)
- Use inline keyboards for options

When responding on Slack:
- Use Block Kit formatting
- Add emoji reactions to acknowledge messages

When responding on WhatsApp:
- Use WhatsApp template messages for important notifications
- Include media (images, documents) when relevant
```

### Managing Channels

```bash
# View all channel statuses
openclaw channel list

# View detailed stats for a channel
openclaw channel stats telegram

# Pause a channel (stop receiving messages)
openclaw channel pause whatsapp

# Resume a paused channel
openclaw channel resume whatsapp

# View recent messages from a channel
openclaw channel messages telegram --limit 20
```

---

## اردو

### چینلز کیا ہیں؟

چینلز وہ میسجنگ پلیٹ فارمز ہیں جو آپ کے OpenClaw ایجنٹ سے جڑتے ہیں۔ OpenClaw کی سب سے طاقتور خصوصیات میں سے ایک **20 سے زیادہ میسجنگ پلیٹ فارمز** کو ایک AI سے چلنے والے ان باکس میں متحد کرنے کی صلاحیت ہے۔ آپ کسی بھی پلیٹ فارم سے ایک ہی ایجنٹ سے بات کرتے ہیں۔

### معاون چینلز

OpenClaw 20 سے زیادہ چینلز کو سپورٹ کرتا ہے بشمول:

- **WebChat** — بلٹ ان (ہمیشہ فعال)
- **WhatsApp** — میسجنگ
- **Telegram** — میسجنگ (سب سے آسان سیٹ اپ)
- **Slack** — ورک اسپیس
- **Discord** — کمیونٹی
- **Signal** — میسجنگ
- **Microsoft Teams** — ورک اسپیس
- **Google Chat** — ورک اسپیس
- اور بہت سے اور...

### عام چینل سیٹ اپ

تمام چینلز ایک جیسے پیٹرن پر عمل کرتے ہیں:

```bash
# چینل شامل کریں
openclaw channel add <channel-name>

# چینل ترتیب دیں
openclaw channel config <channel-name>

# چینل کنکشن ٹیسٹ کریں
openclaw channel test <channel-name>

# چینل ہٹائیں
openclaw channel remove <channel-name>

# تمام چینلز کی فہرست
openclaw channel list
```

### Telegram سیٹ اپ

Telegram سب سے آسان چینلز میں سے ایک ہے۔

**مرحلہ 1:** BotFather کے ذریعے بوٹ بنائیں

1. Telegram کھولیں اور `@BotFather` تلاش کریں
2. `/newbot` بھیجیں
3. اپنے بوٹ کا نام رکھنے کے لیے اشارات پر عمل کریں
4. فراہم کردہ **API ٹوکن** کاپی کریں

**مرحلہ 2:** Telegram چینل شامل کریں

```bash
openclaw channel add telegram
```

**مرحلہ 3:** پوچھے جانے پر اپنا بوٹ ٹوکن درج کریں

**مرحلہ 4:** کنکشن ٹیسٹ کریں

```bash
openclaw channel test telegram
```

### WhatsApp سیٹ اپ

WhatsApp کو WhatsApp Business API یا برج سروس کی ضرورت ہے۔

```bash
openclaw channel add whatsapp
```

کنکشن کا طریقہ منتخب کریں:
- **WhatsApp Business API** (تجویز کردہ)
- WhatsApp Web Bridge
- Baileys (غیر سرکاری)

### Slack سیٹ اپ

1. `api.slack.com/apps` پر Slack App بنائیں
2. "From Manifest" سے نئی ایپ بنائیں
3. OpenClaw میں شامل کریں:

```bash
openclaw channel add slack
```

4. اسناد درج کریں (Bot Token، App Token، Signing Secret)

### Discord سیٹ اپ

1. `discord.com/developers/applications` پر Discord Application بنائیں
2. بوٹ سیکشن میں بوٹ بنائیں
3. Privileged Gateway Intents فعال کریں
4. OpenClaw میں شامل کریں:

```bash
openclaw channel add discord
```

### چینل کنفیگریشن فائل

تمام چینل سیٹنگز `~/.openclaw/config/channels.yml` میں محفوظ ہیں۔ آپ اس فائل میں ہر چینل کی ترتیبات اور عالمی سیٹنگز جیسے ڈیفالٹ زبان، آٹو جواب، اور شرح حد ترتیب دے سکتے ہیں۔

### ملٹی چینل روٹنگ

آپ ہر چینل کے لیے مختلف رویے ترتیب دے سکتے ہیں۔ مثال کے طور پر:
- Telegram پر مختصر پیغامات
- Slack پر Block Kit فارمیٹنگ
- WhatsApp پر ٹیمپلیٹ پیغامات

### چینلز کا انتظام

```bash
# تمام چینلز کی حالت دیکھیں
openclaw channel list

# چینل کے تفصیلی اعداد و شمار
openclaw channel stats telegram

# چینل روکیں
openclaw channel pause whatsapp

# روکا ہوا چینل دوبارہ شروع کریں
openclaw channel resume whatsapp
```

---

[← Previous: Gateway & Dashboard](chapter-04-gateway-dashboard.md) | [Next: AI Agent Basics →](chapter-06-ai-agent-basics.md)
