# Pump House — Fitness App

Internship UI project built with **Expo + React Native**.

Pixel-close implementation of a fitness app UI kit with working navigation and demo interactions (no backend).

## Features

- Onboarding splash → Home
- Bottom tabs: Home, Explore, Workout, Today, Plans
- Interactive day selector with demo stats + chart updates
- Activity cards (Dumbbell / Treadmill / Rope) with selection badge
- Day / Week / Month details sheets with demo data
- Profile screen (tap avatar)
- Calendar modal

## Tech stack

- Expo SDK 54
- Expo Router
- TypeScript
- React Native + `react-native-svg`

## How to run

```bash
cd FitnessApp
npm install
npx expo start
```

Then:

- Scan the QR code with **Expo Go**, or
- Press `a` for Android / `w` for web

Optional check:

```bash
npm run typecheck
```

## Project structure

```
app/
  (tabs)/          # Main tab screens
  profile.tsx      # Profile
  calendar.tsx     # Calendar modal
  *-details.tsx    # Bottom sheet modals
components/        # Reusable UI
constants/         # Theme, assets, layout
```

## Notes

- Demo/sample data only — not connected to a real API or sensors
- Designed as a UI + interaction showcase for internship submission

## Design reference

Based on the Free Fitness App UI Kit (Figma Community).
