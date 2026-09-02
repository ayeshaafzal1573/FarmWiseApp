# Farm Business School — MVP Demo (mobile app only, no backend)

React Native (Expo) app. All data is local/mock — no server, no database.
Progress and login persist on-device via AsyncStorage, so the demo feels "real"
across app restarts, but nothing leaves the phone.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android/iOS) or press `i` / `a` for a simulator.

## What's implemented (end-to-end)

| Flow | Screens | Logic |
|---|---|---|
| Login | `LoginScreen` | Mock auth — any name + valid-looking email logs in. Stored in `AsyncStorage`, persists across app restarts. |
| Home | `HomeScreen` | Lists crops (Apricot live, others "Coming soon"). Shows live completion % per crop. |
| Course | `CourseDetailScreen` | Lesson list with per-lesson "Done" badges, overall course progress bar, quiz unlocks only after all lessons are complete. |
| Lesson | `LessonScreen` | Renders lesson content, "Mark as complete" writes to progress, auto-advances to next lesson. |
| Quiz | `QuizScreen` | One question at a time, answer validation (can't advance without selecting), back/next navigation preserves earlier answers, real scoring logic against `correctIndex`, pass/fail result screen, score saved to progress. |
| Progress | `ProgressScreen` | Aggregates stats across all courses: lessons done, quizzes taken, average score, per-course breakdown. |
| Chat | `ChatScreen` | Mock chat UI with a simulated "Agri Expert" — canned auto-replies after a short delay, so it *feels* real for a demo without a backend. |
| Profile | `ProfileScreen` | Shows logged-in user, summary stats, reset progress, log out. |

## Project structure

```
App.js                        # navigation (auth stack -> bottom tabs), providers
src/
  theme.js                    # locked color palette ("Sunrise Field") + typography/spacing tokens
  data/content.js             # all course content — crops, courses, lessons, quiz questions
  context/
    AuthContext.js            # mock login/logout, persisted locally
    ProgressContext.js        # lesson completion + quiz scores, persisted locally
  components/
    Button.js, UI.js          # Card, ProgressBar, Badge — theme-driven, reused everywhere
    TabIcon.js                # bottom tab icons
  screens/
    LoginScreen.js
    HomeScreen.js
    CourseDetailScreen.js
    LessonScreen.js
    QuizScreen.js
    ProgressScreen.js
    ChatScreen.js
    ProfileScreen.js
```

## Adding a new crop later

1. Add an entry to `CROPS` in `src/data/content.js` with `available: true`.
2. Add a matching key + course array to `COURSES`.
3. That's it — Home, Progress, and navigation all read from this data automatically.

## Known MVP limitations (by design, for demo speed)

- No real backend — data lives only on the device that ran the demo.
- Login has no password/verification — it's a name+email gate, not real auth.
- Chat replies are canned/rotating text, not a real expert or AI.
- Only Apricot has real content; other crops show as locked/"coming soon" cards.

These are exactly the pieces the **Functional MVP (real backend)** phase from the
project proposal adds next — see `FarmWise_Project_Proposal.pdf`.
