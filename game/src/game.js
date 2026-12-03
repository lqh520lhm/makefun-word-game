// Blend & Brew — the state machine.
//
// One game is a shift of ORDER_COUNT orders. Each order hands the player
// two ingredient words; the player types the blend they fuse into.
// Three attempts per order. A served dish scores 100, minus 20 for each
// failed attempt on that order, plus a streak bonus of 5 per dish in the
// current streak. A burned order (3 misses) resets the streak and moves on.
import { WORDS, ORDER_COUNT, MAX_ATTEMPTS } from './words.js';

// Small seeded PRNG (mulberry32) so a `?seed=` game always serves the
// same orders in the same order — screenshots stay reproducible.
export function mulberry32(seed) {
  let t = seed >>> 0;
  return function next() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick the orders for one game: a seeded shuffle of the word list,
// first ORDER_COUNT entries.
export function pickOrders(seed) {
  const rand = mulberry32(seed);
  const pool = WORDS.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, ORDER_COUNT);
}

export function createGame(seed) {
  return {
    seed,
    orders: pickOrders(seed),
    orderIndex: 0,
    score: 0,
    streak: 0,
    served: 0,
    burned: 0,
    input: '',
    // Attempts on the current order: { word, marks } per wrong guess.
    attempts: [],
    status: 'playing', // 'playing' | 'done'
    message: '',
    messageKind: '', // '' | 'good' | 'bad' | 'info'
  };
}

export function currentOrder(game) {
  return game.orders[game.orderIndex];
}

export function isDone(game) {
  return game.status === 'done';
}

// Move to the next order, or end the shift when the last one is served.
function advance(game) {
  game.orderIndex += 1;
  game.attempts = [];
  game.input = '';
  if (game.orderIndex >= game.orders.length) {
    game.status = 'done';
    game.message = '';
  }
}

// Per-letter feedback for a guess against the target blend.
// Green: right letter, right place. Amber: in the blend, wrong place.
// Grey: not in the blend. Duplicate letters are counted, so a guess
// cannot earn more ambers for a letter than the blend holds.
export function letterFeedback(guess, target) {
  const marks = new Array(guess.length).fill('grey');
  const left = {};
  for (let i = 0; i < target.length; i++) {
    if (guess[i] === target[i]) {
      marks[i] = 'green';
    } else {
      left[target[i]] = (left[target[i]] || 0) + 1;
    }
  }
  for (let i = 0; i < guess.length; i++) {
    if (marks[i] === 'green') continue;
    const ch = guess[i];
    if (left[ch] > 0) {
      marks[i] = 'amber';
      left[ch] -= 1;
    }
  }
  return marks;
}

export function typeLetter(game, ch) {
  if (game.status !== 'playing') return false;
  const target = currentOrder(game).blend;
  if (game.input.length >= target.length) return false;
  if (!/^[a-z]$/.test(ch)) return false;
  game.input += ch;
  // Typing again clears a stale hint so the line never contradicts the tiles.
  if (game.messageKind === 'info') {
    game.message = '';
    game.messageKind = '';
  }
  return true;
}

export function eraseLetter(game) {
  if (game.status !== 'playing') return false;
  if (game.input.length === 0) return false;
  game.input = game.input.slice(0, -1);
  return true;
}

// Type a whole word at once (used by the screenshot driver and tests;
// the player path goes through typeLetter one key at a time).
export function enterWord(game, word) {
  if (game.status !== 'playing') return false;
  const target = currentOrder(game).blend;
  game.input = String(word).toLowerCase().replace(/[^a-z]/g, '').slice(0, target.length);
  return true;
}

// Submit the typed blend. Returns a small result the renderer and the
// sound layer read; the game state itself is the source of truth.
export function submitGuess(game) {
  if (game.status !== 'playing') return { ok: false, reason: 'done' };
  const order = currentOrder(game);
  const target = order.blend;
  const guess = game.input;
  if (guess.length < target.length) {
    game.message = `The blend needs ${target.length} letters — ${target.length - guess.length} more.`;
    game.messageKind = 'info';
    return { ok: false, reason: 'short' };
  }
  if (guess === target) {
    const failed = game.attempts.length;
    game.streak += 1;
    const points = 100 - 20 * failed + 5 * game.streak;
    game.score += points;
    game.served += 1;
    game.message = `Served! ${order.a} + ${order.b} = ${target}  (+${points})`;
    game.messageKind = 'good';
    advance(game);
    return { ok: true, served: true, points };
  }
  const marks = letterFeedback(guess, target);
  game.attempts.push({ word: guess, marks });
  game.input = '';
  if (game.attempts.length >= MAX_ATTEMPTS) {
    game.streak = 0;
    game.burned += 1;
    game.message = `Burned! The blend was ${target}. The customer walks out.`;
    game.messageKind = 'bad';
    advance(game);
    return { ok: true, served: false, burned: true, marks };
  }
  const left = MAX_ATTEMPTS - game.attempts.length;
  game.message = left === 1 ? 'One try left — taste the letters!' : `${left} tries left — check the colours.`;
  game.messageKind = 'bad';
  return { ok: true, served: false, marks };
}

// The rank title on the end screen.
export function rankTitle(score) {
  if (score >= 1100) return 'Master Chef';
  if (score >= 900) return 'Head Chef';
  if (score >= 650) return 'Sous Chef';
  if (score >= 400) return 'Line Cook';
  return 'Kitchen Hand';
}
