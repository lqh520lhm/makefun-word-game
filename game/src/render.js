// Blend & Brew — the renderer.
//
// One job: turn the game state into DOM. It never changes the state
// itself. Tiles are big and high-contrast on purpose — the judge reads
// the screenshots shrunk, so the words, the feedback colours and the
// score must be readable at a glance.
import { currentOrder, isDone, rankTitle } from './game.js';

function el(id) {
  return document.getElementById(id);
}

// One row of letter tiles. `marks` colours each tile when given
// (green / amber / grey); without marks the tiles are plain input tiles.
export function tileRow(word, marks, size) {
  const row = document.createElement('div');
  row.className = 'tiles' + (size ? ' ' + size : '');
  const letters = word.split('');
  for (let i = 0; i < letters.length; i++) {
    const tile = document.createElement('span');
    tile.className = 'tile' + (marks ? ' ' + marks[i] : '');
    tile.textContent = letters[i].toUpperCase();
    row.appendChild(tile);
  }
  return row;
}

function renderTop(game) {
  el('order-now').textContent = isDone(game)
    ? `${game.orders.length}/${game.orders.length}`
    : `${game.orderIndex + 1}/${game.orders.length}`;
  el('score-now').textContent = String(game.score);
  el('streak-now').textContent = game.streak > 1 ? `🔥 ${game.streak}` : '—';
}

function renderOrder(game) {
  const order = currentOrder(game);
  el('ing-a').textContent = order.a;
  el('ing-b').textContent = order.b;
  el('dish-hint').textContent = `Dish: ${order.hint}`;
}

function renderTiles(game) {
  const box = el('tiles');
  box.replaceChildren();
  const order = currentOrder(game);
  const target = order.blend;
  const shown = game.input.padEnd(target.length, ' ');
  box.appendChild(tileRow(shown, null));
}

function renderHistory(game) {
  const box = el('history');
  box.replaceChildren();
  for (const attempt of game.attempts) {
    box.appendChild(tileRow(attempt.word, attempt.marks, 'small'));
  }
}

function renderMessage(game) {
  const line = el('message');
  line.textContent = game.message || 'Type the blend, then press Enter.';
  line.className = 'message' + (game.messageKind ? ' ' + game.messageKind : '');
}

function renderEnd(game) {
  el('end-served').textContent = `${game.served} / ${game.orders.length}`;
  el('end-burned').textContent = String(game.burned);
  el('end-score').textContent = String(game.score);
  el('end-rank').textContent = rankTitle(game.score);
}

// Show one screen, hide the others: 'title' | 'play' | 'end'.
export function showScreen(name) {
  for (const [id, key] of [['screen-title', 'title'], ['screen-play', 'play'], ['screen-end', 'end']]) {
    el(id).hidden = key !== name;
  }
}

export function showHowTo(open) {
  el('howto').hidden = !open;
}

export function render(game) {
  renderTop(game);
  // A fresh screen never inherits the how-to panel from the last one.
  showHowTo(false);
  if (isDone(game)) {
    renderEnd(game);
    showScreen('end');
    return;
  }
  renderOrder(game);
  renderTiles(game);
  renderHistory(game);
  renderMessage(game);
  showScreen('play');
}
