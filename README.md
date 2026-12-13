# Hide Getting Started

A lightweight [Spicetify](https://spicetify.app/) extension that removes Spotify's **Getting started** onboarding checklist from both the top navigation bar (`3/5` progress ring) and the Home page shelf.

| Before | After |
| :---: | :---: |
| ![Before](assets/before.jpg) | ![After](assets/after.png) |

## Why?

Spotify's onboarding checklist can get stuck (for example, when the **Watch a video** step is broken or unavailable in your region), leaving the `Getting started` shelf and top-bar progress ring permanently on screen.

Instead of hiding elements with fragile CSS selectors, this extension sets Spotify's own `onboarding-checklist-completed-at` key in `Spicetify.Platform.LocalStorageAPI`, so Spotify cleanly unmounts both components on its own.

## Installation

### Spicetify Marketplace (Recommended)

1. Open **Marketplace** inside Spotify.
2. Go to the **Extensions** tab and search for **Hide Getting Started**.
3. Click **Install** and reload Spotify.

### Manual

1. Download [`hide-getting-started.js`](hide-getting-started.js) into your Spicetify `Extensions` folder:
   - **Windows:** `%appdata%\spicetify\Extensions\`
   - **macOS / Linux:** `~/.config/spicetify/Extensions/`
2. Enable and apply:
   ```bash
   spicetify config extensions hide-getting-started.js
   spicetify apply
   ```

## License

[MIT](LICENSE)
