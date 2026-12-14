# Objection!

**Play it: https://mightybred.github.io/objection-daily/**

A daily courtroom game. Every day you get three short trial exchanges (easy, medium, hard) and have two tries each to make the right evidence objection. Miss, and the judge explains why. Finish all three to get a score, a rank, and a shareable emoji grid.

Built with plain HTML, CSS and JavaScript. No build step, no backend, no dependencies.

## How it plays

- Read the exchange and choose the best objection, or choose **No valid objection** when the testimony is proper.
- Two tries per case. A wrong pick gets an "Overruled" explanation.
- Scoring: 🟩 first try = 3, 🟨 second try = 2, 🟧 a valid but weaker objection = 1, 🟥 miss = 0. Perfect day = 9.
- Same three cases for everyone on a given day, rolling over at local midnight.
- Streaks and stats are stored in your browser's `localStorage`.

The rules are the U.S. Federal Rules of Evidence. Mock trial leagues and states modify them, so check your own rules. All scenarios are fictional and this is a learning game, not legal advice.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Preview any day's puzzle without affecting your streak: `?day=5`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Your game appears at `https://<your-username>.github.io/<repo-name>/` after a minute or so.

## Add or edit cases

All content lives in `data/cases.js`. Each case looks like this:

```js
{
  id: 'm26',          // unique
  diff: 1,            // 0 easy, 1 medium, 2 hard
  setting: 'State v. Doe, a burglary trial. The prosecutor is questioning a neighbor.',
  lines: [['Q', 'What did you see?'], ['A', 'A man told me he saw it.']],
  answer: 'hearsay',  // key from OBJECTIONS, or 'none' when the testimony is proper
  alt: 'personal',    // optional: another valid but weaker objection (1 point)
  why: 'Explanation shown after the case.',
  cite: 'FRE 801(c), 802',
  traps: { none: 'Optional custom explanation for a tempting wrong pick.' }
}
```

Then check your work:

```bash
node scripts/validate.js
```

Each tier cycles through its cases in a fixed shuffled order, so more cases means a longer stretch before repeats. The launch date (day 1) is set by `EPOCH` at the top of `app.js`.

## Contributing

Pull requests with new, original scenarios are welcome. Please keep every case fictional, cite the rule it turns on, and run the validator first.

## License

MIT. See `LICENSE`.
