import React from 'react';

interface MapRegion {
  number: number;
  bubbleId: string;
  label: string;
  cx: number;
  cy: number;
}

const MAP_REGIONS: MapRegion[] = [
  { number: 1, bubbleId: 'lang-breton', label: '1 · Breton — Cliquer pour explorer', cx: 46, cy: 120 },
  { number: 2, bubbleId: 'lang-flamand', label: '2 · Flamand — Cliquer pour explorer', cx: 190, cy: 38 },
  { number: 3, bubbleId: 'lang-alsacien', label: '3 · Alsacien — Cliquer pour explorer', cx: 276, cy: 120 },
  { number: 4, bubbleId: 'lang-occitan', label: '4 · Occitan — Cliquer pour explorer', cx: 170, cy: 284 },
  { number: 5, bubbleId: 'lang-basque', label: '5 · Basque — Cliquer pour explorer', cx: 84, cy: 322 },
  { number: 6, bubbleId: 'lang-corse', label: '6 · Corse — Cliquer pour explorer', cx: 308, cy: 346 }
];

interface RegionalMapProps {
  activeBubbleId: string | null;
  hoveredBubbleId: string | null;
  visitedIds: string[];
  onSelectBubble: (id: string) => void;
  onHoverBubble: (id: string | null) => void;
}

export const RegionalMap: React.FC<RegionalMapProps> = ({
  activeBubbleId,
  hoveredBubbleId,
  visitedIds,
  onSelectBubble,
  onHoverBubble
}) => {
  const isHighlighted = (id: string) => activeBubbleId === id || hoveredBubbleId === id;

  return (
    <div
      className="relative w-full"
      style={{
        border: '3px double #EDE8CB',
        backgroundColor: '#0E3A32',
        padding: '8px',
        boxSizing: 'border-box'
      }}
    >
      <div className="relative w-full" style={{ aspectRatio: '340 / 390' }}>
        <svg
          viewBox="0 0 340 390"
          className="w-full h-full block"
          role="img"
          aria-label="Carte simplifiée des langues régionales de France"
        >
          {/* Hexagone simplifié de la France */}
          <path
            d="M150 14L232 38L268 100L258 170L286 232L240 300L186 330L112 342L62 306L72 236L18 172L38 98L92 56Z"
            fill="#1D6E5E"
            stroke="#EDE8CB"
            strokeWidth="3"
          />

          {/* 1: Breton */}
          <ellipse
            cx="46"
            cy="120"
            rx="40"
            ry="26"
            fill="#9B2318"
            stroke={isHighlighted('lang-breton') ? '#E7C26A' : 'transparent'}
            strokeWidth={isHighlighted('lang-breton') ? 3 : 0}
            style={{
              transition: 'opacity 180ms ease, stroke 180ms ease',
              opacity: hoveredBubbleId && !isHighlighted('lang-breton') ? 0.65 : 1
            }}
          />

          {/* 2: Flamand */}
          <circle
            cx="190"
            cy="38"
            r="22"
            fill="#E7C26A"
            stroke={isHighlighted('lang-flamand') ? '#EDE8CB' : 'transparent'}
            strokeWidth={isHighlighted('lang-flamand') ? 3 : 0}
            style={{
              transition: 'opacity 180ms ease, stroke 180ms ease',
              opacity: hoveredBubbleId && !isHighlighted('lang-flamand') ? 0.65 : 1
            }}
          />

          {/* 3: Alsacien */}
          <ellipse
            cx="276"
            cy="120"
            rx="16"
            ry="34"
            fill="#E7C26A"
            stroke={isHighlighted('lang-alsacien') ? '#EDE8CB' : 'transparent'}
            strokeWidth={isHighlighted('lang-alsacien') ? 3 : 0}
            style={{
              transition: 'opacity 180ms ease, stroke 180ms ease',
              opacity: hoveredBubbleId && !isHighlighted('lang-alsacien') ? 0.65 : 1
            }}
          />

          {/* 4: Occitan */}
          <polygon
            points="72,246 170,226 262,238 244,300 184,330 114,340 64,304"
            fill="#EDE8CB"
            opacity={hoveredBubbleId && !isHighlighted('lang-occitan') ? 0.6 : 0.88}
            stroke={isHighlighted('lang-occitan') ? '#E7C26A' : 'transparent'}
            strokeWidth={isHighlighted('lang-occitan') ? 3 : 0}
            style={{ transition: 'opacity 180ms ease, stroke 180ms ease' }}
          />

          {/* 5: Basque */}
          <circle
            cx="84"
            cy="322"
            r="17"
            fill="#9B2318"
            stroke={isHighlighted('lang-basque') ? '#E7C26A' : 'transparent'}
            strokeWidth={isHighlighted('lang-basque') ? 3 : 0}
            style={{
              transition: 'opacity 180ms ease, stroke 180ms ease',
              opacity: hoveredBubbleId && !isHighlighted('lang-basque') ? 0.65 : 1
            }}
          />

          {/* 6: Corse */}
          <ellipse
            cx="308"
            cy="346"
            rx="16"
            ry="30"
            fill="#9B2318"
            stroke={isHighlighted('lang-corse') ? '#E7C26A' : 'transparent'}
            strokeWidth={isHighlighted('lang-corse') ? 3 : 0}
            style={{
              transition: 'opacity 180ms ease, stroke 180ms ease',
              opacity: hoveredBubbleId && !isHighlighted('lang-corse') ? 0.65 : 1
            }}
          />
        </svg>

        {/* Native accessible button overlays for each numbered marker (1-6) */}
        {MAP_REGIONS.map((region) => {
          const active = isHighlighted(region.bubbleId);
          const visited = visitedIds.includes(region.bubbleId);
          return (
            <button
              key={region.bubbleId}
              type="button"
              onClick={() => onSelectBubble(region.bubbleId)}
              onMouseEnter={() => onHoverBubble(region.bubbleId)}
              onMouseLeave={() => onHoverBubble(null)}
              onFocus={() => onHoverBubble(region.bubbleId)}
              onBlur={() => onHoverBubble(null)}
              aria-label={region.label}
              title={region.label}
              style={{
                left: `${(region.cx / 340) * 100}%`,
                top: `${(region.cy / 390) * 100}%`,
                transform: active ? 'translate(-50%, -50%) scale(1.18)' : 'translate(-50%, -50%)',
                backgroundColor: active ? '#9B2318' : '#0E3A32',
                borderColor: active ? '#E7C26A' : '#EDE8CB',
                color: '#EDE8CB'
              }}
              className="absolute w-9 h-9 md:w-8 md:h-8 rounded-full border-2 flex items-center justify-center font-semibold text-[18px] leading-none cursor-pointer transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-[#E7C26A] focus-visible:outline-offset-2 shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            >
              <span>{region.number}</span>
              {visited && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#E7C26A] border border-[#0E3A32]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Gold 8-point star sticker */}
      <svg
        className="poster-stk"
        style={{ right: '-14px', top: '-18px', width: '40px', height: '40px' }}
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <path fill="#E7C26A" d="M50 0L58 42L100 50L58 58L50 100L42 58L0 50L42 42Z" />
      </svg>
    </div>
  );
};
