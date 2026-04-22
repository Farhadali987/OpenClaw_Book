# Chapter 9: Best Practices

---

## English

### Overview

This chapter covers security, performance, and operational best practices for running OpenClaw in production-quality environments.

---

### Security Best Practices

#### 1. Protect Your API Keys

```bash
# NEVER store API keys in AGENTS.md or SOUL.md
# NEVER commit API keys to git

# Use environment variables instead
export ANTHROPIC_API_KEY=sk-ant-api03-xxxx
export OPENAI_API_KEY=sk-xxxx

# Or use the secure config store
openclaw config set-secret ANTHROPIC_API_KEY
```

**Create a `.gitignore` if sharing your workspace:**

```
# .gitignore for OpenClaw workspace
~/.openclaw/config/models.yml
~/.openclaw/config/*.secret
~/.openclaw/data/
~/.openclaw/logs/
```

#### 2. Limit Agent Permissions

Follow the **principle of least privilege**:

```markdown
# TOOLS.md — Minimal Permissions

## Enabled Tools
- web_search: Read-only internet access
- file_read: Read files only (no write)
- notes_create: Create notes only

## Disabled Tools
- file_write: DISABLED
- code_execute: DISABLED
- email_send: DISABLED
```

Only enable tools your agent actually needs.

#### 3. Use Sandboxed Execution

Always run code in a sandbox:

```yaml
# gateway.yml
execution:
  sandbox: true
  backend: "docker"      # docker, ssh, or openshell
  timeout: 30            # seconds
  memory_limit: "256MB"
  network: false         # disable network in sandbox
```

#### 4. Enable Rate Limiting

Prevent abuse and runaway costs:

```yaml
# gateway.yml
security:
  rate_limit:
    enabled: true
    max_requests: 100
    window_seconds: 60
  max_tokens_per_request: 4000
  max_daily_tokens: 100000
```

#### 5. Audit Logging

Keep track of all agent actions:

```yaml
# gateway.yml
logging:
  level: "info"
  audit:
    enabled: true
    log_prompts: true
    log_responses: true
    log_tool_usage: true
    retention_days: 30
```

#### 6. Secure Remote Access

If using Tailscale or exposing your agent:

```yaml
# gateway.yml
security:
  cors_enabled: true
  allowed_origins:
    - "https://your-domain.com"
  authentication:
    enabled: true
    method: "api_key"     # api_key, oauth, basic
  tls:
    enabled: true
    cert: "/path/to/cert.pem"
    key: "/path/to/key.pem"
```

---

### Performance Best Practices

#### 1. Choose the Right Model

| Use Case | Recommended Model | Why |
|----------|------------------|-----|
| Quick answers | Claude Haiku | Fast, cheap |
| General tasks | Claude Sonnet | Good balance |
| Complex reasoning | Claude Opus | Most capable |
| Offline use | Llama 3 (Ollama) | No API costs |
| Budget-conscious | GPT-4o-mini | Low cost |

```bash
# Set default model
openclaw config model --set claude-sonnet-4-6

# Use different models per task
openclaw chat --model claude-haiku-4-5 "Quick question: what time is it in Tokyo?"
openclaw chat --model claude-opus-4-6 "Analyze this complex dataset..."
```

#### 2. Optimize Token Usage

```markdown
# AGENTS.md — Token Optimization Rules

## Response Style
- Be concise. Aim for under 200 words per response.
- Use bullet points instead of paragraphs.
- Don't repeat the question in your answer.
- Skip pleasantries in multi-message conversations.
```

#### 3. Use Caching

```yaml
# gateway.yml
cache:
  enabled: true
  ttl: 300              # seconds
  max_entries: 1000
  cache_tool_results: true
  cache_web_searches: true
```

#### 4. Manage Conversation Length

Long conversations use more tokens:

```yaml
# gateway.yml
sessions:
  max_messages: 50       # Auto-summarize after 50 messages
  summarize_after: 30    # Compress older messages
  context_window: 8000   # Max tokens in context
```

