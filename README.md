<div align="center">
  <img src="icons/icon128.png" alt="Logo" width="120" height="120">
  
  # Universal Video Speed Controller
  
  <p>
    <strong>A lightweight, ultra-powerful Chrome extension to control the playback speed of ANY HTML5 video (up to 16x).</strong>
  </p>

  [![Manifest V3](https://img.shields.io/badge/Manifest-V3-success)](#)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

---

## Screenshots

<div align="center">
  <img src="Screenshot%202026-07-08%20172341.png" alt="Popup UI" width="300">
</div>

## Why isn't this on the Chrome Web Store?

Google requires a one-time developer registration fee of $5 to publish extensions on the Chrome Web Store. Since I'm just a teen and don't have any bank account so I couldn't register, and my parents are strict, I'm an Indian btw!🙂

But you can easily install it in 30 seconds using Chrome's built-in Developer Mode (see below).

## Installation (Developer Mode)

Since this is distributed directly via GitHub, you'll need to load it manually in Chrome:

1. **Download** the latest `.zip` file from the [Releases](https://github.com/silent-killer07/Universal-Video-Speed-Controller/releases) page and extract it to a folder on your computer.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Toggle **Developer mode** ON (in the top right corner of the page).
4. Click the **Load unpacked** button (top left).
5. Select the folder you just downloaded/extracted.
6. Boom! Pin the extension to your toolbar (click the puzzle piece icon) and you are ready to go.

## Key Features

- **Bypass Strict DRM Players**: Uses advanced injection (`Object.defineProperty` overrides) to prevent strict video players from forcefully resetting your speed back to 1x when you pause or seek.
- **Universal Compatibility**: Works on **any** website using an HTML5 `<video>` element, seamlessly injecting into all iframes.
- **Pitch Preservation**: Prevents the "chipmunk" audio effect at high speeds by preserving original audio pitch.
- **Zero Memory Footprint**: Doesn't aggressively save your preferences. It gives you a clean slate at 1x speed every time you open a new video or refresh the page.
- **Premium UI**: Features a sleek, modern popup interface with a custom slider and quick preset buttons.
- **Privacy First**: Fully open-source, asks for zero unnecessary permissions, and executes entirely offline in your browser.

## Tech Stack

- **Extension API**: Manifest V3
- **Core logic**: Vanilla JavaScript (`content.js`, `inject.js`, `popup.js`)
- **Styling**: Pure CSS3 (`popup.css`)

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request.

## License

This project is [MIT](LICENSE) licensed.

---
<div align="center">
  <i>Built with love.</i>
</div>
