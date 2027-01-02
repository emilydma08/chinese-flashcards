# Chinese Flashcards

Flashcards for recognizing Chinese characters on signs, plus the Japanese forms
that differ: 504 characters in 42 sets of 12. Recognition only, no handwriting or
grammar. The full list is in [character-list.md](character-list.md).

- **Daily rounds** bring back due cards, then add new ones, up to 25 at a time.
- **Set rounds** repeat any open set as often as you like, in a new order each time.
- Every round ends with a summary: correct, wrong, accuracy, time, and each card's status.
- **Practice time** shows during a round, with today, this week, total and daily average on Home.
- Example phrases show their pinyin (romaji for Japanese) and can be played out loud.
- Progress syncs across devices through Firebase and works offline.

## Run it

Needs Node 24 or newer.

```sh
npm install
npm run dev      # local site with live reload
npm test         # scheduling, rounds and sync logic
npm run build    # production build in dist/
```

## Publish on GitHub Pages

1. In the GitHub repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The workflow tests, builds and publishes the site to
   `https://<username>.github.io/chinese-flashcards/`.

If the repository is renamed, change `base` in `vite.config.js` to match.

## Turn on sync

Until this is done, progress is saved in one browser only.

1. Create a project in the [Firebase console](https://console.firebase.google.com). Analytics isn't needed.
2. **Database:** open **Firestore Database**, create a database in production mode, then replace
   the contents of its **Rules** tab with [firestore.rules](firestore.rules) and publish.
3. **Account:** open **Authentication**, enable **Email/Password**, and add yourself under **Users**.
4. **Close sign-ups:** in **Authentication > Settings > User actions**, turn off account creation.
5. **Config:** in **Project settings > Your apps**, add a web app and copy its `firebaseConfig`
   object into [src/storage/firebaseConfig.js](src/storage/firebaseConfig.js) in place of `null`.
6. Publish, then sign in once on each device. On an iPhone, Safari and the Home Screen app
   are separate and each need a sign-in.

The config values are public identifiers, not secrets. The rules protect the data.

## How it's organized

| Path | What it does |
|---|---|
| `src/data/decks.js` | The cards |
| `src/lib/schedule.js` | Unlocking, review spacing, card status |
| `src/lib/rounds.js` | Building, shuffling, answering and summarizing rounds |
| `src/lib/stopwatch.js` | Timing a round, with a pause after a minute without a tap or key |
| `src/lib/progress.js` | The shape of saved progress, how it changes, and its totals |
| `src/storage/` | Saving to Firebase or the browser, and rounds in progress |
| `src/pages/`, `src/components/` | The interface |

## Rules to keep when editing

- Never change a card's `id`, or the storage key in `src/storage/localStore.js`. Saved progress depends on both.
- Only a new or due card can move up a level. In extra practice, a miss brings the card back
  tomorrow and a correct answer only counts in the stats.
- Only finished rounds count toward the daily goal.
