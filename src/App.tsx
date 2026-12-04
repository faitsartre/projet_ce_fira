import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { POSTER_BUBBLES } from './data/posterData';
import {
  computePosterScale,
  getAdjacentBubbleId,
  getBubbleById,
  getBubbleIndexInfo,
  markBubbleVisited,
  shouldAutostartPoster
} from './utils/posterNavigation';
import { RegionalMap } from './components/RegionalMap';
import { BubblePopoutModal } from './components/BubblePopoutModal';
import { WelcomeScreen } from './components/WelcomeScreen';

interface TimelineItem {
  id: string;
  date: string;
  text: string;
  featured?: boolean;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  { id: 'etape-52av', date: '52 av. J.-C.', text: 'Rome conquiert la Gaule : le latin s’installe.' },
  {
    id: 'etape-3e-8e',
    date: 'IIIe–VIIIe s.',
    text: 'Le latin populaire se mêle aux langues gauloises : c’est la langue romane.'
  },
  { id: 'etape-842', date: '842', text: 'Les Serments de Strasbourg : premier texte en langue romane.' },
  { id: 'etape-9e-13e', date: 'IXe–XIIIe s.', text: 'L’ancien français, parlé en de nombreux dialectes.' },
  {
    id: 'etape-1539',
    date: '1539',
    text: 'François Ier impose le français dans les actes officiels.',
    featured: true
  },
  {
    id: 'etape-17e',
    date: 'XVIIe s.',
    text: 'L’Académie française (1635) fixe les règles de la langue.'
  }
];

interface RegionalCardItem {
  id: string;
  number: number;
  name: string;
  desc: string;
}

const REGIONAL_CARDS: RegionalCardItem[] = [
  { id: 'lang-breton', number: 1, name: 'Breton', desc: 'Langue celtique de Bretagne. Écoles Diwan depuis 1977.' },
  { id: 'lang-flamand', number: 2, name: 'Flamand', desc: 'Langue germanique du nord de la France.' },
  { id: 'lang-alsacien', number: 3, name: 'Alsacien', desc: 'Germanique, entre histoire française et allemande.' },
  { id: 'lang-occitan', number: 4, name: 'Occitan', desc: 'Langue romane du Sud : environ un tiers du pays.' },
  { id: 'lang-basque', number: 5, name: 'Basque', desc: 'Une langue isolée, très ancienne, au Pays basque.' },
  { id: 'lang-corse', number: 6, name: 'Corse', desc: 'Langue romane, célèbre pour ses chants polyphoniques.' }
];

interface StateYearItem {
  id: string;
  year: string;
  desc: string;
}

const STATE_YEAR_ITEMS: StateYearItem[] = [
  { id: 'etat-1539', year: '1539', desc: 'Villers-Cotterêts : le français remplace le latin dans les actes officiels.' },
  { id: 'etat-1794', year: '1794', desc: 'Le rapport Grégoire veut « anéantir les patois ».' },
  { id: 'etat-1880s', year: '1880s', desc: "Lois Jules Ferry : l'école obligatoire impose le français." },
  {
    id: 'etat-1992-2008',
    year: '1992 · 2008',
    desc: 'Le français, langue de la République ; les langues régionales, « patrimoine de la France ».'
  }
];

interface RevivalItem {
  id: string;
  text: string;
}

const REVIVAL_ITEMS: RevivalItem[] = [
  { id: 'revivre-ecoles', text: 'Écoles immersives : Diwan (1977), Calandretas (1979)' },
  { id: 'revivre-festnoz', text: "Le Fest-Noz breton, reconnu par l'UNESCO" },
  { id: 'revivre-nouveaux', text: "Les « nouveaux locuteurs » choisissent d'apprendre la langue" },
  { id: 'revivre-internet', text: 'Sur Internet : applis, TikTok et Twitch en occitan ou en basque' }
];

