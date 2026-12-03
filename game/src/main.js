// Blend & Brew — boot.
//
// Reads `?seed=` (default 7) and `?shot=` from the URL, builds one game,
// wires the input, and shows the right screen. A `?shot=` URL is a
// frozen frame for screenshots: it skips the title screen and drives
// the game to that state. Plain play shows the title first.
import { createGame, isDone } from './game.js';
import { render, showScreen, showHowTo } from './render.js';
import { bindInput } from './input.js';
import { applyShot } from './shots.js';
import { beep } from './audio.js';

const params = new URLSearchParams(window.location.search);
const seed = Number.parseInt(params.get('seed') || '7', 10) || 7;
const shot = params.get('shot') || '';

let game = createGame(seed);

function restart() {
  // Rebuild the game in place so the input handlers (bound once to
  // this object) keep working — no rebinding, no indirection.
  Object.assign(game, createGame(seed));
  render(game);
  showScreen('play');
}

bindInput(game, restart);

if (shot) {
  applyShot(game, shot);
  render(game);
  if (shot === 'howto') showHowTo(true);
  if (isDone(game)) beep('win');
} else {
  render(game);
  showScreen('title');
}
