import { useEffect } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag === 'button' || activeTag === 'a') {
          return;
        }
        event.preventDefault();
        onContinue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onContinue]);

  return (
    <div className="min-h-screen w-full py-2.5 sm:py-8 px-2.5 sm:px-6 flex flex-col items-center justify-center">
      <main
        className="welcome-card poster-surface w-full max-w-[820px] box-border p-2.5 sm:p-5 lg:p-[24px] shadow-[0_28px_70px_rgba(0,0,0,0.62)]"
        aria-label="Accueil du poster interactif : L'histoire de la langue française"
      >
        <div
          className="relative box-border px-4 py-5 sm:px-10 sm:py-9 flex flex-col items-center text-center"
          style={{ border: '4px double #EDE8CB' }}
        >
          {/* Corner crimson fleur-de-lis stickers */}
          <svg
            className="poster-stk hidden sm:block"
            style={{ left: '14px', top: '14px', width: '64px', height: '64px', transform: 'rotate(-10deg)' }}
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

          <svg
            className="poster-stk hidden sm:block"
            style={{
              right: '14px',
              top: '14px',
              width: '64px',
              height: '64px',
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

          {/* Kicker & Title */}
          <p className="m-0 text-[11px] sm:text-[15px] tracking-[3px] sm:tracking-[6px] uppercase text-[#E7C26A]">
            Une langue · plusieurs voix
          </p>

          <h1
            className="bl m-0 mt-1 text-[38px] sm:text-[64px] leading-[1.02] text-[#EDE8CB]"
            style={{ textWrap: 'balance' }}
          >
            La langue française
          </h1>

          <p className="m-0 mt-1 text-[17px] sm:text-[23px] italic text-[#EDE8CB]/95">
            Histoire du français et des langues régionales
          </p>

          {/* Academic Dedication Box */}
          <section
            aria-label="Mot de bienvenue et présentation académique"
            className="mt-5 sm:mt-7 w-full max-w-[620px] bg-black/25 border-2 border-[#EDE8CB] px-4 py-4 sm:px-8 sm:py-6 shadow-[7px_7px_0_rgba(14,58,50,0.9)]"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[#E7C26A] text-[11.5px] sm:text-[14px] uppercase tracking-[1.5px] sm:tracking-[3px] font-semibold leading-snug">
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>Avant-propos · Présentation académique</span>
            </div>

            <blockquote className="m-0 mt-2.5 sm:mt-3 text-[18px] sm:text-[24px] leading-[1.36] sm:leading-[1.42] text-[#EDE8CB]">
              « Ce poster interactif a été réalisé dans le cadre du cours de{' '}
              <strong className="font-semibold text-[#E7C26A]">Compréhension Écrite Fonctionnelle</strong>, dispensé par{' '}
              <strong className="font-semibold text-[#E7C26A]">Monsieur Rohali</strong>. »
            </blockquote>

            <div
              className="mt-3.5 sm:mt-5 pt-2.5 sm:pt-3 flex flex-col sm:flex-row items-center justify-between gap-0.5 sm:gap-1 text-[15px] text-[#EDE8CB]/90"
              style={{ borderTop: '1px solid rgba(237, 232, 203, 0.28)' }}
            >
              <span className="bl text-[23px] sm:text-[25px] leading-none text-[#EDE8CB]">Shafira Kemala Putri</span>
              <span className="tracking-[2.5px] text-[13px] sm:text-[14px] uppercase text-[#E7C26A]">NIM 21204241033</span>
            </div>
          </section>

          {/* Notice & Continue Action */}
          <div className="mt-4 sm:mt-7 flex flex-col items-center gap-2.5 sm:gap-3 w-full">
            <p className="m-0 text-[14px] sm:text-[16px] italic tracking-[0.3px] sm:tracking-[0.5px] text-[#E7C26A]">
              Avis : veuillez cliquer ou toucher ci-dessous pour accéder au poster interactif.
            </p>

            <button
              type="button"
              onClick={onContinue}
              aria-label="Cliquez ou touchez pour continuer vers le poster interactif"
              className="poster-bubble group relative bg-[#9B2318] text-[#EDE8CB] border-2 border-[#EDE8CB] hover:border-[#E7C26A] px-5 sm:px-7 py-3 sm:py-3.5 min-h-[48px] sm:min-h-[52px] inline-flex items-center justify-center gap-2.5 sm:gap-3 shadow-[7px_7px_0_#0A2923] cursor-pointer"
            >
              <span className="text-[17px] sm:text-[21px] font-semibold tracking-[0.3px] sm:tracking-[0.4px]">
                Cliquez ou touchez pour continuer
              </span>
              <ArrowRight
                className="welcome-cue-arrow w-5 h-5 text-[#E7C26A] shrink-0"
                aria-hidden="true"
              />
            </button>

            <p className="m-0 text-[12px] sm:text-[13px] text-[#EDE8CB]/70 tracking-[0.5px] sm:tracking-[1px]">
              Touchez le bouton ou appuyez sur <span className="text-[#E7C26A] font-semibold">Entrée</span> pour ouvrir
              le poster (25 bulles interactives)
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
