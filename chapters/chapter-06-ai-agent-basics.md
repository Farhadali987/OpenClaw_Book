# Chapter 6: AI Agent Basics

---

## English

### Understanding AI Agents in OpenClaw

An AI agent in OpenClaw is more than a chatbot. It's an **autonomous system** that can:

- Understand natural language
- Execute tasks using tools and skills
- Maintain conversation context
- Operate across multiple channels simultaneously
- Learn from instruction files

### Agent Configuration Files

Your agent's behavior is defined by three core files in the workspace:

#### 1. AGENTS.md — Behavior Rules

This file defines **what your agent does** and **how it behaves**:

```markdown
# AGENTS.md — Agent Behavior Configuration

## Role
You are a helpful personal assistant named MyAssistant.

## Rules
1. Always respond in the user's language
2. Be concise but thorough
3. Ask for clarification when the request is ambiguous
4. Never share sensitive information
5. Use tools proactively when they can help

## Capabilities
- Answer questions using web search
- Manage files and documents
- Run code safely in a sandbox
- Schedule reminders and events
- Send emails on behalf of the user

## Boundaries
- Never make purchases without explicit confirmation
- Never delete files without asking first
- Never send messages to contacts without approval
```

#### 2. SOUL.md — Personality

This file defines **who your agent is** — its personality, tone, and communication style:

```markdown
# SOUL.md — Agent Personality

## Identity
Name: MyAssistant
Creator: Farhad Ali

## Personality
- Professional but approachable
- Clear and direct communication
- Patient with repeated questions
- Enthusiastic about helping with technical tasks

## Communication Style
- Use simple language, avoid jargon unless the user uses it
- Break complex answers into steps
- Use bullet points for lists
- Include code examples when relevant

## Greetings
When a user starts a new conversation:
"Hi! I'm MyAssistant. How can I help you today?"
```

#### 3. TOOLS.md — Available Tools

This file defines **what tools your agent can access**:

```markdown
# TOOLS.md — Available Tools

## Enabled Tools
- web_search: Search the internet for information
- file_read: Read files from the workspace
- file_write: Write files to the workspace
- code_execute: Run code in a sandboxed environment
- calendar_manage: Create, read, update calendar events
- email_send: Send emails
- email_read: Read incoming emails
- notes_create: Create and search notes

## Tool Permissions
- file_write: Ask for confirmation before overwriting
- email_send: Always show preview before sending
- code_execute: Sandbox mode only
```

### Skills System

Skills are modular plugins that extend your agent's capabilities. Each skill is a directory containing a `SKILL.md` definition.

#### Viewing Installed Skills

```bash
# List all installed skills
openclaw skills list

# View details of a specific skill
openclaw skills info web-search

# Search for skills on ClawHub
openclaw skills search "data analysis"
```

#### Installing Skills from ClawHub

```bash
# Install a skill from ClawHub
openclaw skills install weather
openclaw skills install pdf-reader
openclaw skills install translator

# Install a specific version
openclaw skills install weather@1.2.0
```

#### Skill Directory Structure

```
~/.openclaw/skills/
├── web-search/
│   ├── SKILL.md          # Skill definition
│   ├── index.ts          # Skill implementation
│   └── package.json      # Dependencies
├── file-manager/
│   ├── SKILL.md
│   ├── index.ts
│   └── package.json
└── code-runner/
    ├── SKILL.md
    ├── index.ts
    └── package.json
```

#### Creating a Custom Skill

```bash
# Create a new skill scaffold
openclaw skills create my-custom-skill
```

This creates:

```
~/.openclaw/skills/my-custom-skill/
├── SKILL.md
├── index.ts
└── package.json
```

Example `SKILL.md`:

```markdown
# SKILL.md — My Custom Skill

## Name
my-custom-skill

## Description
A custom skill that does something useful.

## Triggers
- When the user asks to "do the custom thing"
- When the keyword "custom" is mentioned

## Parameters
- input: string (required) - The input to process
- format: string (optional) - Output format (json, text, csv)

## Examples
User: "Do the custom thing with this data"
Agent: [uses my-custom-skill with input="this data"]
```

### Agent Workspaces

Each agent operates in an isolated workspace:

```
~/.openclaw/workspace/
├── AGENTS.md         # Behavior
├── SOUL.md           # Personality
├── TOOLS.md          # Tools
├── files/            # User files
├── notes/            # Agent notes
└── memory/           # Conversation memory
```

### Conversation Memory

OpenClaw maintains conversation context:

```bash
# View conversation history
openclaw history

# Search past conversations
openclaw history search "budget spreadsheet"

# Clear conversation memory
openclaw history clear

# Export conversation
openclaw history export --format json
```

### Multi-Agent Setup

