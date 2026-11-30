# Mock image drop folder

Add your sample images here. Suggested filenames and where they appear:

| Filename | Image |
| --- | --- |
| `patient-johnson-oduri.jpg` | Patient avatar in Home and Profile |
| `doctor-arjun-mehta.jpg` | Arjun's portrait, including Provider Availability |
| `doctor-ananya-rao.jpg` | Ananya's portrait |
| `doctor-meera-reddy.jpg` | Meera's portrait |
| `doctor-vikram-nair.jpg` | Vikram's portrait |
| `hospital-apollo.jpg` | Apollo image in Home, Explore, and Hospital Details |
| `hospital-yashoda.jpg` | Yashoda image in Home, Explore, and Hospital Details |
| `hospital-kims.jpg` | KIMS image in Explore and Hospital Details |
| `hospital-aster-prime.jpg` | Aster Prime image in Explore and Hospital Details |
| `home-featured-care.jpg` | Home screen featured-care banner |

Use square images for portraits (at least 512 × 512) and landscape images for hospitals and the featured banner (at least 1200 × 800). JPG and PNG are both fine.

The current app image data is in `src/data/mockProvider.ts`; the featured banner URL is in `src/screens/HomeScreen.tsx`. Adding files here does not automatically bundle them: Expo/Metro requires each local image to be referenced with a static `require(...)` in the app code. The screens already show initials when an image fails to load.

App launcher assets are separate and already referenced from `app.json`: `assets/images/icon.png`, `splash-icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `android-icon-monochrome.png`, and `favicon.png`.