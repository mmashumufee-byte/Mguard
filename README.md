# Mguard

Mguard is a voice-first check-in prototype for women travelling solo in India. Choose a trip stage and hear a sample update in English, Kannada or Hindi.

**Practice only.** The route is fictional. This demo cannot track a trip, send a message, contact emergency services or listen for voice commands. Do not rely on it for help.

## Try it

1. Select **Code → Download ZIP** on GitHub and extract the ZIP.
2. Open `index.html` in your browser. Keep `styles.css` and `app.js` in the same folder.
3. Select **Starting**, **On my way** or **Arrived**. Choose a language.
4. Press **Read aloud**. Press **Stop** during playback to end it.

Speech uses the browser's speech synthesis feature. Some devices lack a matching voice or use an online voice service. The text stays visible if speech fails. This demo uses only preset messages and asks for no personal details.

## How it works

- `index.html` contains the controls and an illustrative route.
- `styles.css` controls spacing, colours and layout.
- `app.js` selects one of nine messages and manages playback.

No installation, Docker setup or API keys are required.

## Feedback

Please open an issue with your device, browser, language, the steps you tried, what you expected and what happened. Suggestions for clearer wording are welcome. Keep real travel routes, contact details and personal information out of public issues.
