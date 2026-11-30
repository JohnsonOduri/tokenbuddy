# TokenBuddy

TokenBuddy is an Expo + React Native healthcare discovery and appointment
booking demo based on the supplied 12-screen Stitch designs. It includes
hospital discovery, doctor profiles, date/time selection, appointment review
and confirmation, appointment history and cancellation, patient profile, and
provider availability management.

All hospitals, doctors, patients, appointment records, and schedules are
mocked. Changes are held in React state for the current app session only;
there is no backend or persistent storage.

Mock photos are bundled in `assets/mockdata/images/`; the existing Johnson
Oduri avatar is unchanged. See that folder's README for image sources and
instructions for adding more local files.

The app opens with a centered, rounded splash video from
`assets/mockdata/videos/TokenBuddySplash.mp4` and continues to the app when
playback ends.

## Run

Use Node.js 22.13+ or 24.3+ with Expo SDK 58.

```sh
npm install
npx expo start
```

Press `a` in the Expo terminal to open the app in an Android emulator. Run
`npm run typecheck` to check the TypeScript sources.
