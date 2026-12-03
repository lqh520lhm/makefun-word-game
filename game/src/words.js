// Blend & Brew — the word list.
//
// Every entry is a real portmanteau: two everyday words fused into one
// blend word. Hand-written for this game; no proper nouns, no brands,
// no event names. `hint` tells the player what the finished dish means,
// never the blend itself.
export const WORDS = [
  { a: 'smoke', b: 'fog', blend: 'smog', hint: 'dirty city air' },
  { a: 'breakfast', b: 'lunch', blend: 'brunch', hint: 'a late-morning meal' },
  { a: 'motor', b: 'hotel', blend: 'motel', hint: 'a roadside sleep stop' },
  { a: 'spoon', b: 'fork', blend: 'spork', hint: 'one tool, two jobs' },
  { a: 'glamorous', b: 'camping', blend: 'glamping', hint: 'camping, but fancy' },
  { a: 'web', b: 'seminar', blend: 'webinar', hint: 'a class on your screen' },
  { a: 'web', b: 'log', blend: 'blog', hint: 'a diary the whole web can read' },
  { a: 'frozen', b: 'yogurt', blend: 'froyo', hint: 'a swirly cold treat' },
  { a: 'chill', b: 'relax', blend: 'chillax', hint: 'do nothing, calmly' },
  { a: 'bro', b: 'romance', blend: 'bromance', hint: 'best mates, close as brothers' },
  { a: 'friend', b: 'enemy', blend: 'frenemy', hint: 'smiles, but keeps score' },
  { a: 'gigantic', b: 'enormous', blend: 'ginormous', hint: 'really, really big' },
  { a: 'mock', b: 'documentary', blend: 'mockumentary', hint: 'a fake film that feels real' },
  { a: 'education', b: 'entertainment', blend: 'edutainment', hint: 'learning that feels like play' },
  { a: 'information', b: 'commercial', blend: 'infomercial', hint: 'an ad that teaches (and sells)' },
  { a: 'net', b: 'etiquette', blend: 'netiquette', hint: 'manners for the internet' },
  { a: 'work', b: 'alcoholic', blend: 'workaholic', hint: 'never leaves the office' },
  { a: 'stay', b: 'vacation', blend: 'staycation', hint: 'a holiday at home' },
  { a: 'costume', b: 'play', blend: 'cosplay', hint: 'dress up as your hero' },
  { a: 'fan', b: 'magazine', blend: 'fanzine', hint: 'a magazine made by fans' },
  { a: 'advertisement', b: 'editorial', blend: 'advertorial', hint: 'an ad dressed as news' },
  { a: 'emotion', b: 'icon', blend: 'emoticon', hint: 'a face made of punctuation' },
  { a: 'internet', b: 'citizen', blend: 'netizen', hint: 'a citizen of the web' },
  { a: 'malicious', b: 'software', blend: 'malware', hint: 'software with bad manners' },
  { a: 'free', b: 'software', blend: 'freeware', hint: 'software that costs nothing' },
  { a: 'biography', b: 'picture', blend: 'biopic', hint: 'a life story on screen' },
  { a: 'documentary', b: 'drama', blend: 'docudrama', hint: 'a true story, acted out' },
  { a: 'web', b: 'camera', blend: 'webcam', hint: 'an eye on your laptop' },
  { a: 'electronic', b: 'mail', blend: 'email', hint: 'letters at light speed' },
  { a: 'picture', b: 'element', blend: 'pixel', hint: 'the tiniest dot of a picture' },
  { a: 'modulator', b: 'demodulator', blend: 'modem', hint: 'the box that talks to the net' },
  { a: 'fantastic', b: 'fabulous', blend: 'fantabulous', hint: 'better than fabulous' },
  { a: 'between', b: 'teen', blend: 'tween', hint: 'not a kid, not a teen' },
  { a: 'drama', b: 'comedy', blend: 'dramedy', hint: 'tears with laughs' },
  { a: 'romantic', b: 'comedy', blend: 'romcom', hint: 'love, with jokes' },
  { a: 'situation', b: 'comedy', blend: 'sitcom', hint: 'jokes in the same living room' },
  { a: 'hungry', b: 'angry', blend: 'hangry', hint: 'angry because dinner is late' },
  { a: 'lion', b: 'tiger', blend: 'liger', hint: 'a big cat with two last names' },
  { a: 'zebra', b: 'donkey', blend: 'zonkey', hint: 'stripes on a donkey' },
  { a: 'phone', b: 'tablet', blend: 'phablet', hint: 'too big for a pocket, too small for a desk' },
];

// How many orders one game serves, and how many tries each order gets.
export const ORDER_COUNT = 10;
export const MAX_ATTEMPTS = 3;

// The kitchen stocks more blends than one game serves, so no two games
// taste the same.
export const TOTAL_WORDS = WORDS.length;
