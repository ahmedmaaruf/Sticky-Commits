// ┌───────────────────────────────────────────────────────────┐
// │  🎛️  Sticker Wall settings — the only file admins edit.   │
// └───────────────────────────────────────────────────────────┘
window.STICKER_WALL = {
  // Big puffy title at the top of the page.
  title: 'Sticky Commits',

  // The title's gradient, left → right (2 or more hex colours).
  titleGradient: ['#5b4bff', '#a04dff', '#ff5fa2'],

  // Shown under the title.
  tagline: 'One sticker wall for every stage — every sticker is a pull request.',

  // Who the wall is for (shown as a little chip and in the footer).
  className: 'Informatics students',

  // "owner/repo" on GitHub — used for the GitHub links on the site.
  repo: 'ahmedmaaruf/Sticky-Commits',
  branch: 'main',

  // Demo stickers: true, false, or 'auto' (shown only until 5 real stickers exist).
  showDemoCards: 'auto',

  // Stickers to keep off the wall for now (their folder names, e.g. 'some-username').
  // The files stay in the repo and their likes are kept; remove a name to bring it back.
  hiddenStickers: ['thephenomenalone1'],

  // Stickers added within this many days get a "NEW!" starburst.
  newBadgeDays: 4,

  // 🏆 The contest. Likes only count between `start` and `end`
  // (also set the same dates in Supabase — see "CONTEST DATES" in supabase/setup.sql).
  // Times include the time zone (+03:00), so everyone sees the same deadline.
  contest: {
    enabled: true,
    // ⏸️ On hold: while this is here, the countdown is replaced by this notice and
    // likes are paused. To restart, set new `start` / `end` dates below (and in
    // Supabase), then delete this whole `onHold` block.
    onHold: {
      when: 'January 2027',
      title: 'The contest moves to January 2027',
      message: "We're running a little late sharing access codes with Stage 2 and Stage 3 Informatics students, so the contest is on hold until they can join too. Once they're in, the contest starts again in January 2027 with a new countdown, so everyone gets a fair shot at the prize. Until then, you can still add your sticker and explore the wall.",
    },
    start: '2026-11-13T00:00:00+03:00',
    end: '2026-12-01T23:59:59+03:00',
    prize: '1 month of Claude',
    prizeDetail: 'A one-month Claude subscription for the maker of the most-loved sticker.',
  },

  // Shared, anonymous likes & comments (Supabase → Project Settings → API).
  // Until this is filled in, likes are only saved in each visitor's own browser.
  supabase: {
    url: 'https://weihvbmqxvrhnrgzopep.supabase.co',
    anonKey: 'sb_publishable_8dd14G_vPj7Sv7djxnWYJQ_THzI_mdA', // the "publishable" key — it's safe to commit
  },
};
