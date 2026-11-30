# TokenBuddy

TokenBuddy is an Expo + React Native availability-management demo based on
the supplied Stitch provider-availability screen.

The screen shows a sample cardiologist, lets you move through dates, add and
remove time slots, and validates missing, invalid, duplicate, and overlapping
times. Availability is mock data held in React state; changes last only for
the current app session and are not sent to a backend.

## Run

Use Node.js 22.13+ or 24.3+ with Expo SDK 58.

```sh
npm install
npx expo start
```

Press `a` in the Expo terminal to open the app in an Android emulator. Run
`npm run typecheck` to check the TypeScript sources.
