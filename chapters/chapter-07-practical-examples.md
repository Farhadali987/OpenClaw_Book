# Chapter 7: Practical Examples

---

## English

### Overview

This chapter walks through real-world use cases showing how to build practical AI automations with OpenClaw. Each example includes the configuration, skills needed, and step-by-step instructions.

---

### Example 1: Personal Email Assistant

**Goal:** An agent that reads, summarizes, and drafts replies to your emails.

**Skills Needed:**
```bash
openclaw skills install email
openclaw skills install summarizer
```

**AGENTS.md Configuration:**

```markdown
## Email Assistant Rules
1. Check email every 15 minutes
2. Summarize new emails in 2-3 sentences
3. Flag urgent emails (containing "urgent", "ASAP", "deadline")
4. Draft replies for routine emails (meeting confirmations, acknowledgments)
5. Never send replies without my explicit approval
```

**Usage:**

```bash
# Check and summarize new emails
openclaw chat "Check my emails and summarize what's new"

# Draft a reply
openclaw chat "Draft a reply to the email from Ahmed about the project deadline"

# Send approved reply
openclaw chat "Send that reply"
```

**Example Conversation:**

```
You: Check my emails
Agent: You have 5 new emails:

1. [URGENT] Ahmed Khan - Project deadline moved to Friday
   Summary: The client wants deliverables by Friday instead of next Monday.
   
2. Sarah - Meeting tomorrow at 3pm
   Summary: Confirmation for design review meeting.
   
3. GitHub - PR #234 approved
   Summary: Your pull request was approved and merged.
   
4. Newsletter - Weekly Tech Digest
   Summary: Articles about AI, cloud computing, and React 20.
   
5. HR - Holiday schedule update
   Summary: Office closed on April 25 for public holiday.

Shall I draft replies for any of these?
```

---

### Example 2: Customer Support Bot

**Goal:** An AI agent that handles customer inquiries on WhatsApp and Telegram.

**Skills Needed:**
```bash
openclaw skills install faq-responder
openclaw skills install ticket-creator
openclaw skills install knowledge-base
```

**Setup:**

1. Create a knowledge base:

```bash
# Create a knowledge base directory
mkdir -p ~/.openclaw/workspace/knowledge-base

# Add FAQ documents
cat > ~/.openclaw/workspace/knowledge-base/faq.md << 'EOF'
# Frequently Asked Questions

## Q: What are your business hours?
A: We are open Monday to Friday, 9 AM to 6 PM (PKT).

## Q: How do I track my order?
A: Visit our website and enter your order number in the tracking section.

## Q: What is your return policy?
A: Returns are accepted within 30 days of purchase with original receipt.

## Q: How do I contact support?
A: Email: support@example.com | Phone: +92-XXX-XXXXXXX
EOF
```

2. Configure the agent:

```markdown
# AGENTS.md

## Customer Support Rules
1. Greet customers warmly
2. Answer questions using ONLY the knowledge base
3. If the answer is not in the knowledge base, say: "I'll connect you with a human agent"
4. Create support tickets for unresolved issues
5. Always be polite and professional
6. Support English and Urdu languages
```

3. Enable channels:

```bash
openclaw channel add whatsapp
openclaw channel add telegram
```

**Example Conversation:**

```
Customer (WhatsApp): Hi, what time do you close?
Agent: Assalam-o-Alaikum! We are open Monday to Friday, 
       9 AM to 6 PM (PKT). Is there anything else I can 
       help you with?

Customer: How do I return an item?
Agent: Returns are accepted within 30 days of purchase. 
       Please bring the item with the original receipt to 
       any of our locations. Would you like me to help you 
       with anything else?
```

---

### Example 3: Code Review Assistant

**Goal:** An agent that reviews code, suggests improvements, and runs tests.

**Skills Needed:**
```bash
openclaw skills install code-runner
openclaw skills install git-helper
openclaw skills install code-review
```

**AGENTS.md Configuration:**

```markdown
## Code Review Rules
1. When given code, check for:
   - Security vulnerabilities (SQL injection, XSS, etc.)
   - Performance issues
   - Code style consistency
   - Missing error handling
   - Test coverage gaps
2. Suggest specific fixes with code examples
3. Rate severity: Critical, Warning, Info
4. Always explain WHY something is an issue
```

