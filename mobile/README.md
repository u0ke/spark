# Spark

Spark helps beginner designers practise with short design challenges. The current app shows a temporary “Spark is ready” screen.

## Get started

Install Node.js 24 LTS with npm. Open a terminal in `mobile` and run these commands.

```sh
npm ci
npx expo start --go
```

On Windows PowerShell, use `npm.cmd ci` and `npx.cmd expo start --go`.

Connect your phone and computer to the same Wi-Fi network. Install Expo Go and scan the QR code with the iPhone Camera or the scanner in Expo Go on Android. Press Ctrl+C to stop the server.

## Project guide

Spark uses React Native, Expo SDK 58, TypeScript and Expo Router. Inter fonts are bundled with the app. Reanimated and Worklets are available for motion.

- `src/app` contains routes. The root layout loads fonts and sets up the navigation stack.
- `src/components` holds reusable views grouped by ui, onboarding, challenge and workspace.
- `src/constants` holds colors, typography, spacing, corner sizes and image references.
- `src/animations` contains shared motion settings.
- `src/context` and `src/hooks` hold shared state and React logic.
- `src/services`, `src/storage` and `src/data` separate external requests, saved values and local content.
- `src/types` and `src/utils` hold shared TypeScript types and helper functions.
- `assets` contains images, icons and fonts. Keep the platform icons and splash files linked in `app.json`.

Git skips empty folders. Create the matching folder when you add its first file.

## Adding artwork

Use `assets/images/characters`, `illustrations`, `decorations`, `backgrounds` or `logos` under `assets/images`. Put interface icons in `assets/icons` and local font files in `assets/fonts`.

Use lowercase names with hyphens, such as `spark-happy.png`. Keep scale variants together as `spark-happy@2x.png` and `spark-happy@3x.png`. Register the base file with a static `require()` in `src/constants/images.ts`. Render local SVG files with `expo-image`. Keep the original format and transparency.

## Working together

Pull the latest changes before starting a task. Use a separate branch and keep each change focused. Run `npx tsc --noEmit`, `npm run lint` and `npx expo-doctor` from `mobile`. Check the app on your phone and include a screenshot with visual changes.

Keep `package-lock.json` with dependency changes. Keep passwords and keys out of Git. Use `.env.example` only for sample values. Ask a teammate to review your pull request.
