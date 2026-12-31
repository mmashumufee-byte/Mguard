# Mguard

An open-source, voice-first trip check-in prototype for women travelling alone in India.

**[Try the live demo](https://mmashumufee-byte.github.io/Mguard/)** · [Report a problem or suggest an improvement](https://github.com/mmashumufee-byte/Mguard/issues)

> **Practice only:** This is a fictional route and message-preview demonstration. It is not an emergency service. It does not track a location, send messages, contact emergency services or listen for voice commands. Do not rely on it for real-world safety.

## Why this project?

Travellers may want a simple way to express their trip status in the language they are comfortable using. Mguard explores a low-friction interface with large controls, short messages and optional spoken playback. The current goal is to learn from users and improve accessibility.

## What works today

- Three trip stages: starting, on the way, and arrived.
- Preset messages in English, Kannada and Hindi.
- A read-aloud control using the browser's speech synthesis feature.
- Visible message text when a voice is unavailable.
- A static demo without an account, application back end or API key.

Device speech services vary and may use an online voice service. Do not enter or share personal information.

## Try it locally

1. Download the repository as a ZIP from the Code menu.
2. Extract it, keeping `index.html`, `styles.css` and `app.js` in the same directory.
3. Open `index.html` in a browser.
4. Choose a trip stage and language. Use Read aloud, then Stop if playback is active.

No Docker installation is needed for the basic demo.

## How it is built

| File | Purpose |
|---|---|
| `index.html` | Trip status controls, language selection and message preview |
| `styles.css` | Layout, colors and responsive styling |
| `app.js` | Nine message combinations and speech playback |

## Help improve Mguard

Try the demo using a fictional trip on a phone or computer. What was clear? What was confusing? Did your selected voice play? Please use [GitHub Issues](https://github.com/mmashumufee-byte/Mguard/issues) to share device/browser, selected language, steps and expected vs. actual result.

Do not post real travel routes, phone numbers, names or other personal details. See [CONTRIBUTING.md](CONTRIBUTING.md) for a simple guide.

### Next steps (not yet shipped)

- Gather feedback on the mobile controls and message wording.
- Check whether each language's text and audio work across common browsers.
- Improve helpful fallback messages when a voice cannot play.
- Add documented repeatable tests for the message combinations.

## License

[MIT](LICENSE)
