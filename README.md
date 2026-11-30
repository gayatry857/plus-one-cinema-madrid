# Plus One Cinema

A social cinema app concept for Madrid: find the right person, the right film and the right bar, so nobody has to watch alone.

**Try it now: https://plusonecinema6866.z1.web.core.windows.net/** (no sign-up, works on phones and laptops)

![Plus One Cinema welcome screen](docs/screenshot.png)

## The idea

Going to the cinema alone is easy to skip and awkward to arrange with strangers. Plus One matches people who want to see the same film, suggests a nearby bar for afterwards, and puts safety first (including women-only matching, and a choice of who you would like to meet).

## What the demo shows

- Sign-up with a simulated phone code, ID check and selfie by camera or file (pictures stay on your device and are not uploaded)
- Taste questions and matching with someone for a film and a drink afterwards
- A snapshot of films and showtimes at Madrid cinemas (30 November to 3 December 2026), with nearby bars
- Chat, tickets you can save, and a simulated payment step
- English and Spanish

This is a clickable prototype for a class project. The people are fictional. There is no backend, no real ID check and no money is taken. Film posters and brand logos belong to their owners and are shown only to illustrate the concept; the project is not affiliated with them.

## How it was built

I directed Claude Code (Anthropic's AI coding assistant) to build the prototype, making the product and design decisions myself. I am not a traditional developer.

- React and Vite, styled with Tailwind CSS
- Hosted on a Microsoft Azure Storage static website

## Run locally

```
npm install
npm run dev
```