#### 5. Minimize Skill Overhead

Only load skills you actively use:

```bash
# Disable unused skills
openclaw skills disable voice-transcribe
openclaw skills disable video-editor

# List active skills
openclaw skills list --active
```

---

### Operational Best Practices

#### 1. Regular Backups

```bash
# Enable automatic backups
openclaw config backup --enable --interval daily

# Manual backup
openclaw backup create

# Backup to specific location
openclaw backup create --output ~/backups/openclaw-backup.tar.gz

# Restore from backup
openclaw backup restore --file ~/backups/openclaw-backup.tar.gz
```

#### 2. Monitor Health

```bash
# Set up health checks
openclaw health --watch

# Create a monitoring schedule
openclaw schedule create \
  --name "health-check" \
  --cron "*/30 * * * *" \
  --command "Run health check and alert if any issues"
```

#### 3. Keep OpenClaw Updated

```bash
# Check for updates
openclaw update check

# Update to latest
npm update -g openclaw

# Check changelog
openclaw changelog
```

#### 4. Use Version Control for Configurations

```bash
# Initialize git in your workspace
cd ~/.openclaw/workspace
git init
git add AGENTS.md SOUL.md TOOLS.md
git commit -m "Initial agent configuration"

# Now you can track changes
git log --oneline
git diff
```

#### 5. Test Before Deploying Changes

```bash
# Test agent configuration changes
openclaw test --config AGENTS.md

# Run a simulation
openclaw simulate "What happens if a user asks about pricing?"

# Dry-run channel changes
openclaw channel test telegram --dry-run
```

---

### Writing Good Agent Instructions

#### DO:

```markdown
# Good AGENTS.md examples

## Be specific
- Answer pricing questions using data from pricing.md only
- Respond in the same language the user writes in
- If a question is about billing, escalate to human support

## Set clear boundaries
- Never share customer data between conversations
- Never make promises about delivery dates
- Always confirm before taking actions that cost money
```

#### DON'T:

```markdown
# Bad AGENTS.md examples

## Too vague
- Be helpful (How? In what way?)
- Answer questions (What kind? Using what data?)
- Be smart (Not actionable)

## Too rigid
- Always respond in exactly 3 sentences (Unrealistic)
- Never use more than 50 words (Too restrictive)
```

---

### Cost Management

#### Track Your Usage

```bash
# View token usage
openclaw usage --today
openclaw usage --this-month
openclaw usage --breakdown-by-model

# Set spending alerts
openclaw config budget --daily-limit 5.00 --currency USD
openclaw config budget --monthly-limit 100.00
```

#### Reduce Costs

1. Use cheaper models for simple tasks (Haiku for quick answers)
2. Enable response caching
3. Set token limits per request
4. Use local models (Ollama) for development/testing
5. Compress conversation history

---

## اردو

### جائزہ

یہ باب OpenClaw کو پروڈکشن کوالٹی ماحول میں چلانے کے لیے سیکیورٹی، پرفارمنس اور آپریشنل بہترین طریقوں کا احاطہ کرتا ہے۔

---

### سیکیورٹی کے بہترین طریقے

#### 1. اپنی API کلیدیں محفوظ رکھیں

- API کلیدیں **کبھی بھی** AGENTS.md یا SOUL.md میں نہ رکھیں
- API کلیدیں **کبھی بھی** git میں کمٹ نہ کریں
- ماحولیاتی متغیرات یا محفوظ کنفیگ اسٹور استعمال کریں

```bash
# ماحولیاتی متغیرات استعمال کریں
export ANTHROPIC_API_KEY=sk-ant-api03-xxxx

# یا محفوظ کنفیگ اسٹور
openclaw config set-secret ANTHROPIC_API_KEY
```

#### 2. ایجنٹ کی اجازتیں محدود کریں

**کم سے کم استحقاق کے اصول** پر عمل کریں۔ صرف وہ ٹولز فعال کریں جو آپ کے ایجنٹ کو واقعی ضرورت ہے۔

