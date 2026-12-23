# LearnBridge

**Learn in your own language.**

LearnBridge explains homework, notes, quizzes and exam revision in the
student's own language — for students whose English is weak.

Built for **Cosmo Hacks 2026** (Middle/High School division, ages 13–18),
theme: *Tech for Student & Community Life*.

## Why I built it

I am a 17-year-old student in Pakistan. My English is weak, and many students
like me cannot understand their textbooks, even when they want to learn. The
problem is not intelligence. The problem is language. LearnBridge helps a
student learn Maths, Science, History and every subject in their own
language, in simple words.

## What it does

- **47 languages** — including Roman Urdu, Urdu, Hindi, Bengali, Punjabi,
  Pashto, Sindhi, Arabic, Persian, Turkish, Spanish, French and more
- **Homework explained simply** — for every subject, not only English
- **Listen** — tap Listen and hear explanations and notes read aloud
  (browser speech synthesis)
- **Short notes** from long chapters, with key words
- **Exam preparation** — important question types, exam countdown and a
  revision plan
- **Quiz mode** — MCQs with instant answers, explanation and score
- **Flashcards** — flip cards with "I know this" tracking
- **Study timetable planner** and **25-minute study timer** (Pomodoro)
- **Progress** — explanations, notes, quiz score, known cards, study minutes
- Mobile-first design for low-cost phones (tested for a 4GB RAM Android phone)
- Light/dark theme

Voice *input* is not included: it did not work reliably inside phone
webviews, so LearnBridge focuses on the Listen feature instead.

## How to run this public edition

No build step, no account, no API key.

```bash
# Option 1: just open the file
open index.html

# Option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

Progress, timetable and settings are stored only in the student's own
browser (`localStorage`). Nothing is sent to a server by this edition.

## Honest note about this repository

This repository is the clean public edition of LearnBridge prepared for
Cosmo Hacks judging. The hosted LearnBridge app uses an AI language model
server-side for full homework explanations, generated quizzes, flashcards
and notes. This standalone edition keeps the same screens and study flow,
but explanations are generated locally as a simple study scaffold so the
code can run anywhere with no keys and no cost. No secrets, passwords or
API keys are included in this repository.

## Built with

- HTML / CSS / JavaScript (mobile-first, no framework)
- Browser speech synthesis for the Listen feature
- `localStorage` for profile, timetable and progress
- AI tools helped write the code; every feature was tested by the author:
  homework explanation, Listen, quiz, flashcards, notes, exam prep,
  timetable, timer and progress

## Challenges

Making it useful for students in many countries, not only Pakistan. Keeping
it simple and fast on a 4GB RAM phone. Making explanations truly simple, not
just translated. Voice input inside the phone webview did not work reliably,
so we focused on the Listen feature instead.

## What's next

More languages, better voice explanations, and offline notes for students
with weak internet.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App screens |
| `styles.css` | Mobile-first styling, light/dark |
| `app.js` | Languages, homework scaffold, notes, exam prep, quiz, flashcards, timetable, timer, progress |
| `tests/smoke.mjs` | Basic checks: files present, 47 languages, no secret-like strings |
