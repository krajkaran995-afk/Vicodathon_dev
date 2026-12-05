# ABTalks — 60-Day Student Challenge

ABTalks is an interactive 60-day student growth platform designed to help students turn small ideas into practical, shippable work. The application combines guided daily challenges, sequential task verification, progress tracking, streaks, recovery for missed days, achievements, and a personalized dashboard.

## Problem

Students often start learning or building projects but lose consistency because goals are too large, progress is unclear, and missing one day can make them feel they have failed. ABTalks addresses this by breaking progress into small daily challenges and giving students a clear, recoverable path from Day 1 to Day 60.

## Solution

ABTalks provides a structured 60-day journey where:

- New users start from Day 1.
- Returning users continue from their saved progress.
- Challenge days unlock according to the user's journey date.
- Tasks inside a challenge must be completed in order.
- Completion is controlled by the application rather than manual checkboxes.
- Every task has a completion condition that must pass before the next task unlocks.
- Missing a day does not restart the challenge.
- Missed days can be recovered later.
- Streaks are calculated from actual consecutive completion dates.
- Achievements unlock only when their real conditions are satisfied.
- New users are not assigned a fake leaderboard position.

## Key Features

### 1. Personalized User Progress

Each profile has its own challenge progress. The application stores:

- Completed days
- Missed days
- Recovered days
- Current day
- Individual step progress
- Completion dates
- Current streak
- Best streak

### 2. Sequential Challenge System

A user cannot simply tick a checkbox or jump through the progress bar. The application controls every step.

Example flow:

`Step 1 → Verify → Step 2 unlocks → Verify → Step 3 unlocks → ...`

Future steps remain locked until the previous step has been successfully completed.

### 3. Completion Conditions

The current challenge contains six guided steps:

| Step | Challenge | Completion condition |
|---|---|---|
| 1 | Create a clear About / Skills section | Meaningful proof with the required minimum content |
| 2 | Make it responsive for mobile and desktop | Valid portfolio URL |
| 3 | Add one interaction or micro-animation | Meaningful description of the implemented interaction |
| 4 | Push the work to GitHub | Valid GitHub repository URL |
| 5 | Deploy the project | Valid live deployment URL |
| 6 | Share a short LinkedIn post | Valid LinkedIn post URL |

The final **Complete Day** action becomes available only after all six conditions are verified.

### 4. Missed-Day Recovery

Missing a day does not reset the user's journey.

For example:

`Day 1 ✓ → Day 2 ✓ → Day 3 missed → Day 4 current`

The user can continue with the current day and later recover the missed day. Recovered work is recorded separately.

### 5. Honest Streak System

A streak is based on real challenge completion dates. Opening a challenge, logging in, or recovering an old challenge does not artificially create a streak.

The **First 4-day streak** achievement remains locked until four challenge days have actually been completed on four consecutive calendar days.

### 6. Achievements

Current achievements include:

- 🔥 First 4-day streak
- 🚀 First deploy
- 🏁 10 days done

Achievements show progress toward their requirements and unlock only after the required condition is satisfied.

### 7. Meaningful Standing

A new user with no completed challenges is **not ranked**.

Instead, the dashboard shows:

> Not ranked yet — complete your first challenge to enter the leaderboard.

A numerical rank is not displayed unless real challenger leaderboard data is available.

### 8. Responsive and Interactive UI

The interface includes:

- Guided challenge cards
- Locked/current/completed states
- Progress indicators
- Recovery controls
- Achievement states
- Personalized dashboard
- Responsive layouts
- Clear success and error feedback

## Current Challenge

**Title:** Build your first student portfolio section

**Objective:** Create a responsive About / Skills section for a portfolio and publish it online.

**Difficulty:** Beginner

**Estimated time:** 45–60 minutes

## Technology Stack

- React 18
- Vite
- React Router DOM
- JavaScript (ES Modules)
- CSS
- Browser Local Storage for profile and challenge persistence
- Git and GitHub for version control
- Netlify-ready production build

## Project Structure

```text
ABTalks-Fresh-Start/
├── public/
│   └── _redirects
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── ChallengeDay.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   ├── styles.css
│   └── utils.js
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## How the Progress System Works

### New user

`Sign up → Day 1 → Complete required steps → Complete Day 1 → Continue on the next available day`

### Returning user

`Login → Load saved profile → Resume current challenge`

### Missed day

`Missed day → Current journey continues → Missed day becomes recoverable → Recover when ready`

### Locked future day

Future days cannot be opened before they are unlocked by the challenge timeline.

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/krajkaran995-afk/workings.git
cd workings
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL shown by Vite, normally:

```text
http://localhost:5173/
```

### 4. Create a production build

```bash
npm run build
```

The production files are generated in the `dist/` directory.

### 5. Preview the production build

```bash
npm run preview
```

## Deployment

The project is suitable for deployment on Netlify or another static hosting service that supports Vite builds.

Recommended settings:

```text
Build command: npm run build
Publish directory: dist
```

## Development & AI-Assisted Work Disclosure

AI assistance was used as a development support resource during the creation and refinement of ABTalks. Human review, implementation decisions, testing, and final project direction remained the responsibility of the project team.

The assistance covered:

1. Comparing project directions and identifying a stronger student-focused concept.
2. Improving the challenge-page user experience and interaction flow.
3. Designing sequential task unlocking so users cannot freely skip ahead.
4. Designing user-specific progress persistence for new and returning users.
5. Designing missed-day recovery without restarting the 60-day journey.
6. Designing honest streak calculation based on actual consecutive completion dates.
7. Defining achievement conditions and progress states.
8. Reviewing the dashboard standing/leaderboard behavior and removing misleading rankings for users with no progress.
9. Designing application-controlled completion conditions instead of manual checkboxes.
10. Providing debugging, Git/GitHub, build, deployment, testing, and documentation guidance.

AI assistance was used for suggestions and development support; the final implementation was reviewed and adapted to the project's requirements.

## Future Enhancements

- Real backend authentication and database storage
- Real-time multi-user leaderboard
- Server-side verification of GitHub repositories
- Verification of deployed websites
- LinkedIn submission verification where technically and legally appropriate
- Automated project quality checks
- AI-powered feedback on student submissions
- Personalized challenge recommendations
- Team challenges and peer feedback
- Notifications and reminders
- Admin/recruiter analytics dashboard

## Hackathon Value

ABTalks focuses on a practical student problem: maintaining consistency while building real skills and portfolio work. Instead of treating progress as a simple checklist, the platform creates a guided journey with meaningful completion conditions, recovery after missed days, honest achievements, and personalized progress.

## Repository

GitHub: https://github.com/krajkaran995-afk/workings

## Live Link

https://splendorous-pixie-7bc9b7.netlify.app/

---

**ABTalks — Build consistently. Learn by doing. Ship your work.**
