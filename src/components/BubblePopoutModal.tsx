import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PosterBubble } from '../data/posterData';

interface BubblePopoutModalProps {
  bubble: PosterBubble | null;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const BubblePopoutModal: React.FC<BubblePopoutModalProps> = ({
  bubble,
  index,
  total,
  onClose,
  onNavigate
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!bubble) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [bubble, onClose, onNavigate]);

  if (!bubble) return null;

  return (
    <div
      className="popout-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061D18]/80 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        key={bubble.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popout-title"
        aria-describedby="popout-summary"
        onClick={(e) => e.stopPropagation()}
        className="popout-card poster-surface relative w-full max-w-[660px] max-h-[90vh] flex flex-col"
        style={{
          border: '4px double #EDE8CB',
          boxShadow: '10px 10px 0 #9B2318, 0 24px 50px rgba(0, 0, 0, 0.58)'
        }}
      >
        {/* Top archival header bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 pt-4 pb-3 border-b border-[#EDE8CB]/35 bg-[#0E3A32]/75">
          <div className="flex items-center gap-2 text-[14px] sm:text-[15px] tracking-[0.06em] uppercase text-[#EDE8CB]/90">
            <span className="text-[#E7C26A] font-semibold">{bubble.sectionLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {index} / {total}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer l’explication"
            className="w-10 h-10 flex items-center justify-center border border-[#EDE8CB] bg-[#9B2318] text-[#EDE8CB] hover:bg-[#b52c1f] hover:border-[#E7C26A] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7C26A] focus-visible:outline-offset-2"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable editorial content */}
        <div className="overflow-y-auto px-5 sm:px-7 py-5 space-y-4">
          <div className="space-y-1.5">
            <div className="inline-block bg-[#9B2318] border border-[#EDE8CB] px-3 py-0.5 text-[#E7C26A] bl text-[26px] leading-[1.1] shadow-[3px_3px_0_rgba(0,0,0,0.35)]">
              {bubble.badge}
            </div>
            <h2
              id="popout-title"
              className="bl text-[34px] sm:text-[40px] leading-[1.05] text-[#EDE8CB] pt-1"
              style={{ textWrap: 'balance' }}
            >
              {bubble.title}
            </h2>
            <p
              id="popout-summary"
              className="italic text-[19px] sm:text-[21px] leading-[1.3] text-[#E7C26A]"
            >
              {bubble.subtitle}
            </p>
          </div>

          <div className="text-[18px] sm:text-[19px] leading-[1.52] text-[#EDE8CB] space-y-3 border-t border-[#EDE8CB]/30 pt-4">
            {bubble.explanation.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Archival highlight note */}
          <div
            className="p-4"
            style={{
              border: '2px solid #EDE8CB',
              backgroundColor: 'rgba(0, 0, 0, 0.24)'
            }}
          >
            <div className="text-[15px] uppercase tracking-[0.08em] font-semibold text-[#E7C26A] mb-1">
              ⚜ {bubble.highlightLabel}
            </div>
            <p className="text-[18px] leading-[1.42] text-[#EDE8CB]">{bubble.highlightText}</p>
          </div>

          {bubble.sourceNote && (
            <p className="text-[14px] italic text-[#EDE8CB]/80 pt-1">Source : {bubble.sourceNote}</p>
          )}
        </div>

        {/* Bottom navigation controls */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-[#EDE8CB]/35 bg-[#0E3A32]/85">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] border-2 border-[#EDE8CB] bg-[#14584B] text-[#EDE8CB] hover:bg-[#9B2318] hover:border-[#E7C26A] transition-colors cursor-pointer text-[17px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7C26A] focus-visible:outline-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Précédente</span>
          </button>

          <span className="hidden sm:inline text-[14px] italic text-[#EDE8CB]/80">
            Clavier : ← / → · Échap pour fermer
          </span>

          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] border-2 border-[#EDE8CB] bg-[#14584B] text-[#EDE8CB] hover:bg-[#9B2318] hover:border-[#E7C26A] transition-colors cursor-pointer text-[17px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7C26A] focus-visible:outline-offset-2"
          >
            <span>Suivante</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
