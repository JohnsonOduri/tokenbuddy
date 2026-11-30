# Mock image assets

These stock photos are bundled as visual placeholders for the fictional demo
providers and facilities; they do not depict the named doctors or hospitals.

| Filename | Used for | Unsplash source |
| --- | --- | --- |
| `doctor-arjun-mehta.jpg` | Arjun's portrait and Provider Availability | [Unsplash image](https://images.unsplash.com/photo-1612349317150-e413f6a5b16d) |
| `doctor-ananya-rao.jpg` | Ananya's portrait | [Unsplash image](https://images.unsplash.com/photo-1659353888906-adb3e0041693) |
| `doctor-meera-reddy.jpg` | Meera's portrait | [Unsplash image](https://images.unsplash.com/photo-1673865641073-4479f93a7776) |
| `doctor-vikram-nair.jpg` | Vikram's portrait | [Unsplash image](https://images.unsplash.com/photo-1612531385446-f7e6d131e1d0) |
| `hospital-apollo.jpg` | Apollo listing and details | [Unsplash image](https://images.unsplash.com/photo-1764885517847-79d62138cc58) |
| `hospital-yashoda.jpg` | Yashoda listing and details | [Unsplash image](https://images.unsplash.com/photo-1580615631392-aeb060d526e4) |
| `hospital-kims.jpg` | KIMS listing and details | [Unsplash image](https://images.unsplash.com/photo-1777269749032-d8d458ae594d) |
| `hospital-aster-prime.jpg` | Aster Prime listing and details | [Unsplash image](https://images.unsplash.com/photo-1771574204208-b47e2d863bc5) |
| `home-featured-care.jpg` | Home screen featured-care banner | [Unsplash image](https://images.unsplash.com/photo-1666886573531-48d2e3c2b684) |

The app references these files through static `require(...)` calls in
`src/data/mockImages.ts`. Johnson Oduri's existing avatar was intentionally
left unchanged and remains sourced remotely from `src/data/mockProvider.ts`.

New local images added to this folder must also be referenced with a static
`require(...)` for Expo/Metro to bundle them. App launcher assets are separate
and already referenced from `app.json`: `assets/images/icon.png`,
`splash-icon.png`, `android-icon-foreground.png`, `android-icon-background.png`,
`android-icon-monochrome.png`, and `favicon.png`.