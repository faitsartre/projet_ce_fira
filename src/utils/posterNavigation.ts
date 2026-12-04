import { POSTER_BUBBLES, PosterBubble } from '../data/posterData';

export function getBubbleById(
  id: string | null | undefined,
  bubbles: PosterBubble[] = POSTER_BUBBLES
): PosterBubble | null {
  if (!id) return null;
  return bubbles.find((bubble) => bubble.id === id) ?? null;
}

export function getAdjacentBubbleId(
  currentId: string,
  direction: 'prev' | 'next',
  bubbles: PosterBubble[] = POSTER_BUBBLES
): string | null {
  if (bubbles.length === 0) return null;
  const idx = bubbles.findIndex((b) => b.id === currentId);
  if (idx === -1) return bubbles[0].id;
  const offset = direction === 'next' ? 1 : -1;
  const nextIdx = (idx + offset + bubbles.length) % bubbles.length;
  return bubbles[nextIdx].id;
}

export function getBubbleIndexInfo(
  currentId: string,
  bubbles: PosterBubble[] = POSTER_BUBBLES
): { index: number; total: number } {
  const idx = bubbles.findIndex((b) => b.id === currentId);
  return {
    index: idx === -1 ? 0 : idx + 1,
    total: bubbles.length
  };
}

export function getRegionalLanguageBubbleId(
  mapNumber: number,
  bubbles: PosterBubble[] = POSTER_BUBBLES
): string | null {
  const match = bubbles.find((b) => b.mapNumber === mapNumber);
  return match ? match.id : null;
}

export function markBubbleVisited(visitedIds: string[], id: string): string[] {
  if (!id || visitedIds.includes(id)) return visitedIds;
  return [...visitedIds, id];
}

export function shouldAutostartPoster(search: string): boolean {
  if (!search) return false;
  const normalized = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(normalized);
  const value = params.get('autostart');
  return value === '1' || value === 'true';
}

export function computePosterScale(availableWidth: number, posterWidth = 1100): number {
  if (!Number.isFinite(availableWidth) || availableWidth <= 0 || posterWidth <= 0) {
    return 1;
  }
  return Math.min(1, Math.max(0.2, availableWidth / posterWidth));
}
