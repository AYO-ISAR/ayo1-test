# ayo1-test — J.A.R.V.I.S.

Ein eigener Jarvis-artiger KI-Assistent im Iron-Man-Stil: Chat per Text oder Sprache, angetrieben von der Anthropic API.

## Setup (Vercel)

1. Repo auf Vercel deployen (statisches `index.html` + Serverless Function unter `api/chat.js`).
2. In den Vercel-Projekteinstellungen unter **Environment Variables** einen Eintrag anlegen:
   - `ANTHROPIC_API_KEY` = dein Anthropic API-Key
3. Nach dem Deploy Seite öffnen, Mikrofon-Button für Spracheingabe nutzen oder einfach tippen.

## Lokal testen

```
vercel dev
```

(benötigt die Vercel CLI und den gesetzten `ANTHROPIC_API_KEY` in `.env` oder der Shell)
