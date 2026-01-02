# Sixty Six

A 66-day commitment window. Pick one thing. Show up. Reach the end.

## Intent

Research suggests it takes about 66 days for a new behavior to become automatic. Sixty Six is not a habit tracker with streaks, badges, or penalties. It's a simple commitment window.

The design philosophy:

- **Progress only moves forward.** Missed days stay unmarked. They don't reset anything.
- **No judgment.** The interface remains neutral whether you mark a day or not.
- **Quiet completion.** Day 66 arrives. A gentle message appears. That's it.

This project helps someone build momentum by reducing commitment to its simplest form: showing up, long enough.

## How It Works

1. On first visit, you're asked to optionally name your commitment.
2. A 66-day grid appears. The current day is subtly highlighted.
3. You can mark today's square once. That's the only action.
4. When Day 66 passes, a quiet completion message appears.

## Data Storage

All data is stored in your browser's localStorage:

- `startDate` - When you began (ISO date string)
- `markedDays` - Array of dates you marked (ISO date strings)
- `habitName` - Optional name for your commitment
- `hasStarted` - Whether you've begun the journey

No data leaves your device. There's no backend, no authentication, no analytics.

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel will detect Next.js and deploy automatically

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Technical Details

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Persistence:** localStorage only
- **Accessibility:** Keyboard navigable, respects prefers-reduced-motion

## License

MIT
