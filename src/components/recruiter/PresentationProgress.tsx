import type { RecruiterPresentationSlide } from '../../data/recruiterPresentation';

interface PresentationProgressProps {
  slides: readonly RecruiterPresentationSlide[];
  activeIndex: number;
  elapsedMs: number;
  completed: boolean;
  onSelect: (index: number) => void;
}

function PresentationProgress({
  slides,
  activeIndex,
  elapsedMs,
  completed,
  onSelect,
}: PresentationProgressProps) {
  const currentSlide = slides[activeIndex];

  return (
    <nav className="presentation-progress" aria-label="Presentation slide progress">
      {slides.map((slide, index) => {
        const percent = completed || index < activeIndex
          ? 100
          : index === activeIndex
            ? Math.min(100, (elapsedMs / slide.durationMs) * 100)
            : 0;

        return (
          <button
            className={`presentation-progress__segment${index === activeIndex ? ' is-active' : ''}`}
            type="button"
            key={slide.id}
            onClick={() => onSelect(index)}
            aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
            aria-current={index === activeIndex ? 'step' : undefined}
          >
            <span className="presentation-progress__track" aria-hidden="true">
              <span className="presentation-progress__fill" style={{ width: `${percent}%` }} />
            </span>
          </button>
        );
      })}
      <span className="visually-hidden" aria-live="polite">
        Slide {activeIndex + 1} of {slides.length}: {currentSlide.eyebrow}
      </span>
    </nav>
  );
}

export default PresentationProgress;
