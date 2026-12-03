// Blend & Brew — input.
//
// Keyboard typing plus an on-screen keyboard, both driving the same
// game functions. Enter submits, Backspace erases, letters type.
// Every key press is one game call and then one render — nothing else.
import { typeLetter, eraseLetter, submitGuess, isDone } from './game.js';
import { render, showHowTo } from './render.js';
import { beep } from './audio.js';

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

// Build the on-screen keyboard once. Letter keys feed typeLetter;
// the wide keys submit or erase.
export function buildKeyboard(onPress) {
  const board = document.getElementById('keyboard');
  board.replaceChildren();
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'keyrow';
    for (const ch of row) {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.textContent = ch.toUpperCase();
      key.dataset.letter = ch;
      key.addEventListener('click', () => onPress(ch));
      rowEl.appendChild(key);
    }
    board.appendChild(rowEl);
  }
  const actionRow = document.createElement('div');
  actionRow.className = 'keyrow';
  const enter = document.createElement('button');
  enter.type = 'button';
  enter.className = 'key wide';
  enter.textContent = 'SERVE ⏎';
  enter.addEventListener('click', () => onPress('Enter'));
  const erase = document.createElement('button');
  erase.type = 'button';
  erase.className = 'key wide';
  erase.textContent = '⌫ ERASE';
  erase.addEventListener('click', () => onPress('Backspace'));
  actionRow.appendChild(enter);
  actionRow.appendChild(erase);
  board.appendChild(actionRow);
}

// Wire every control on the page to one game. `restart` starts a fresh
// game with the same seed list (the Play Again button uses it).
export function bindInput(game, restart) {
  const press = (key) => {
    if (isDone(game)) return;
    // While the how-to panel is open, Enter closes it instead of
    // submitting a half-typed blend behind it.
    if (!document.getElementById('howto').hidden) {
      if (key === 'Enter' || key === 'Escape') showHowTo(false);
      return;
    }
    if (key === 'Enter') {
      const before = game.attempts.length;
      const result = submitGuess(game);
      if (result.ok && result.served) beep('good');
      else if (result.ok && result.burned) beep('burn');
      else if (result.ok && game.attempts.length > before) beep('bad');
      else if (!result.ok) beep('click');
      render(game);
      return;
    }
    if (key === 'Backspace') {
      if (eraseLetter(game)) beep('click');
      render(game);
      return;
    }
    if (/^[a-z]$/.test(key) && typeLetter(game, key)) {
      beep('type');
      render(game);
    }
  };

  buildKeyboard(press);

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Enter' || event.key === 'Backspace' || event.key === 'Escape') {
      event.preventDefault();
      press(event.key);
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      press(event.key.toLowerCase());
    }
  });

  document.getElementById('howto-open').addEventListener('click', () => showHowTo(true));
  document.getElementById('howto-close').addEventListener('click', () => showHowTo(false));
  document.getElementById('play-again').addEventListener('click', () => restart());
  document.getElementById('title-play').addEventListener('click', () => {
    document.getElementById('screen-title').hidden = true;
    document.getElementById('screen-play').hidden = false;
  });
}
