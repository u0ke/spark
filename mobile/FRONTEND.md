# Spark mobile frontend

From the repository root, run `cd mobile` and `npx expo start --lan`. On a fresh checkout run `npm ci` first. Use an Expo Go build compatible with SDK 58. Connect the computer and iPhone to the same network, scan the terminal QR code in Camera and open Expo Go. The practice flow needs no API keys.

## Where to change things

| Path | Purpose |
| --- | --- |
| src/app/index.tsx and _layout.tsx | Startup, font loading, stack and modal presentation |
| src/app/(onboarding) | Meet Spark, Get Started, profile, preferences and duration |
| src/app/(main) | Returning designer Home |
| src/app/challenge | Generation, preview, workspace, resources, hint and results |
| src/components/{ui,animations,onboarding,challenge} | Shared controls, motion and screen sections |
| src/constants and src/animations | Design tokens, image registry and motion settings |
| src/context/Spark.tsx | In-memory draft, saved profile, active session and completed results |
| src/data, src/services and src/types | Local briefs, generation boundary, session calculations, sharing and types |
| assets/images/{characters,illustrations,branding,preferences} | Original artwork, with styles and interests grouped under preferences |
| tests/practice.test.mjs | Validation, elapsed time, rewards and streak checks |

## Local data and future API

AsyncStorage key `spark.practice.v1` holds a JSON snapshot. A saved user indicates completed personalization. The preview stays in memory. Accepting a brief creates an idle session. Running sessions store a start timestamp plus previously elapsed milliseconds. Paused sessions store only elapsed time and a null start. A running session counts time in the background, capped at the chosen duration. Complete remains available for partial work.

Each result stores its session ID, brief, checked items, time, XP, local day and streak. The provisional rule awards 10 XP per checked item and another 10 for checking all four. Activity on consecutive local dates extends the streak. Additional practice on the same day preserves it. The Home screen sums XP from the history.

Replace the mock lookup in `src/services/challengeService.ts` when a backend exists. The service receives the profile, level, styles, interests, duration and optional previous brief ID. The two supplied briefs always target mobile design. Only difficulty and time are dynamic in their content. Future work includes validating generated briefs, expanding categories, handling network cancellation, syncing accounts and enforcing session uniqueness on the server. Keep credentials off the device.

## Design notes

The source is [Spark in Figma](https://www.figma.com/design/ueQaTPfVK5HSXRGRPHzggJ/Untitled?node-id=0-1). The 22 original PNGs use lowercase kebab-case names. Existing Type SVG and app configuration assets remain in place. Spark Wow, the small badge, the blue clock and cup, the Brewly latte, drink, bag and favorite SVGs came from the numbered frames. The original purple cup and clock remain available. The splash wordmark uses loaded Inter ExtraBold to follow the written typography specification. The standalone wordmark and unused icon sheet variants were absent locally. Home includes a completed count and XP summary. The age check accepts whole numbers from 1 through 120.

## Verification

Run `npx tsc --noEmit`, `npm run lint`, `npx expo-doctor` and `node --test tests/practice.test.mjs` (Node 24). For native bundle checks run `npx expo export --platform ios` and `npx expo export --platform android` separately.

On a physical phone check the cold launch, keyboard and safe areas, system Reduce Motion, drag and step haptics, modal dismissal, copying and sharing the Brewly SVGs. Start a timer, check a task, background the app, then relaunch. Confirm the remaining time accounts for the interruption. Pause and repeat to confirm it stays fixed. Complete twice on the same day and verify that XP accumulates while the streak remains unchanged.