**Usage:**

```bash
# Review a file
openclaw chat "Review this Python file: ~/projects/app/main.py"

# Review recent git changes
openclaw chat "Review the last 3 commits in ~/projects/app"

# Run tests
openclaw chat "Run the tests in ~/projects/app and report results"
```

**Example Output:**

```
Code Review: main.py
====================

[CRITICAL] Line 23: SQL Injection Vulnerability
  Current:  cursor.execute(f"SELECT * FROM users WHERE id={user_id}")
  Fix:      cursor.execute("SELECT * FROM users WHERE id=?", (user_id,))
  Why:      User input is directly interpolated into SQL query.

[WARNING] Line 45: Missing Error Handling
  Current:  data = json.loads(response.text)
  Fix:      try:
                data = json.loads(response.text)
            except json.JSONDecodeError:
                logger.error("Invalid JSON response")
                return None
  Why:      Response may not always be valid JSON.

[INFO] Line 67: Consider Using Context Manager
  Current:  f = open("config.json")
            config = json.load(f)
            f.close()
  Fix:      with open("config.json") as f:
                config = json.load(f)
  Why:      Context manager ensures file is closed even on errors.

Summary: 1 Critical, 1 Warning, 1 Info
```

---

### Example 4: Daily Briefing Agent

**Goal:** An agent that sends you a morning briefing every day.

**Skills Needed:**
```bash
openclaw skills install web-search
openclaw skills install weather
openclaw skills install calendar
openclaw skills install news
```

**AGENTS.md Configuration:**

```markdown
## Daily Briefing Rules
1. Every morning at 8 AM, compile a briefing
2. Include:
   - Weather forecast for Karachi
   - Today's calendar events
   - Top 5 tech news headlines
   - Any pending reminders
3. Send briefing via Telegram
4. Keep it concise (under 500 words)
```

**Schedule the briefing:**

```bash
# Create a scheduled task
openclaw schedule create \
  --name "morning-briefing" \
  --cron "0 8 * * *" \
  --command "Send me my daily briefing"
```

**Example Briefing:**

```
Good Morning, Farhad! ☀️

📅 Tuesday, April 22, 2026

🌤️ Weather: Karachi - 32°C, Partly Cloudy
   Humidity: 65% | Wind: 12 km/h

📋 Today's Schedule:
  • 10:00 AM - Team standup
  • 2:00 PM - Client meeting (Project Alpha)
  • 4:30 PM - Code review session

📰 Tech Headlines:
  1. OpenClaw reaches 300K GitHub stars
  2. React 20 released with AI components
  3. Pakistan launches AI education initiative
  4. New Gemini Ultra model announced
  5. GitHub Copilot adds voice coding

⏰ Reminders:
  • Submit project report by Wednesday
  • Renew domain registration (expires April 28)

Have a productive day!
```

---

### Example 5: Document Translator

**Goal:** An agent that translates documents between English and Urdu.

**Skills Needed:**
```bash
openclaw skills install translator
openclaw skills install file-manager
```

**Usage:**

```bash
# Translate a file
openclaw chat "Translate ~/documents/proposal.md from English to Urdu"

# Translate text directly
openclaw chat "Translate this to Urdu: The meeting is scheduled for tomorrow at 3 PM"

# Translate and save
openclaw chat "Translate ~/readme.md to Urdu and save as ~/readme-urdu.md"
```

---

### Example 6: Meeting Notes Assistant

**Goal:** An agent that takes voice notes and creates structured meeting summaries.

**Skills Needed:**
```bash
openclaw skills install voice-transcribe
openclaw skills install summarizer
openclaw skills install notes
```

**Usage:**

```bash
# Start recording meeting notes
openclaw chat "Start recording meeting notes for Project Alpha standup"

# After the meeting
openclaw chat "Summarize today's meeting and create action items"
```

**Example Output:**

```
Meeting Summary: Project Alpha Standup
Date: April 22, 2026 | Duration: 25 minutes

Attendees: Farhad, Ahmed, Sarah, Omar

Key Discussion Points:
1. Backend API migration 80% complete
2. UI redesign mockups approved by client
3. Testing phase starts next week

Action Items:
☐ Farhad: Complete API endpoint documentation by Thursday
☐ Ahmed: Set up staging environment by Wednesday
☐ Sarah: Finalize color palette for mobile app
☐ Omar: Write integration tests for payment module

Blockers:
⚠️ Third-party SMS API rate limiting — Omar investigating alternatives

Next Meeting: Thursday, April 24, 10:00 AM
```

