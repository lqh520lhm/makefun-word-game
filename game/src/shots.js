// Blend & Brew — the screenshot driver.
//
// `?shot=` picks a frozen frame for the screenshots, always through the
// real game functions — a shot state is a real game state, never faked
// DOM. main.js renders after this runs; for 'howto' it opens the panel
// after rendering, because render() always closes it first.
//
// cover: order 1, fresh, empty tiles, score 0 — the twist at a glance.
// howto: the same, with the how-to panel open.
// mid:   three dishes served, then one wrong guess with coloured
//        feedback on order 4, and the next blend half-typed.
// end:   a finished shift: 8 served, 2 burned, score and rank showing.
import { currentOrder, enterWord, submitGuess, typeLetter } from './game.js';

function wrongGuessFor(game) {
  // The blend spelled backwards: same length, never the answer
  // (no blend in the list is a palindrome), so it always misses.
  return currentOrder(game).blend.split('').reverse().join('');
}

function serveCurrent(game) {
  enterWord(game, currentOrder(game).blend);
  submitGuess(game);
}

function burnCurrent(game) {
  for (let i = 0; i < 3; i++) {
    enterWord(game, wrongGuessFor(game));
    submitGuess(game);
  }
}

export function applyShot(game, shot) {
  if (shot === 'cover' || shot === 'howto') {
    return; // fresh game, order 1, empty tiles
  }
  if (shot === 'mid') {
    serveCurrent(game);
    serveCurrent(game);
    serveCurrent(game);
    enterWord(game, wrongGuessFor(game));
    submitGuess(game);
    const target = currentOrder(game).blend;
    for (const ch of target.slice(0, 3)) typeLetter(game, ch);
    return;
  }
  if (shot === 'end') {
    // Serve all but the 3rd and 7th orders, so the end screen shows
    // both a streak and a couple of burned dishes.
    for (let n = 0; n < game.orders.length; n++) {
      if (n === 2 || n === 6) burnCurrent(game);
      else serveCurrent(game);
    }
    return;
  }
}
