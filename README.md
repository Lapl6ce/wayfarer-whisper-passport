# Wayfarer Whisper Passport

YOUR ROLE: FRONTEND. Build only workstream 1 in Lovable. Do not use Lovable Cloud.

Make a laptop-first, responsive playful travel journal with a stylized map (no maps API), scene view and passport. Show reply, translation, requested hint, heard words, phrases, At home / Here / What to do, sourced trap alerts and stamps. No answer buttons or chat box.

Poll {VITE_API_URL}/state every 1.5 seconds without overlapping requests. State controls map/scene; navigation can open passport. Include loading and error states. Without VITE_API_URL, use mock state with mock-only preview controls.

A Start Game button enables speechSynthesis. Use replyLang and speechRate, and show when speaking.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4119b4e4-a028-45b9-9b58-bc7457652ab7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
