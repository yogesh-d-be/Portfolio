import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SlideNavigationProps {
  activeIndex: number;
  slideCount: number;
  remainingSeconds: number;
  paused: boolean;
  reducedMotion: boolean;
  completed: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onTogglePause: () => void;
  onReplay: () => void;
}

function SlideNavigation({
  activeIndex,
  slideCount,
  remainingSeconds,
  paused,
  reducedMotion,
  completed,
  onPrevious,
  onNext,
  onTogglePause,
  onReplay,
}: SlideNavigationProps) {
  const isLastSlide = activeIndex === slideCount - 1;

  return (
    <footer className="presentation-navigation" aria-label="Presentation controls">
      <button
        className="presentation-control presentation-control--secondary"
        type="button"
        onClick={onPrevious}
        disabled={activeIndex === 0}
      >
        <ArrowLeft aria-hidden="true" size={16} /> Previous
      </button>

      <div className="presentation-navigation__status">
        <span className="presentation-navigation__count">{activeIndex + 1} / {slideCount}</span>
        <span aria-hidden="true">·</span>
        <span>{reducedMotion ? 'Manual mode' : completed ? 'Overview complete' : paused ? 'Paused' : `~${remainingSeconds}s left`}</span>
        <span className="presentation-navigation__hint">Use ← / → or swipe to navigate</span>
      </div>

      <div className="presentation-navigation__actions">
        {!isLastSlide ? (
          <Link className="presentation-control presentation-control--skip" to="/">
            <ArrowRight aria-hidden="true" size={16} /> Skip to Full Portfolio
          </Link>
        ) : null}

        {!reducedMotion && !completed ? (
          <button className="presentation-control presentation-control--pause" type="button" onClick={onTogglePause}>
            {paused ? <Play aria-hidden="true" size={15} /> : <Pause aria-hidden="true" size={15} />}
            {paused ? 'Resume' : 'Pause'}
          </button>
        ) : null}

        {completed ? (
          <button className="presentation-control presentation-control--next" type="button" onClick={onReplay}>
            <RotateCcw aria-hidden="true" size={16} /> Replay Overview
          </button>
        ) : (
          <button className="presentation-control presentation-control--next" type="button" onClick={onNext}>
            {isLastSlide ? 'Finish' : 'Next'} <ArrowRight aria-hidden="true" size={16} />
          </button>
        )}
      </div>
    </footer>
  );
}

export default SlideNavigation;
