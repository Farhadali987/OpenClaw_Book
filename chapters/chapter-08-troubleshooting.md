# Chapter 8: Troubleshooting

---

## English

### Overview

This chapter covers common issues you may encounter with OpenClaw and how to resolve them. Issues are organized by category for quick reference.

---

### Installation Issues

#### Problem: `npm install -g openclaw` fails with permission error

**Error:**
```
EACCES: permission denied, access '/usr/local/lib/node_modules'
```

**Solution:**

```bash
# Option 1: Use npx (no global install needed)
npx openclaw@latest

# Option 2: Fix npm permissions (Linux/macOS)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Option 3: On Windows, run as Administrator
# Right-click PowerShell → "Run as Administrator"
npm install -g openclaw@latest
```

---

#### Problem: Node.js version too old

**Error:**
```
Error: OpenClaw requires Node.js v22.16 or later. Current: v18.17.0
```

**Solution:**

```bash
# Check current version
node --version

# Update using nvm (Node Version Manager)
nvm install 22
nvm use 22

# Or download directly from https://nodejs.org
```

---

#### Problem: Docker installation fails

**Error:**
```
Cannot connect to the Docker daemon. Is the docker daemon running?
```

**Solution:**

```bash
# Windows: Make sure Docker Desktop is running
# Open Docker Desktop from Start Menu

# Verify Docker is running
docker info

# If Docker Desktop won't start, try:
# 1. Enable virtualization in BIOS
# 2. Enable WSL2: wsl --install
# 3. Restart Docker Desktop
```

---

### Gateway Issues

#### Problem: Gateway won't start

**Error:**
```
Error: Port 3000 is already in use
```

**Solution:**

```bash
# Find what's using port 3000
# Windows:
netstat -ano | findstr :3000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or start on a different port
openclaw gateway start --port 4000
```

---

#### Problem: Gateway crashes on startup

**Solution:**

```bash
# Check logs for details
openclaw gateway logs

# Reset gateway configuration
openclaw gateway reset

# Start with debug logging
openclaw gateway start --verbose --log-level debug
```

---

### Channel Issues

#### Problem: Telegram bot not responding

**Possible Causes & Solutions:**

1. **Invalid token:**
   ```bash
   # Verify your token
   openclaw channel test telegram
   
   # Re-enter token
   openclaw channel config telegram
   ```

2. **Bot not started:**
   ```bash
   # Make sure the gateway is running
   openclaw gateway status
   
   # Restart the channel
   openclaw channel restart telegram
   ```

3. **Webhook conflict:**
   ```bash
   # Clear existing webhooks
   openclaw channel reset telegram
   ```

---

#### Problem: WhatsApp messages not being received

**Solution:**

```bash
# Check WhatsApp channel status
openclaw channel status whatsapp

# Verify API connectivity
openclaw channel test whatsapp

# Check logs for errors
openclaw gateway logs --filter whatsapp

# Common fix: Restart the channel
openclaw channel restart whatsapp
```

---

#### Problem: Slack bot not appearing in channels

**Solution:**

1. Make sure the bot is invited to the channel:
   ```
   /invite @YourBotName
   ```

2. Check bot permissions in Slack App settings:
   - `channels:history`
   - `channels:read`
   - `chat:write`
   - `users:read`

3. Reinstall the Slack app to your workspace

---

### AI Model Issues

#### Problem: API key invalid or expired

**Error:**
```
Error: Authentication failed. Invalid API key.
```

**Solution:**

```bash
# Update your API key
openclaw config model

# Or edit directly
openclaw edit models.yml
```

---

#### Problem: Model responses are slow

**Possible Causes & Solutions:**

1. **Network latency:**
   ```bash
   # Test API connectivity
   openclaw health
   ```

2. **Model overloaded:**
   ```bash
   # Switch to a faster model temporarily
   openclaw chat --model claude-haiku-4-5
   ```

3. **Too much context:**
   ```bash
   # Clear conversation history
   openclaw history clear
   ```

---

#### Problem: Model gives incorrect or irrelevant answers

**Solution:**

1. Review your `AGENTS.md` — make sure rules are clear and specific
2. Check your knowledge base for outdated information
3. Reduce instruction complexity — simpler rules often work better
4. Try a different model:
   ```bash
   openclaw chat --model claude-sonnet-4-6
   ```

---

### Performance Issues

#### Problem: High memory usage

**Solution:**

```bash
# Check resource usage
openclaw stats

# Reduce worker count
# Edit gateway.yml:
# performance:
#   workers: 2

# Restart gateway
openclaw gateway restart

# Clear old session data
openclaw sessions clear --older-than 7d
```

---

#### Problem: Slow response times

**Solution:**

```bash
# 1. Check system resources
openclaw stats

# 2. Reduce active skills (disable unused ones)
openclaw skills disable news
openclaw skills disable voice-transcribe

# 3. Optimize model settings in models.yml
# max_tokens: 1000 (lower = faster)
# temperature: 0.7

# 4. Enable response caching
# Edit gateway.yml:
# cache:
#   enabled: true
#   ttl: 300
```

---

### Data Issues

#### Problem: Lost conversation history

**Solution:**