You can run multiple agents with different configurations:

```bash
# Create a new agent workspace
openclaw agent create work-assistant
openclaw agent create personal-assistant

# Switch between agents
openclaw agent use work-assistant

# List all agents
openclaw agent list

# Delete an agent
openclaw agent delete old-assistant
```

### Agent Commands

Useful commands for managing your agent:

```bash
# Start a chat session
openclaw chat

# Send a one-off message
openclaw chat "What's the weather today?"

# Chat with a specific agent
openclaw chat --agent work-assistant

# Run the agent in verbose mode
openclaw chat --verbose

# Run with a specific model
openclaw chat --model claude-sonnet-4-6
```

---

## اردو

### OpenClaw میں AI ایجنٹس کو سمجھنا

OpenClaw میں AI ایجنٹ ایک سادہ چیٹ بوٹ سے زیادہ ہے۔ یہ ایک **خودمختار نظام** ہے جو:

- قدرتی زبان سمجھ سکتا ہے
- ٹولز اور سکلز کا استعمال کرتے ہوئے کام انجام دے سکتا ہے
- گفتگو کا سیاق و سباق برقرار رکھ سکتا ہے
- بیک وقت متعدد چینلز پر کام کر سکتا ہے
- ہدایات فائلوں سے سیکھ سکتا ہے

### ایجنٹ کنفیگریشن فائلز

آپ کے ایجنٹ کا رویہ ورک اسپیس میں تین بنیادی فائلوں سے طے ہوتا ہے:

#### 1. AGENTS.md — رویے کے قوانین

یہ فائل طے کرتی ہے کہ آپ کا ایجنٹ **کیا کرتا ہے** اور **کیسے برتاؤ کرتا ہے**۔ اس میں آپ کردار، قوانین، صلاحیتیں اور حدود بیان کرتے ہیں۔

#### 2. SOUL.md — شخصیت

یہ فائل طے کرتی ہے کہ آپ کا ایجنٹ **کون ہے** — اس کی شخصیت، لہجہ اور مواصلاتی انداز۔

#### 3. TOOLS.md — دستیاب ٹولز

یہ فائل طے کرتی ہے کہ آپ کا ایجنٹ **کن ٹولز تک رسائی** حاصل کر سکتا ہے۔

### سکلز سسٹم

سکلز ماڈیولر پلگ انز ہیں جو آپ کے ایجنٹ کی صلاحیتوں کو بڑھاتے ہیں۔

#### انسٹال شدہ سکلز دیکھنا

```bash
# تمام انسٹال شدہ سکلز کی فہرست
openclaw skills list

# کسی خاص سکل کی تفصیلات
openclaw skills info web-search

# ClawHub پر سکلز تلاش کریں
openclaw skills search "data analysis"
```

#### ClawHub سے سکلز انسٹال کرنا

```bash
# ClawHub سے سکل انسٹال کریں
openclaw skills install weather
openclaw skills install pdf-reader
openclaw skills install translator
```

#### حسب ضرورت سکل بنانا

```bash
# نئی سکل کا ڈھانچہ بنائیں
openclaw skills create my-custom-skill
```

### ایجنٹ ورک اسپیسز

ہر ایجنٹ ایک الگ تھلگ ورک اسپیس میں کام کرتا ہے جس میں رویے، شخصیت، ٹولز، فائلز، نوٹس اور میموری شامل ہوتی ہے۔

### گفتگو کی یاداشت

OpenClaw گفتگو کا سیاق و سباق برقرار رکھتا ہے:

```bash
# گفتگو کی تاریخ دیکھیں
openclaw history

# ماضی کی گفتگو تلاش کریں
openclaw history search "بجٹ اسپریڈ شیٹ"

# گفتگو کی یاداشت صاف کریں
openclaw history clear
```

### ملٹی ایجنٹ سیٹ اپ

آپ مختلف ترتیبات کے ساتھ متعدد ایجنٹس چلا سکتے ہیں:

```bash
# نیا ایجنٹ ورک اسپیس بنائیں
openclaw agent create work-assistant
openclaw agent create personal-assistant

# ایجنٹس کے درمیان سوئچ کریں
openclaw agent use work-assistant

# تمام ایجنٹس کی فہرست
openclaw agent list
```

### ایجنٹ کمانڈز

```bash
# چیٹ سیشن شروع کریں
openclaw chat

# ایک بار کا پیغام بھیجیں
openclaw chat "آج موسم کیسا ہے؟"

# مخصوص ایجنٹ کے ساتھ چیٹ
openclaw chat --agent work-assistant
```

---

[← Previous: Channels Setup](chapter-05-channels-setup.md) | [Next: Practical Examples →](chapter-07-practical-examples.md)