---

## اردو

### جائزہ

یہ باب حقیقی دنیا کے استعمال کے معاملات سے گزرتا ہے جو OpenClaw کے ساتھ عملی AI آٹومیشنز بنانے کا طریقہ دکھاتے ہیں۔

---

### مثال 1: ذاتی ای میل اسسٹنٹ

**مقصد:** ایک ایجنٹ جو آپ کی ای میلز پڑھتا ہے، خلاصہ کرتا ہے، اور جوابات تیار کرتا ہے۔

سکلز انسٹال کریں:
```bash
openclaw skills install email
openclaw skills install summarizer
```

استعمال:
```bash
# نئی ای میلز چیک کریں اور خلاصہ کریں
openclaw chat "میری ای میلز چیک کرو اور بتاؤ کیا نیا ہے"

# جواب تیار کرو
openclaw chat "احمد کی پروجیکٹ ڈیڈ لائن والی ای میل کا جواب تیار کرو"
```

---

### مثال 2: کسٹمر سپورٹ بوٹ

**مقصد:** ایک AI ایجنٹ جو WhatsApp اور Telegram پر گاہکوں کے سوالات سنبھالتا ہے۔

سیٹ اپ:
1. نالج بیس بنائیں (اکثر پوچھے جانے والے سوالات)
2. ایجنٹ ترتیب دیں (صرف نالج بیس سے جواب دے)
3. چینلز فعال کریں (WhatsApp, Telegram)

---

### مثال 3: کوڈ ریویو اسسٹنٹ

**مقصد:** ایک ایجنٹ جو کوڈ کا جائزہ لیتا ہے، بہتری تجویز کرتا ہے، اور ٹیسٹ چلاتا ہے۔

```bash
# فائل کا جائزہ لیں
openclaw chat "اس Python فائل کا جائزہ لو: ~/projects/app/main.py"

# حالیہ تبدیلیوں کا جائزہ
openclaw chat "~/projects/app میں آخری 3 کمٹس کا جائزہ لو"
```

---

### مثال 4: یومیہ بریفنگ ایجنٹ

**مقصد:** ایک ایجنٹ جو ہر روز صبح آپ کو بریفنگ بھیجتا ہے۔

اس میں شامل ہے:
- موسم کی پیشن گوئی
- آج کے کیلنڈر ایونٹس
- اوپر کی 5 ٹیک خبروں کی سرخیاں
- کوئی بھی زیر التوا یاد دہانیاں

شیڈول بنائیں:
```bash
openclaw schedule create \
  --name "morning-briefing" \
  --cron "0 8 * * *" \
  --command "مجھے میری یومیہ بریفنگ بھیجو"
```

---

### مثال 5: دستاویز مترجم

**مقصد:** ایک ایجنٹ جو دستاویزات کا انگریزی اور اردو کے درمیان ترجمہ کرتا ہے۔

```bash
# فائل کا ترجمہ کریں
openclaw chat "~/documents/proposal.md کا اردو میں ترجمہ کرو"

# متن کا براہ راست ترجمہ
openclaw chat "اس کا اردو میں ترجمہ کرو: The meeting is scheduled for tomorrow at 3 PM"
```

---

### مثال 6: میٹنگ نوٹس اسسٹنٹ

**مقصد:** ایک ایجنٹ جو آواز سے نوٹس لیتا ہے اور منظم میٹنگ خلاصے بناتا ہے۔

```bash
# میٹنگ نوٹس ریکارڈنگ شروع کریں
openclaw chat "پروجیکٹ الفا اسٹینڈ اپ کے لیے میٹنگ نوٹس ریکارڈ کرنا شروع کرو"

# میٹنگ کے بعد
openclaw chat "آج کی میٹنگ کا خلاصہ کرو اور ایکشن آئٹمز بناؤ"
```

---

[← Previous: AI Agent Basics](chapter-06-ai-agent-basics.md) | [Next: Troubleshooting →](chapter-08-troubleshooting.md)