export default function App() {
  const [hasEnteredPoster, setHasEnteredPoster] = useState<boolean>(() =>
    typeof window !== 'undefined' ? shouldAutostartPoster(window.location.search) : false
  );
  const [selectedBubbleId, setSelectedBubbleId] = useState<string | null>(null);
  const [hoveredRegionalId, setHoveredRegionalId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [heroImageError, setHeroImageError] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const posterRef = useRef<HTMLElement | null>(null);
  const [posterScale, setPosterScale] = useState<number>(() =>
    typeof window !== 'undefined' ? computePosterScale(window.innerWidth - 16, 1100) : 1
  );
  const [posterHeight, setPosterHeight] = useState<number>(1700);

  useEffect(() => {
    if (!hasEnteredPoster) return;

    const updateMeasurements = () => {
      if (stageRef.current) {
        const availableWidth = stageRef.current.clientWidth;
        setPosterScale(computePosterScale(availableWidth, 1100));
      }
      if (posterRef.current) {
        setPosterHeight(posterRef.current.offsetHeight || 1700);
      }
    };

    updateMeasurements();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateMeasurements);
      return () => window.removeEventListener('resize', updateMeasurements);
    }

    const observer = new ResizeObserver(updateMeasurements);
    if (stageRef.current) observer.observe(stageRef.current);
    if (posterRef.current) observer.observe(posterRef.current);

    return () => observer.disconnect();
  }, [hasEnteredPoster]);

  const openBubble = useCallback((id: string) => {
    setSelectedBubbleId(id);
    setVisitedIds((prev) => markBubbleVisited(prev, id));
  }, []);

  const closeBubble = useCallback(() => {
    setSelectedBubbleId(null);
  }, []);

  const navigateBubble = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedBubbleId) return;
      const nextId = getAdjacentBubbleId(selectedBubbleId, direction);
      if (nextId) {
        openBubble(nextId);
      }
    },
    [selectedBubbleId, openBubble]
  );

  const activeBubble = useMemo(() => getBubbleById(selectedBubbleId), [selectedBubbleId]);
  const indexInfo = useMemo(
    () => (selectedBubbleId ? getBubbleIndexInfo(selectedBubbleId) : { index: 0, total: POSTER_BUBBLES.length }),
    [selectedBubbleId]
  );

  const isVisited = (id: string) => visitedIds.includes(id);

  if (!hasEnteredPoster) {
    return <WelcomeScreen onContinue={() => setHasEnteredPoster(true)} />;
  }

  const scaledWidth = Math.round(1100 * posterScale);
  const scaledHeight = Math.ceil(posterHeight * posterScale);

  return (
    <div className="min-h-screen w-full overflow-x-hidden py-3 sm:py-5 lg:py-7 px-2 sm:px-4 flex flex-col items-center">
      {/* Quiet archival interaction whisper bar */}
      <div className="w-full max-w-[1100px] flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-1 pb-2.5 text-[14px] sm:text-[15px] text-[#EDE8CB]/85">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <button
            type="button"
            onClick={() => {
              setSelectedBubbleId(null);
              setHasEnteredPoster(false);
            }}
            aria-label="Retourner à la page d’accueil"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#EDE8CB]/40 bg-black/25 hover:border-[#E7C26A] hover:text-[#E7C26A] text-[#EDE8CB] text-[13px] sm:text-[14px] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Accueil</span>
          </button>
          <p className="m-0 italic">
            Cliquez ou touchez n’importe quelle bulle du poster pour ouvrir son explication historique.
          </p>
        </div>
        <div className="tabular-nums text-[#E7C26A] font-semibold" aria-live="polite">
          {visitedIds.length} / {POSTER_BUBBLES.length} bulles explorées
        </div>
      </div>

      {/* Responsive Stage Container — scales the exact original 1100x1700 poster proportionally to fit tablet & phone */}
      <div ref={stageRef} className="w-full max-w-[1100px] flex justify-center">
        <div
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            position: 'relative',
            flexShrink: 0
          }}
        >
          {/* Main Poster Canvas — exact original 1100x1700 layout across all devices */}
          <main
            ref={posterRef}
            className="poster-surface w-[1100px] min-h-[1700px] box-border p-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            style={{
              transform: posterScale < 1 ? `scale(${posterScale})` : undefined,
              transformOrigin: 'top left'
            }}
            aria-label="Poster interactif : L'histoire de la langue française"
          >
            <div
              className="h-full box-border px-[26px] py-[22px] flex flex-col justify-between gap-5"
              style={{ border: '4px double #EDE8CB' }}
            >
              {/* HEADER */}
              <header className="relative text-center h-[196px] pt-1">
            {/* Left crimson fleur-de-lis sticker */}
            <svg
              className="poster-stk block"
              style={{ left: '4px', top: '8px', width: '84px', height: '84px', transform: 'rotate(-10deg)' }}
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <g fill="#9B2318">
                <path d="M50 4C62 20 62 40 50 60C38 40 38 20 50 4Z" />
                <path d="M44 54C30 52 12 42 8 22C26 22 40 34 44 54Z" />
                <path d="M56 54C70 52 88 42 92 22C74 22 60 34 56 54Z" />
                <rect x="28" y="62" width="44" height="9" rx="3" />
                <path d="M50 71C44 80 38 88 28 94C40 91 46 92 50 98C54 92 60 91 72 94C62 88 56 80 50 71Z" />
              </g>
            </svg>

            {/* Right crimson fleur-de-lis sticker */}
            <svg
              className="poster-stk block"
              style={{
                right: '4px',
                top: '8px',
                width: '84px',
                height: '84px',
                transform: 'scaleX(-1) rotate(-10deg)'
              }}
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <g fill="#9B2318">
                <path d="M50 4C62 20 62 40 50 60C38 40 38 20 50 4Z" />
                <path d="M44 54C30 52 12 42 8 22C26 22 40 34 44 54Z" />
                <path d="M56 54C70 52 88 42 92 22C74 22 60 34 56 54Z" />
                <rect x="28" y="62" width="44" height="9" rx="3" />
                <path d="M50 71C44 80 38 88 28 94C40 91 46 92 50 98C54 92 60 91 72 94C62 88 56 80 50 71Z" />
              </g>
            </svg>

            <div className="text-[17px] tracking-[7px] uppercase pt-1">
              Une langue · plusieurs voix
            </div>

            <h1
              className="bl m-0 mt-0.5 text-[90px] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              La langue française
            </h1>

            <div className="flex items-center justify-center gap-5 mt-2">
              <div className="text-[25px] italic">
                Histoire du français et des langues régionales
              </div>

              <button
                type="button"
                onClick={() => openBubble('francophonie-274m')}
                aria-label="274 millions de locuteurs dans le monde — Cliquer pour explorer"
                className={`poster-bubble relative bg-[#9B2318] border-2 border-dashed border-[#EDE8CB] px-4 pt-[2px] pb-[4px] -rotate-[1.5deg] shadow-[0_4px_8px_rgba(0,0,0,0.4)] whitespace-nowrap min-h-[44px] inline-flex items-center gap-1.5 ${
                  isVisited('francophonie-274m') ? 'poster-bubble-visited' : ''
                }`}
              >
                <span className="bl text-[34px] leading-none">274 M&nbsp;</span>
                <span className="text-[19px]">de locuteurs dans le monde</span>
                <ArrowUpRight className="bubble-cue w-4 h-4 text-[#E7C26A] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* SECTION 1: ROMAN LEGIONNAIRE ARCH + TIMELINE */}
          <section
            aria-label="Origines et étapes de l'histoire"
            className="grid grid-cols-[330px_1fr] gap-[26px] items-start"
          >
            {/* Roman legionnaire arch bubble */}
            <div className="relative h-[420px] w-[330px]">
              <button
                type="button"
                onClick={() => openBubble('gaule-romaine')}
                aria-label="52 av. J.-C. · La Gaule devient romaine — Cliquer pour explorer"
                className={`poster-bubble relative w-full h-full block p-0 bg-transparent border-0 ${
                  isVisited('gaule-romaine') ? 'poster-bubble-visited' : ''
                }`}
              >
                <div
                  className="h-full w-full overflow-hidden box-border bg-[#0E3A32]"
                  style={{
                    border: '4px solid #EDE8CB',
                    borderRadius: '165px 165px 8px 8px',
                    boxShadow: '9px 9px 0 #9B2318'
                  }}
                >
                  {!heroImageError ? (
                    <img
                      src="/assets/legionnaire.png"
                      alt="Légionnaire romain"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageError(true)}
                      className="w-full h-full object-cover block"
                      style={{ objectPosition: '40% center' }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0E3A32] text-[#EDE8CB]">
                      <span className="bl text-[40px] text-[#E7C26A]">52 av. J.-C.</span>
                      <span className="italic text-[20px] mt-2">Légionnaire romain en Gaule</span>
                    </div>
                  )}
                </div>

                {/* Gold gladius sword sticker */}
                <svg
                  className="poster-stk"
                  style={{
                    left: '-14px',
                    top: '150px',
                    width: '44px',
                    height: '170px',
                    transform: 'rotate(-16deg)'
                  }}
                  viewBox="0 0 40 160"
                  aria-hidden="true"
                >
                  <g fill="#E7C26A">
                    <polygon points="20,0 27,14 27,108 13,108 13,14" />
                    <rect x="2" y="108" width="36" height="9" rx="3" />
                    <rect x="16" y="117" width="8" height="28" />
                    <circle cx="20" cy="150" r="7" />
                  </g>
                </svg>

                {/* Crimson tilted banner */}
                <div
                  className="bl absolute left-[18px] right-[6px] bottom-[16px] bg-[#9B2318] text-[#EDE8CB] px-3 py-1.5 text-[23px] leading-[1.1] text-center -rotate-[3deg] border-2 border-[#EDE8CB] shadow-[0_5px_8px_rgba(0,0,0,0.45)] flex items-center justify-center gap-2"
                >
                  <span>52 av. J.-C. · La Gaule devient romaine</span>
                  <ArrowUpRight className="bubble-cue w-4 h-4 text-[#E7C26A] shrink-0" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* Timeline column */}
            <div className="h-[420px] flex flex-col">
              <h2 className="poster-bar m-0">Les étapes de l’histoire</h2>

              <div className="flex-1 relative mt-3 pl-9 flex flex-col justify-between">
                {/* Vertical timeline spine */}
                <div
                  aria-hidden="true"
                  className="absolute left-[10px] top-[20px] bottom-[20px] w-[4px] bg-[#EDE8CB]"
                />

                {TIMELINE_ITEMS.map((item) => {
                  const visited = isVisited(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openBubble(item.id)}
                      aria-label={`${item.date} — ${item.text} Cliquer pour explorer`}
                      style={{
                        backgroundColor: item.featured ? '#9B2318' : 'rgba(0, 0, 0, 0.22)',
                        borderColor: item.featured ? '#E7C26A' : '#EDE8CB'
                      }}
                      className={`poster-bubble relative grid grid-cols-[155px_1fr] gap-3 items-center border-2 pl-3 pr-8 py-[3px] min-h-[44px] ${
                        visited ? 'poster-bubble-visited' : ''
                      }`}
                    >
                      {/* Timeline node circle */}
                      <span
                        aria-hidden="true"
                        style={{
                          left: item.featured ? '-41px' : '-38px',
                          marginTop: item.featured ? '-15px' : '-12px',
                          width: item.featured ? '30px' : '24px',
                          height: item.featured ? '30px' : '24px',
                          backgroundColor: item.featured ? '#E7C26A' : '#9B2318'
                        }}
                        className="absolute top-1/2 rounded-full border-[3px] border-[#EDE8CB] box-border"
                      />

                      <div
                        className="bl text-[#E7C26A] leading-[1.05] whitespace-nowrap"
                        style={{ fontSize: item.featured ? '34px' : '27px' }}
                      >
                        {item.date}
                      </div>

                      <div className="text-[20px] leading-[1.18]">{item.text}</div>

                      <ArrowUpRight
                        className="bubble-cue block absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E7C26A] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 2: FRANCE MAP + 6 REGIONAL LANGUAGES */}
          <section
            aria-label="Les langues régionales"
            className="grid grid-cols-[330px_1fr] gap-[26px] items-start"
          >
            <div className="w-[330px]">
              <RegionalMap
                activeBubbleId={selectedBubbleId}
                hoveredBubbleId={hoveredRegionalId}
                visitedIds={visitedIds}
                onSelectBubble={openBubble}
                onHoverBubble={setHoveredRegionalId}
              />
            </div>

            <div>
              <h2 className="poster-bar m-0">Les langues régionales</h2>
              <div className="grid grid-cols-2 gap-[10px] mt-[10px]">
                {REGIONAL_CARDS.map((card) => {
                  const isHighlighted = hoveredRegionalId === card.id || selectedBubbleId === card.id;
                  const visited = isVisited(card.id);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => openBubble(card.id)}
                      onMouseEnter={() => setHoveredRegionalId(card.id)}
                      onMouseLeave={() => setHoveredRegionalId(null)}
                      onFocus={() => setHoveredRegionalId(card.id)}
                      onBlur={() => setHoveredRegionalId(null)}
                      aria-label={`${card.number}. ${card.name} — ${card.desc} Cliquer pour explorer`}
                      style={{
                        borderColor: isHighlighted ? '#E7C26A' : '#EDE8CB',
                        backgroundColor: isHighlighted ? 'rgba(155, 35, 24, 0.42)' : 'rgba(0, 0, 0, 0.2)'
                      }}
                      className={`poster-bubble relative border-2 pt-2 pr-7 pb-[9px] pl-[52px] text-[18px] leading-[1.22] min-h-[76px] ${
                        visited ? 'poster-bubble-visited' : ''
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: isHighlighted ? '#9B2318' : '#EDE8CB',
                          color: isHighlighted ? '#EDE8CB' : '#0E3A32',
                          border: isHighlighted ? '2px solid #E7C26A' : 'none'
                        }}
                        className="absolute left-[11px] top-[11px] w-[30px] h-[30px] rounded-full font-semibold text-[18px] text-center leading-[30px] transition-colors duration-150"
                      >
                        {card.number}
                      </span>
                      <b className="bl block text-[29px] leading-[1.05] font-bold">{card.name}</b>
                      <span>{card.desc}</span>
                      <ArrowUpRight
                        className="bubble-cue absolute right-2 bottom-2 w-4 h-4 text-[#E7C26A]"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 3: UNE LANGUE D'ÉTAT */}
          <section aria-label="Une langue d'État" className="relative">
            <h2 className="poster-bar m-0">Une langue d’État</h2>

            {/* Crimson shield with cream cross sticker */}
            <svg
              className="poster-stk block"
              style={{
                right: '12px',
                top: '-26px',
                width: '60px',
                height: '66px',
                transform: 'rotate(8deg)'
              }}
              viewBox="0 0 100 110"
              aria-hidden="true"
            >
              <path d="M50 4L92 16V54C92 80 72 98 50 106C28 98 8 80 8 54V16Z" fill="#9B2318" />
              <rect x="44" y="24" width="12" height="62" fill="#EDE8CB" />
              <rect x="26" y="42" width="48" height="12" fill="#EDE8CB" />
            </svg>

            <div className="grid grid-cols-4 gap-[10px] mt-[10px]">
              {STATE_YEAR_ITEMS.map((item) => {
                const visited = isVisited(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openBubble(item.id)}
                    aria-label={`${item.year} — ${item.desc} Cliquer pour explorer`}
                    className={`poster-bubble relative border-2 border-[#EDE8CB] bg-black/20 px-3 pt-2 pb-2.5 text-[18px] leading-[1.25] flex flex-col justify-start min-h-[116px] ${
                      visited ? 'poster-bubble-visited' : ''
                    }`}
                  >
                    <b className="bl block text-[40px] leading-[1.05] text-[#E7C26A] font-bold">
                      {item.year}
                    </b>
                    <span className="mt-0.5 pr-4">{item.desc}</span>
                    <ArrowUpRight
                      className="bubble-cue absolute right-2 bottom-2 w-4 h-4 text-[#E7C26A]"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Cream constitutional ribbon button */}
            <button
              type="button"
              onClick={() => openBubble('etat-1999-2021')}
              aria-label="1999 Charte européenne et 2021 loi Molac — Cliquer pour explorer"
              style={{ backgroundColor: '#EDE8CB', color: '#0E3A32' }}
              className={`poster-bubble relative w-full mt-[10px] px-3.5 py-2 border-2 border-transparent text-[18px] leading-[1.25] font-semibold flex items-center justify-between gap-3 min-h-[44px] ${
                isVisited('etat-1999-2021') ? 'poster-bubble-visited' : ''
              }`}
            >
              <span>
                ⚜ 1999 : la France signe la Charte européenne des langues régionales, mais ne la ratifie pas. ⚜
                2021 : la loi Molac est en partie censurée.
              </span>
              <ArrowUpRight className="bubble-cue w-4 h-4 text-[#9B2318] shrink-0" aria-hidden="true" />
            </button>
          </section>

          {/* SECTION 4: RÉSISTER ET REVIVRE & AVANTAGES ET DÉFIS */}
          <section
            aria-label="Résister et revivre, avantages et défis"
            className="grid grid-cols-[1.15fr_1fr] gap-[24px]"
          >
            {/* Résister et revivre */}
            <div>
              <h2 className="poster-bar m-0">Résister et revivre</h2>
              <div className="mt-[10px] flex flex-col gap-[6px]">
                {REVIVAL_ITEMS.map((item) => {
                  const visited = isVisited(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openBubble(item.id)}
                      aria-label={`${item.text} — Cliquer pour explorer`}
                      className={`poster-bubble relative w-full flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[#EDE8CB]/25 bg-black/10 hover:bg-black/25 text-[19px] leading-[1.28] min-h-[44px] ${
                        visited ? 'poster-bubble-visited' : ''
                      }`}
                    >
                      <span>⚜ {item.text}</span>
                      <ArrowUpRight className="bubble-cue w-4 h-4 text-[#E7C26A] shrink-0" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Avantages et défis */}
            <div>
              <h2 className="poster-bar m-0">Avantages et défis</h2>
              <div className="grid grid-cols-2 gap-[14px] mt-[10px] text-[18px] leading-[1.28]">
                <button
                  type="button"
                  onClick={() => openBubble('bilan-avantages')}
                  aria-label="Avantages des langues régionales — Cliquer pour explorer"
                  className={`poster-bubble relative border border-[#EDE8CB]/35 bg-black/15 hover:bg-black/25 p-3 flex flex-col items-start min-h-[120px] ${
                    isVisited('bilan-avantages') ? 'poster-bubble-visited' : ''
                  }`}
                >
                  <b className="text-[#E7C26A] block mb-1 text-[20px]">Avantages</b>
                  <span>Un patrimoine précieux</span>
                  <span>Une identité forte</span>
                  <span>Une richesse culturelle</span>
                  <ArrowUpRight
                    className="bubble-cue absolute right-2 bottom-2 w-4 h-4 text-[#E7C26A]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => openBubble('bilan-defis')}
                  aria-label="Défis des langues régionales — Cliquer pour explorer"
                  className={`poster-bubble relative border border-[#EDE8CB]/35 bg-black/15 hover:bg-black/25 p-3 flex flex-col items-start min-h-[120px] ${
                    isVisited('bilan-defis') ? 'poster-bubble-visited' : ''
                  }`}
                >
                  <b className="text-[#E7C26A] block mb-1 text-[20px]">Défis</b>
                  <span>Moins de locuteurs</span>
                  <span>Un statut juridique fragile</span>
                  <span>Des écoles peu financées</span>
                  <ArrowUpRight
                    className="bubble-cue absolute right-2 bottom-2 w-4 h-4 text-[#E7C26A]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer
            className="pt-2.5 grid grid-cols-[1fr_auto] gap-6 items-end"
            style={{ borderTop: '3px double #EDE8CB' }}
          >
            <div className="text-[14px] leading-[1.3]">
              <b>Références :</b> Le Dû, J., The Celtic Element in Gallo-Romance Dialect Areas · Akhvlediani, T.
              (2024), Chronological variability of the French language · Intamart, K. (2026), One and indivisible?,
              Journal of Language and Culture, 45(1) · Viaut, A. (2020), De « langue régionale » à « langue de France »,
              Glottopol, 34.
              <br />
              *274 M : chiffre du texte du cours, à actualiser (OIF).
            </div>

            <div className="text-right">
              <div className="bl text-[34px] leading-none">Shafira Kemala Putri</div>
              <div className="text-[19px] tracking-[3px]">NIM 21204241033</div>
            </div>
          </footer>
            </div>
          </main>
        </div>
      </div>

      {/* Interactive Pop-out Explanation Modal */}
      <BubblePopoutModal
        bubble={activeBubble}
        index={indexInfo.index}
        total={indexInfo.total}
        onClose={closeBubble}
        onNavigate={navigateBubble}
      />
    </div>
  );
}