#### 3. سینڈ باکسڈ ایگزیکیوشن استعمال کریں

ہمیشہ کوڈ سینڈ باکس میں چلائیں۔ Docker بیک اینڈ تجویز کیا جاتا ہے۔

#### 4. شرح حد فعال کریں

غلط استعمال اور بے قابو اخراجات کو روکیں:

```yaml
security:
  rate_limit:
    enabled: true
    max_requests: 100
    window_seconds: 60
```

#### 5. آڈٹ لاگنگ

تمام ایجنٹ اعمال کا ریکارڈ رکھیں۔

#### 6. ریموٹ رسائی محفوظ بنائیں

اگر آپ Tailscale استعمال کر رہے ہیں یا اپنا ایجنٹ ظاہر کر رہے ہیں تو تصدیق اور TLS فعال کریں۔

---

### پرفارمنس کے بہترین طریقے

#### 1. صحیح ماڈل منتخب کریں

| استعمال | تجویز کردہ ماڈل | وجہ |
|---------|-----------------|-----|
| فوری جوابات | Claude Haiku | تیز، سستا |
| عام کام | Claude Sonnet | اچھا توازن |
| پیچیدہ استدلال | Claude Opus | سب سے قابل |
| آف لائن | Llama 3 (Ollama) | کوئی API اخراجات نہیں |

#### 2. ٹوکن کا استعمال بہتر بنائیں

ایجنٹ کو مختصر، نقطے پر جوابات دینے کی ہدایت دیں۔

#### 3. کیشنگ استعمال کریں

بار بار پوچھے جانے والے سوالات کے لیے جوابات کیش کریں۔

#### 4. گفتگو کی لمبائی منظم کریں

لمبی گفتگو زیادہ ٹوکنز استعمال کرتی ہے۔ پرانے پیغامات کا خلاصہ خود بخود ہونے دیں۔

---

### آپریشنل بہترین طریقے

#### 1. باقاعدہ بیک اپ

```bash
# خودکار بیک اپ فعال کریں
openclaw config backup --enable --interval daily

# دستی بیک اپ
openclaw backup create
```

#### 2. صحت کی نگرانی

```bash
# صحت کی جانچ سیٹ اپ کریں
openclaw health --watch
```

#### 3. OpenClaw اپ ڈیٹ رکھیں

```bash
# اپ ڈیٹس چیک کریں
openclaw update check

# تازہ ترین میں اپ ڈیٹ
npm update -g openclaw
```

#### 4. ترتیبات کے لیے ورژن کنٹرول استعمال کریں

اپنے ورک اسپیس میں git شروع کریں تاکہ ایجنٹ کنفیگریشن میں تبدیلیوں کا ریکارڈ رہے۔

#### 5. تبدیلیاں لاگو کرنے سے پہلے ٹیسٹ کریں

```bash
# ایجنٹ کنفیگریشن تبدیلیاں ٹیسٹ کریں
openclaw test --config AGENTS.md

# سمولیشن چلائیں
openclaw simulate "کیا ہوگا اگر صارف قیمت کے بارے میں پوچھے؟"
```

---

### لاگت کا انتظام

#### اپنا استعمال ٹریک کریں

```bash
# ٹوکن استعمال دیکھیں
openclaw usage --today
openclaw usage --this-month

# اخراجات کی حد مقرر کریں
openclaw config budget --daily-limit 5.00 --currency USD
```

#### اخراجات کم کریں

1. سادہ کاموں کے لیے سستے ماڈلز استعمال کریں
2. جوابات کیشنگ فعال کریں
3. فی درخواست ٹوکن حد مقرر کریں
4. ترقی/ٹیسٹنگ کے لیے لوکل ماڈلز استعمال کریں
5. گفتگو کی تاریخ کمپریس کریں

---

[← Previous: Troubleshooting](chapter-08-troubleshooting.md) | [Next: Conclusion →](chapter-10-conclusion.md)
