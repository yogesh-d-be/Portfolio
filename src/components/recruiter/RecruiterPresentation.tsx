import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { ArrowLeft, ArrowRight, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { recruiterPresentationSlides } from '../../data/recruiterPresentation';
import PresentationProgress from './PresentationProgress';
import PresentationSlide from './PresentationSlide';
import SlideNavigation from './SlideNavigation';

const slides = recruiterPresentationSlides;
const totalDurationMs = slides.reduce((sum, slide) => sum + slide.durationMs, 0);
const totalDurationSeconds = Math.round(totalDurationMs / 1_000);

function RecruiterPresentation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [paused, setPaused] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(() => document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const touchStartX = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const currentSlide = slides[activeIndex];

  useLayoutEffect(() => {
    stageRef.current
      ?.querySelector<HTMLElement>('.presentation-slide')
      ?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeIndex]);

  useEffect(() => {
    const onVisibilityChange = () => setDocumentHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreferenceChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', onPreferenceChange);
    return () => mediaQuery.removeEventListener('change', onPreferenceChange);
  }, []);

  useEffect(() => {
    if (paused || documentHidden || reducedMotion || completed) return undefined;

    const interval = window.setInterval(() => {
      setElapsedMs((elapsed) => Math.min(currentSlide.durationMs, elapsed + 100));
    }, 100);

    return () => window.clearInterval(interval);
  }, [activeIndex, currentSlide.durationMs, paused, documentHidden, reducedMotion, completed]);

  useEffect(() => {
    if (elapsedMs < currentSlide.durationMs || completed) return;

    if (activeIndex === slides.length - 1) {
      setCompleted(true);
      return;
    }

    setElapsedMs(0);
    setActiveIndex((index) => index + 1);
  }, [activeIndex, currentSlide.durationMs, elapsedMs, completed]);

  function goToSlide(index: number) {
    const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
    setActiveIndex(nextIndex);
    setElapsedMs(0);
    setCompleted(false);
  }

  function goToPrevious() {
    if (activeIndex > 0) goToSlide(activeIndex - 1);
  }

  function goToNext() {
    if (activeIndex < slides.length - 1) {
      goToSlide(activeIndex + 1);
    } else {
      setCompleted(true);
    }
  }

  function replay() {
    setActiveIndex(0);
    setElapsedMs(0);
    setCompleted(false);
    setPaused(false);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.defaultPrevented ||
        (target instanceof HTMLElement &&
          (target.isContentEditable || target.closest('input, textarea, select')))
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToNext();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  function onTouchStart(event: ReactTouchEvent<HTMLElement>) {
    const target = event.target;
    if (target instanceof Element && target.closest('a, button')) return;
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: ReactTouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    const distance = endX === undefined ? 0 : endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) < 48) return;
    if (distance < 0) goToNext();
    else goToPrevious();
  }

  const remainingMs = completed
    ? 0
    : currentSlide.durationMs - elapsedMs + slides
      .slice(activeIndex + 1)
      .reduce((sum, slide) => sum + slide.durationMs, 0);

  return (
    <div className={`presentation-shell${paused ? ' is-user-paused' : ''}${documentHidden ? ' is-tab-hidden' : ''}`}>
      <Link className="presentation-skip-link" to="#presentation-main">Skip to slide content</Link>
      <header className="presentation-header">
        <Link className="presentation-brand" to="/" aria-label="yogesh.dev, return to portfolio">
          <TerminalSquare aria-hidden="true" size={17} />
          <span>yogesh.dev</span>
        </Link>
        <span className="presentation-header__title">60-Second Recruiter Overview</span>
        <div className="presentation-header__actions">
          <span className="presentation-header__duration">~{totalDurationSeconds}s</span>
          <Link className="presentation-skip" to="/#projects">Skip Overview</Link>
        </div>
      </header>

      <PresentationProgress
        slides={slides}
        activeIndex={activeIndex}
        elapsedMs={elapsedMs}
        completed={completed}
        onSelect={goToSlide}
      />

      <main
        className="presentation-main"
        id="presentation-main"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          className="presentation-side-control presentation-side-control--previous"
          type="button"
          aria-label="Previous slide"
          disabled={activeIndex === 0}
          onClick={goToPrevious}
        >
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <div className="presentation-stage" key={currentSlide.id} ref={stageRef}>
          <PresentationSlide slide={currentSlide} onReplay={replay} />
        </div>
        <button
          className="presentation-side-control presentation-side-control--next"
          type="button"
          aria-label={activeIndex === slides.length - 1 ? 'Finish overview' : 'Next slide'}
          onClick={goToNext}
        >
          <ArrowRight aria-hidden="true" size={20} />
        </button>
      </main>

      <SlideNavigation
        activeIndex={activeIndex}
        slideCount={slides.length}
        remainingSeconds={Math.ceil(remainingMs / 1_000)}
        paused={paused}
        reducedMotion={reducedMotion}
        completed={completed}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onTogglePause={() => setPaused((isPaused) => !isPaused)}
        onReplay={replay}
      />
    </div>
  );
}

export default RecruiterPresentation;
