import test from 'node:test';
import assert from 'node:assert/strict';
import { POSTER_BUBBLES } from '../data/posterData';
import {
  getBubbleById,
  getAdjacentBubbleId,
  getBubbleIndexInfo,
  getRegionalLanguageBubbleId,
  markBubbleVisited,
  shouldAutostartPoster,
  computePosterScale
} from './posterNavigation';

test('poster dataset contains all 25 interactive bubbles with unique IDs', () => {
  assert.equal(POSTER_BUBBLES.length, 25);
  const ids = new Set(POSTER_BUBBLES.map((b) => b.id));
  assert.equal(ids.size, 25);
});

test('getBubbleById returns matching bubble or null for unknown IDs', () => {
  const serments = getBubbleById('etape-842');
  assert.ok(serments);
  assert.equal(serments.badge, '842');
  assert.equal(getBubbleById('non-existent'), null);
  assert.equal(getBubbleById(null), null);
});

test('getAdjacentBubbleId wraps smoothly at start and end boundaries', () => {
  const firstId = POSTER_BUBBLES[0].id;
  const lastId = POSTER_BUBBLES[POSTER_BUBBLES.length - 1].id;

  assert.equal(getAdjacentBubbleId(firstId, 'prev'), lastId);
  assert.equal(getAdjacentBubbleId(lastId, 'next'), firstId);
  assert.equal(getAdjacentBubbleId(firstId, 'next'), POSTER_BUBBLES[1].id);
});

test('getBubbleIndexInfo reports 1-based position and total count', () => {
  const info = getBubbleIndexInfo('etape-842');
  assert.equal(info.total, 25);
  assert.ok(info.index > 1 && info.index <= 25);
});

test('getRegionalLanguageBubbleId maps numbers 1 through 6 accurately', () => {
  assert.equal(getRegionalLanguageBubbleId(1), 'lang-breton');
  assert.equal(getRegionalLanguageBubbleId(4), 'lang-occitan');
  assert.equal(getRegionalLanguageBubbleId(6), 'lang-corse');
  assert.equal(getRegionalLanguageBubbleId(99), null);
});

test('markBubbleVisited adds unseen IDs without duplicating existing ones', () => {
  const first = markBubbleVisited([], 'etape-842');
  assert.deepEqual(first, ['etape-842']);
  const duplicate = markBubbleVisited(first, 'etape-842');
  assert.deepEqual(duplicate, ['etape-842']);
  const second = markBubbleVisited(duplicate, 'lang-breton');
  assert.deepEqual(second, ['etape-842', 'lang-breton']);
});

test('shouldAutostartPoster detects ?autostart=1 or true in query string', () => {
  assert.equal(shouldAutostartPoster('?autostart=1'), true);
  assert.equal(shouldAutostartPoster('?view=poster&autostart=true'), true);
  assert.equal(shouldAutostartPoster('?autostart=0'), false);
  assert.equal(shouldAutostartPoster(''), false);
});

test('computePosterScale scales original 1100px poster down for tablet and mobile and caps at 1', () => {
  assert.equal(computePosterScale(1400), 1);
  assert.equal(computePosterScale(1100), 1);
  assert.ok(Math.abs(computePosterScale(550) - 0.5) < 1e-6);
  assert.ok(Math.abs(computePosterScale(374) - 0.34) < 1e-6);
  assert.equal(computePosterScale(0), 1);
});

test('every poster bubble includes a French-language news article with valid HTTPS link and article thumbnail image', () => {
  for (const bubble of POSTER_BUBBLES) {
    assert.ok(bubble.news, `Missing news object for ${bubble.id}`);
    assert.ok(bubble.news.headline.trim().length > 10, `Headline too short for ${bubble.id}`);
    assert.ok(bubble.news.outlet.trim().length > 2, `Missing outlet for ${bubble.id}`);
    assert.ok(bubble.news.date.trim().length > 2, `Missing date/kicker for ${bubble.id}`);
    assert.ok(bubble.news.summary.trim().length > 20, `Summary too short for ${bubble.id}`);
    assert.ok(
      bubble.news.url.startsWith('https://') &&
        !bubble.news.url.includes('vertexaisearch.cloud.google.com'),
      `Invalid or un-resolved article URL for ${bubble.id}: ${bubble.news.url}`
    );
    assert.ok(
      bubble.news.thumbnailUrl.startsWith('https://') &&
        !bubble.news.thumbnailUrl.includes('blank.jpg'),
      `Invalid remote article thumbnail URL for ${bubble.id}: ${bubble.news.thumbnailUrl}`
    );
    assert.ok(bubble.news.thumbnailAlt.trim().length > 8, `Missing alt text for ${bubble.id}`);
  }
});

