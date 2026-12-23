import type { Project } from '../../types.ts'

/**
 * Thirteen Rows — dados do PRODUCT.md, do DESIGN.md, das specs em
 * docs/superpowers/specs e do código de decoarc/MPassiencia (2026-12-15). O
 * repositório se chama MPassiencia; o nome comercial é Thirteen Rows. As
 * imagens são os snapshots Roborazzi versionados em app/src/test/snapshots
 * (Galaxy Note 10 deitado); o ranking da vitória é o dado fixo do teste.
 */
export const thirteenRows: Project = {
  slug: 'thirteen-rows',
  title: 'Thirteen Rows',
  type: 'verified',
  status: 'published',
  summary:
    'A native Android solitaire game in Kotlin and Jetpack Compose: triple-deck Klondike with 156 cards, 13 columns and 12 foundations, played in landscape, offline, with no ads, unlimited undo and a personal ranking.',
  role: 'Solo developer',
  year: '2026',
  stack: ['Kotlin', 'Jetpack Compose', 'Android', 'Robolectric', 'Roborazzi'],
  cover: {
    src: '/images/projects/thirteen-rows.webp',
    alt: 'Thirteen Rows game table on a landscape phone: a leather top bar with points, moves, time and the Undo, Hint and Menu buttons; below it, on green felt, the stock with 65 cards, the waste, twelve empty foundations marked A and thirteen columns of 1 to 13 cards with only the last one face up',
    width: 1200,
    height: 568,
    thumbSrc: '/images/projects/thirteen-rows-800.webp',
    caption:
      'A fresh deal on the reference device, a Galaxy Note 10 held sideways: 14 positions across the top row and 13 columns below, all drawn in code.',
  },
  sections: [
    {
      heading: 'Problem and motivation',
      paragraphs: [
        'A family member played triple-deck solitaire every day on a games website, mostly on a phone held sideways, and the site’s ads had become tiresome. The goal was a native app that replaces the site without the player missing anything: same rules, same layout, no ads, no login and no data collection.',
        'The hard constraint is space: 14 positions across the top row and 13 columns below leave very small cards on a phone, and the players are mostly 40 and over. Legible rank and suit, and cards that are easy to hit, come before any decoration.',
      ],
    },
    {
      heading: 'Role and contributions',
      items: [
        'Wrote the game engine as a pure Kotlin module (core), with no Android dependency: rules for every pile, group moves, both draw modes, recycling the stock, hints, stuck-game detection, auto-finish and scoring.',
        'Built every screen in Jetpack Compose: home menu, New Game dialog, game table with tap-to-move and drag, in-game menu, win screen, ranking, options and how to play.',
        'Drew the cards, card back, felt and icons in code, and generated the sound effects with a Python script from the standard library, so every asset belongs to the project.',
        'Added a personal ranking per mode (draw 1 and draw 3) with the 10 best wins, scored by a final grade that combines points, moves and time.',
        'Wrote 107 tests for the engine and 106 for the app, including Roborazzi screenshots of the table on a small phone, the Note 10 and a tablet.',
      ],
      figures: [
        {
          src: '/images/projects/thirteen-rows-menu.webp',
          alt: 'Thirteen Rows home menu: the title in gold-trimmed small caps over green felt framed in stitched leather, a yellow Continue button and three outlined buttons, New Game, Ranking and How to Play, with sound and options chips in the corner',
          caption:
            'The home menu, styled as a card table: green felt, a stitched leather rim and lines printed in gold. Continue only appears when there is a saved game.',
          width: 1200,
          height: 568,
        },
        {
          src: '/images/projects/thirteen-rows-win.webp',
          alt: 'Thirteen Rows win screen: on the left, a cream receipt with points, moves, time and the final score of 52,340 under the title “You won!”; on the right, the player’s top-10 table with the new win highlighted in yellow in 3rd place',
          caption:
            'The win screen shows where the final score landed in the player’s top 10. The rows here are the fixed data of the screenshot test.',
          width: 1200,
          height: 600,
        },
      ],
    },
    {
      heading: 'Engineering decisions',
      items: [
        'Kotlin and Compose with the engine in its own module, instead of Kotlin Multiplatform from day one or a game engine: native, testable, and ready to move to KMP when the iOS port starts.',
        'Immutable game state: each move returns a new state, and the history doubles as the unlimited undo stack, including stock flips and automatic turns.',
        'Its own random number generator with Fisher–Yates instead of the platform’s, so the same game number deals the same table on Android and, later, on iOS. A test pins the deal of a few seeds.',
        'The full game, undo history included, saved with kotlinx.serialization after every move and when the app goes to the background, so a phone call or a closed app never loses a game.',
        'Game numbers drawn at random and never typed, and restarted games kept out of the ranking, so nobody replays a deal they already know to climb it.',
      ],
    },
    {
      heading: 'Technical challenges',
      items: [
        'Fitting long columns on a 411 dp tall screen: the overlap adapts per column, squeezing face-down cards first and face-up cards only down to a strip that still shows rank and suit, and the columns scroll only as a last resort.',
        'Tap-to-move that picks the best destination (foundation, then a column with cards, then an empty column for a King), with a light shake when no move is valid.',
        'Detecting a stuck game without interrupting play: the check runs only when the player asks for a hint, and looks at every position of a full pass through the stock.',
        'Calibrating the final score from a simulated player that always follows the first hint, which set the reference moves per mode; reference time is still an estimate until real wins come in.',
      ],
    },
    {
      heading: 'Results and current status',
      items: [
        'The full game is playable: both draw modes, hints, unlimited undo, auto-finish, sounds, options and the personal ranking, in landscape on phones and tablets.',
        'Version 0.1.0, not yet on the Play Store. The commercial name, Thirteen Rows, was chosen for the 13 columns; the store listing comes next.',
        'The interface is in Brazilian Portuguese only, with every string in strings.xml, ready for translation.',
        'Planned next: a portrait mode, a weekly global ranking and an iOS port that reuses the engine.',
      ],
    },
  ],
  links: [{ kind: 'repo', href: 'https://github.com/decoarc/MPassiencia' }],
}
