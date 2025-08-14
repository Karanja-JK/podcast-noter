# Podcast Noter Chrome Extension

Podcast Noter is a productivity-focused Chrome extension designed for professionals and lifelong learners who listen to podcasts while working. Effortlessly capture timestamps and jot down quick notes on interesting moments—without breaking your workflow. Whether you’re listening on Spotify, YouTube, or another platform, Podcast Noter helps you revisit key insights with ease.

---

## 🚀 Features

- **One-Click Timestamp Capture:** Instantly grab the current playback time from any podcast or video player (audio/video elements).
- **Quick Note-Taking:** Add a short note alongside each timestamp for context and easy recall.
- **Keyboard Shortcut:** Use `Ctrl+Shift+S` (or `Cmd+Shift+S` on Mac) to capture timestamps without leaving your current tab.
- **Recent Notes Panel:** View your five most recent notes directly in the extension popup.
- **Persistent Storage:** All notes are saved locally in your browser for privacy and quick access.
- **Spotify Authentication (Beta):** Ready for future integration with Spotify’s API for richer playback control.

---

## 🎯 Use Case

> “I often listen to podcasts while coding or researching. When I hear something insightful, I want to quickly mark the moment and jot a note—without pausing my work or losing focus. Podcast Noter lets me do just that, so I can revisit and reflect during my downtime.”

---

## 🛠️ Installation

1. **Clone or Download this Repository**
2. **Open Chrome and Navigate to `chrome://extensions/`**
3. **Enable Developer Mode**
4. **Click ‘Load unpacked’ and select this project folder**
5. **Pin the Podcast Noter icon for easy access**

---

## 📝 Usage

1. **Start playing a podcast or video in your browser.**
2. **When you hear something noteworthy:**
   - Press `Ctrl+Shift+S` (Windows/Linux) or `Cmd+Shift+S` (Mac) to capture the current timestamp.
   - Open the Podcast Noter popup, add a quick note, and click ‘Save Note’.
3. **Review your recent notes anytime from the popup.**

---

## 🧩 Architecture

- [`background.js`](background.js): Handles global commands and timestamp capture.
- [`content.js`](content.js): Extracts the current playback time from audio/video elements on any page.
- [`popup.js`](popup.js): Manages the popup UI, note storage, and Spotify authentication.
- [`popup.html`](popup.html) & [`style.css`](style.css): Provide a clean, responsive user interface.
- [`manifest.json`](manifest.json): Chrome extension manifest (MV3).

---

## 🌐 Platform Support

- **Works on any site with HTML5 audio or video elements.**
- **Ready for future integration with Spotify and YouTube APIs.**

---

## 🛡️ Privacy

Podcast Noter stores all your notes locally in your browser. No data is sent to external servers.

---

## 🏗️ Roadmap

- [ ] Direct integration with Spotify and YouTube APIs for richer context and playback control.
- [ ] Export notes to Markdown or Notion.
- [ ] Tagging and search functionality.
- [ ] Cross-device sync (optional).

---

## 🤝 Contributing

Pull requests and feature suggestions are welcome! Please open an issue to discuss your ideas.

---

## 📄 License

MIT License

---

**Built for productivity-driven podcast lovers. Never lose a great idea again.**
