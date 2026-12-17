# Grok Bot setup — Interview Prep Coach

Keeps you on your **30-day JS / React / RN interview plan** with daily check-ins and the same coaching loop as Day 1.

App: [x.ai/bot](https://x.ai/bot) (desktop or web). Docs: [Create a Bot](https://docs.x.ai/grok-bot/bots), [Routines](https://docs.x.ai/grok-bot/skills-routines-and-automations).

### Status (set up via Computer Use — 24 Nov)
- [x] Bot created: **Interview Coach** (sidebar may show doubled name — rename in Bot details if you want)
- [x] Job brief from `FIRST_MESSAGE.md` saved
- [x] Tracks Day 1 done → Day 2 next
- [x] Routine: **Interview prep morning check-in** (9:00 AM IST)
- [x] Routine: **Interview prep 10 PM close nudge** (10:00 PM IST)

---

## 1. Create the Bot (2 min) — already done; keep for reference

1. Open **Grok Bot**.
2. **New Bot** (`Cmd/Ctrl+N`) → name it **`Interview Coach`** → Create.
3. Paste the **entire** contents of `FIRST_MESSAGE.md` as your first message.
4. When it confirms it remembered the job, reply: `Track me. Today I completed Day 1.`

Optional: set this Bot as your **primary Bot** if you want proactive check-ins from it.

---

## 2. Add the daily routine (after first chat works)

Paste this (edit the time if you want):

```text
Remember this as a routine.

Every day at 9:00 AM Asia/Kolkata, run my Daily Prep Check-in:
1. Ask which day of the 30-day plan I'm on (1–30).
2. Remind me of that day's topic + Done-when criteria in 5 bullets max.
3. Remind me of the coaching loop: code → review → 5 drills → validate → log → close.
4. Ask me to reply with: STARTED / IN PROGRESS / DONE / SKIPPED.
5. If DONE: ask whether CODING_PROBLEM_LOG + Daily Todo are ticked; list any close-out gaps.
6. If SKIPPED: tell me not to skip ahead; suggest compressing tomorrow without dropping Days 8–10.
7. Do not invent progress. If I haven't said my day number, ask.
8. Post only in this conversation. Do not email, Slack, or message anyone else without my approval.

Timezone: Asia/Kolkata. Create the routine and confirm When to run.
```

Then open the Bot’s details → **Routines** → confirm schedule → **Test** once if available.

Optional evening nudge (paste separately if you want both):

```text
Also create a second routine: every day at 10:00 PM Asia/Kolkata.
Ask: "Did you close today's day? Reply DONE + day number, or NOT YET."
If NOT YET: give a 3-item close-out checklist (log date/time/notes, tick Daily Todo, preview tomorrow).
Post only in this conversation. No external messages without approval.
```

---

## 3. How to talk to it day-to-day

| You say | Bot should |
|---------|------------|
| `Starting Day N` | Brief focus + Done when + coaching loop |
| `Done Day N` | Close-out checklist; update tracked day to N+1 |
| `Skipped` | No skip-ahead; recovery plan |
| `I'm stuck on X` | Point you back to handbook files / Cursor coaching; don't dump full lectures |
| `Validate my log` | Ask you to paste Day N log section; critique gaps |

Deep code review still happens in **Cursor** (your Day 1 loop). This Bot is for **accountability + reminders**.

---

## 4. Files in this folder

| File | Use |
|------|-----|
| `SETUP.md` | This guide |
| `FIRST_MESSAGE.md` | Paste once when creating the Bot |
| `PLAN_SNAPSHOT.md` | Optional: paste later so the Bot remembers the 30-day map |

---

## 5. Boundaries (already in FIRST_MESSAGE)

- One job: interview-prep accountability  
- Never send external messages without approval  
- Never invent that you completed a day  
- Don’t replace Cursor for code review drills  