```bash
# Check if backups exist
ls ~/.openclaw/data/backups/

# Restore from backup
openclaw backup restore --latest

# Enable automatic backups
openclaw config backup --enable --interval daily
```

---

#### Problem: Workspace corrupted

**Solution:**

```bash
# Verify workspace integrity
openclaw workspace verify

# Reset workspace (preserves your config files)
openclaw workspace repair

# Nuclear option: full reset (backs up first)
openclaw workspace reset --backup
```

---

### General Debugging Steps

When you encounter any issue, follow these steps:

```bash
# Step 1: Check overall health
openclaw health

# Step 2: Check logs
openclaw gateway logs --tail 50

# Step 3: Check specific component
openclaw gateway status
openclaw channel list
openclaw skills list

# Step 4: Enable debug mode
openclaw gateway start --log-level debug

# Step 5: Check for updates
openclaw --version
npm update -g openclaw
```

### Getting Help

If none of the above solutions work:

1. **GitHub Issues:** Search existing issues or create a new one on the OpenClaw GitHub repository
2. **Community Discord:** Join the OpenClaw Discord server for real-time help
3. **Documentation:** Check the official OpenClaw documentation
4. **Stack Overflow:** Search with the tag `openclaw`

---

## اردو

### جائزہ

یہ باب OpenClaw کے ساتھ عام مسائل اور ان کے حل شامل ہیں۔

---

### انسٹالیشن کے مسائل

#### مسئلہ: npm اجازت کی غلطی

```bash
# حل 1: npx استعمال کریں
npx openclaw@latest

# حل 2: Windows پر بطور ایڈمنسٹریٹر چلائیں
# PowerShell پر دایاں کلک → "Run as Administrator"
npm install -g openclaw@latest
```

#### مسئلہ: Node.js ورژن پرانا ہے

```bash
# موجودہ ورژن چیک کریں
node --version

# nvm کے ذریعے اپ ڈیٹ کریں
nvm install 22
nvm use 22
```

---

### گیٹ وے کے مسائل

#### مسئلہ: گیٹ وے شروع نہیں ہوتا

```bash
# پورٹ 3000 کون استعمال کر رہا ہے چیک کریں
netstat -ano | findstr :3000

# مختلف پورٹ پر شروع کریں
openclaw gateway start --port 4000
```

#### مسئلہ: گیٹ وے کریش ہو جاتا ہے

```bash
# تفصیلات کے لیے لاگز چیک کریں
openclaw gateway logs

# گیٹ وے ترتیب ری سیٹ کریں
openclaw gateway reset

# ڈیبگ لاگنگ کے ساتھ شروع کریں
openclaw gateway start --verbose --log-level debug
```

---

### چینل کے مسائل

#### مسئلہ: Telegram بوٹ جواب نہیں دیتا

1. ٹوکن کی تصدیق کریں: `openclaw channel test telegram`
2. گیٹ وے چل رہا ہے چیک کریں: `openclaw gateway status`
3. چینل ری اسٹارٹ کریں: `openclaw channel restart telegram`

#### مسئلہ: WhatsApp پیغامات نہیں مل رہے

```bash
# WhatsApp چینل اسٹیٹس چیک کریں
openclaw channel status whatsapp

# API کنیکٹوٹی تصدیق کریں
openclaw channel test whatsapp

# چینل ری اسٹارٹ کریں
openclaw channel restart whatsapp
```

---

### AI ماڈل کے مسائل

#### مسئلہ: API کلید غلط ہے

```bash
# اپنی API کلید اپ ڈیٹ کریں
openclaw config model
```

#### مسئلہ: ماڈل کے جوابات سست ہیں

1. نیٹ ورک چیک کریں: `openclaw health`
2. تیز ماڈل پر سوئچ کریں: `openclaw chat --model claude-haiku-4-5`
3. گفتگو کی تاریخ صاف کریں: `openclaw history clear`

---

### عام ڈیبگنگ مراحل

جب بھی کوئی مسئلہ ہو، ان مراحل پر عمل کریں:

```bash
# مرحلہ 1: مجموعی صحت چیک کریں
openclaw health

# مرحلہ 2: لاگز چیک کریں
openclaw gateway logs --tail 50

# مرحلہ 3: مخصوص جزو چیک کریں
openclaw gateway status
openclaw channel list

# مرحلہ 4: ڈیبگ موڈ فعال کریں
openclaw gateway start --log-level debug

# مرحلہ 5: اپ ڈیٹس چیک کریں
npm update -g openclaw
```

### مدد حاصل کرنا

اگر اوپر دیے گئے حل کام نہیں کرتے:

1. **GitHub Issues** — OpenClaw GitHub ریپوزٹری پر مسئلہ بنائیں
2. **Community Discord** — ریئل ٹائم مدد کے لیے OpenClaw Discord سرور شامل ہوں
3. **دستاویزات** — آفیشل OpenClaw دستاویزات چیک کریں
4. **Stack Overflow** — `openclaw` ٹیگ سے تلاش کریں

---

[← Previous: Practical Examples](chapter-07-practical-examples.md) | [Next: Best Practices →](chapter-09-best-practices.md)
