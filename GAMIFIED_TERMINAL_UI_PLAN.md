# Gamified Terminal UI — Design Plan

A Claude Code-style AI terminal interface with RPG gamification: XP, levels, achievements, quests, and skill trees baked into every interaction.

---

## Vision

A full-featured interactive terminal (think Claude Code CLI) where every command run, file edited, bug fixed, or test passed earns the developer XP, unlocks achievements, and advances a persistent character. The UI itself is the game.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Runtime | Node.js 20+ | Native CLI ecosystem |
| Terminal UI | [Ink](https://github.com/vadimdemedes/ink) (React for CLIs) | Component model, familiar patterns |
| Styling | [chalk](https://github.com/chalk/chalk) + [cli-highlight](https://github.com/felixfbecker/cli-highlight) | Colors, syntax highlighting |
| Persistence | SQLite via `better-sqlite3` | Fast local state, no server needed |
| AI Backend | Anthropic SDK (`@anthropic-ai/sdk`) | Claude integration |
| Animations | [ora](https://github.com/sindresorhus/ora) + custom Ink components | Spinners, progress bars |
| Sound (optional) | `node-wav` | Achievement sounds |

---

## Architecture Overview

```
src/
├── core/
│   ├── terminal/         # Input/output loop, REPL shell
│   ├── ai/               # Claude API integration, streaming
│   └── fs/               # File system watcher, editor bridge
├── game/
│   ├── engine.js         # Central game state machine
│   ├── xp.js             # XP calculation, level formulas
│   ├── achievements/     # Achievement definitions + tracker
│   ├── quests/           # Quest definitions + progress
│   ├── skills/           # Skill tree nodes + unlocks
│   └── persistence.js    # SQLite read/write
├── ui/
│   ├── App.js            # Root Ink component
│   ├── Terminal.js       # Main terminal pane
│   ├── HUD.js            # Persistent heads-up display
│   ├── AchievementToast.js
│   ├── LevelUpScreen.js
│   ├── QuestLog.js
│   └── SkillTree.js
└── index.js              # Entry point
```

---

## Core Terminal Features (Parity with Claude Code)

1. **Streaming AI responses** — word-by-word output via Claude streaming API
2. **Tool use** — file read/write, bash execution, search (same surface as Claude Code)
3. **Syntax-highlighted code blocks** — auto-detected language rendering
4. **Multi-turn conversation** — persistent context window per session
5. **Slash commands** — `/help`, `/clear`, `/quest`, `/stats`, `/skills`, `/leaderboard`
6. **Command history** — up/down arrow navigation, `Ctrl+R` fuzzy search
7. **Inline diff view** — before/after for file edits
8. **Split panes** — terminal left, HUD right (toggleable)

---

## Gamification System

### 1. XP & Levels

**XP Sources:**
| Action | XP |
|---|---|
| Ask a question | +5 |
| Run a file edit | +15 |
| Pass a test | +25 |
| Fix a failing test | +50 |
| Complete a quest | +100–500 |
| Streak bonus (daily use) | +10 per day |
| First use of a new tool | +20 |
| Multi-file refactor (3+ files) | +75 |

**Level Formula:** `XP_for_level(n) = 100 * n^1.5`

| Level | Title | XP Required |
|---|---|---|
| 1 | Apprentice Coder | 0 |
| 5 | Journeyman | 1,118 |
| 10 | Senior Dev | 3,162 |
| 20 | Architect | 8,944 |
| 50 | Code Wizard | 35,355 |
| 100 | Terminal Legend | 100,000 |

**Level-up rewards:** Unlock new HUD themes, slash commands, skill points, and cosmetic ASCII art.

---

### 2. Achievements

Grouped into categories with hidden ("secret") and visible achievements:

**Productivity**
- `FIRST_BLOOD` — Run your first command
- `SPEED_DEMON` — Complete 10 tasks in under 5 minutes each
- `THE_LONG_HAUL` — Use the terminal for 8+ hours in a single day
- `NIGHT_OWL` — Code past midnight 5 times

**Code Quality**
- `GREEN_BAR` — Pass a full test suite for the first time
- `REFACTOR_KING` — Edit 10+ files in a single session
- `NO_REGRESSIONS` — Fix a bug without breaking any tests (3 times)
- `CLEAN_SLATE` — Delete more lines than you add in a session

**Exploration**
- `TOOL_COLLECTOR` — Use every available tool at least once
- `RABBIT_HOLE` — Follow a chain of 10+ file reads in one session
- `POLYGLOT` — Work with 5 different programming languages

**Social / Meta**
- `DAILY_GRIND` — 7-day streak
- `CENTURION` — Reach 100 sessions
- `SECRET: WHISPERER` — Have a conversation > 50 turns with no tool calls

Achievement display: toast notification bottom-right with ASCII art badge + sound cue.

---

### 3. Quests

Quests are multi-step objectives that guide exploration. Three tiers:

**Daily Quests** (reset at midnight, 3 active at once)
- "Fix a bug in any file" → run failing test → make it pass
- "Ask Claude to explain a codebase file" → follow-up question
- "Refactor a function" → reduce line count by 20%

**Weekly Quests**
- "Ship a feature" → create file + edit 3 files + pass tests
- "Code Review" → use diff view on 5 edits

**Story Quests** (permanent progression)
- Chapter 1: "Hello World" — learn the basic commands
- Chapter 2: "The Debugger's Path" — fix your first 10 bugs
- Chapter 3: "Architecture Rising" — complete a multi-file refactor
- Chapter 4: "The AI Partnership" — 100 turns of conversation
- Chapter 5: "Legend of the Terminal" — reach Level 50

Quest UI: `/quest` opens a full-screen Ink pane with progress bars, narrative text, and reward preview.

---

### 4. Skill Tree

Three branches unlocked with skill points earned on level-up:

```
                    [ CORE ]
                       |
         +-------------+-------------+
         |                           |
    [ SPEED ]                  [ DEPTH ]
    Fast commands              Deep analysis
    - Autocomplete boost       - Extended context
    - Shortcut macros          - File tree awareness
    - Batch operations         - Cross-file reasoning
         |                           |
    [ AUTOMATION ]            [ ARCHITECT ]
    - Custom slash cmds        - Diagram generation
    - Hook scripting           - Dependency graphs
    - CI/CD integration        - Refactor planner
```

Each node costs 1–3 skill points and unlocks new terminal capabilities (not just cosmetic).

---

### 5. Persistent HUD (Heads-Up Display)

Always visible in the right pane (20 cols wide):

```
┌─────────────────────┐
│  ⚔  WIZARD LVL 12   │
│  ████████░░  80%    │
│  XP: 4,821 / 6,000  │
├─────────────────────┤
│  🔥 STREAK: 5 days  │
│  ⚡ SESSION: +215xp  │
├─────────────────────┤
│  ACTIVE QUEST       │
│  Fix 3 bugs (2/3)   │
│  ▓▓▓▓▓▓▓▓░░ 67%    │
├─────────────────────┤
│  RECENT BADGES      │
│  🏆 FIRST_BLOOD     │
│  🌙 NIGHT_OWL       │
│  ⚗  POLYGLOT        │
└─────────────────────┘
```

---

## Data Model (SQLite)

```sql
-- Player state
CREATE TABLE player (
  id INTEGER PRIMARY KEY,
  name TEXT,
  level INTEGER DEFAULT 1,
  xp INTEGER DEFAULT 0,
  skill_points INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_active DATE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- XP events log
CREATE TABLE xp_events (
  id INTEGER PRIMARY KEY,
  session_id TEXT,
  event_type TEXT,
  xp_gained INTEGER,
  metadata TEXT,  -- JSON
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Achievements
CREATE TABLE achievements (
  id TEXT PRIMARY KEY,  -- e.g. 'FIRST_BLOOD'
  unlocked_at DATETIME,
  metadata TEXT
);

-- Quest progress
CREATE TABLE quest_progress (
  quest_id TEXT,
  step INTEGER,
  completed INTEGER DEFAULT 0,
  data TEXT,  -- JSON for step-specific state
  PRIMARY KEY (quest_id, step)
);

-- Skill tree
CREATE TABLE skills_unlocked (
  skill_id TEXT PRIMARY KEY,
  unlocked_at DATETIME
);
```

---

## Implementation Phases

### Phase 1 — Foundation (Week 1–2)
- [ ] Project scaffold: Node.js + Ink + SQLite
- [ ] Basic REPL loop with input/output
- [ ] Claude API integration with streaming
- [ ] SQLite persistence layer
- [ ] XP engine + level-up logic

### Phase 2 — Core Terminal (Week 3–4)
- [ ] Tool implementations: read, write, edit, bash, search
- [ ] Syntax-highlighted code blocks
- [ ] Command history + search
- [ ] Slash command router
- [ ] Diff view for file edits

### Phase 3 — Gamification Layer (Week 5–6)
- [ ] Achievement system + toast notifications
- [ ] HUD component (right pane)
- [ ] Quest engine + daily quest generation
- [ ] Level-up screen with ASCII art animation
- [ ] Streak tracker

### Phase 4 — Skill Tree & Polish (Week 7–8)
- [ ] Skill tree UI + unlock effects
- [ ] Story quests with narrative text
- [ ] Cosmetic themes (unlockable HUD skins)
- [ ] Stats dashboard (`/stats` command)
- [ ] Sound effects (optional, opt-in)

### Phase 5 — Advanced Features (Week 9–10)
- [ ] Leaderboard (local multi-user or optional cloud sync)
- [ ] Export/share achievement cards (ASCII art)
- [ ] Plugin system for custom slash commands
- [ ] CI/CD integration hooks

---

## Key Design Principles

1. **XP is never blocked** — every interaction earns something; frustration never goes unrewarded
2. **Achievements feel earned** — secret achievements create delight; avoid grinding for obvious milestones
3. **Game layer is ambient** — HUD is informational but non-intrusive; the terminal is still the primary surface
4. **Skill unlocks matter** — tree nodes add real capability, not just cosmetics
5. **Offline-first** — all state is local SQLite; no account required to play
6. **Streaks are forgiving** — a 24-hour grace window prevents penalizing busy days

---

## Open Questions / Decisions Needed

- **AI model**: Use claude-sonnet-4-6 by default, with claude-opus-4-6 unlocked at Level 20?
- **Multiplayer**: Local-only leaderboard, or opt-in anonymous cloud leaderboard?
- **Mobile**: Companion app to track stats on phone?
- **Theming**: ASCII art style (retro green-on-black) vs modern color scheme?
- **Sound**: Opt-in by default, opt-out flag in config?
