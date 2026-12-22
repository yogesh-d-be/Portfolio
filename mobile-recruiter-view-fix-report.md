# Mobile Recruiter View Layout Fix Report

## Root cause

The six slides share one `.presentation-slide` scroll container. On mobile, the project and contact variants used `align-content: center`. When their content was taller than the available slide height, centering the overflowing grid content could place the beginning of the slide above the scroll origin, which made the heading appear crowded or clipped. The presentation shell also stopped at `100svh`; this does not track the changing visible height when mobile browser chrome expands or collapses.

The stage is keyed by slide ID and remounts when a different slide becomes active, so the slide element was not being reused across transitions. There was still no explicit scroll-to-top invariant. An active-index layout effect now resets the new slide before paint for manual, timed, swipe, and keyboard transitions.

## Files changed

- `src/components/recruiter/RecruiterPresentation.tsx` — added a stage ref and a `useLayoutEffect` scroll reset on active-slide changes.
- `src/styles/recruiter.css` — added `100dvh` after the existing viewport fallbacks in the shell rules, reserved scrollbar space, and changed the shared mobile project/contact alignment to start at the top.
- `recruiter-view-fix-screenshots/slide-3-healboxx-mobile-390.jpg`
- `recruiter-view-fix-screenshots/slide-4-pk-enterprises-mobile-390.jpg`
- `recruiter-view-fix-screenshots/slide-5-sri-azhagar-finance-mobile-390.jpg`
- `mobile-recruiter-view-fix-report.md`

No homepage or project case-study content was changed. No deployment was performed.

## Layout and scroll fixes

- Mobile slides now use `align-content: start`, keeping the heading at a consistent inset and making taller content scroll down from the top.
- The slide card remains the vertical scroll container with horizontal overflow clipped and overscroll contained. `scrollbar-gutter: stable` reserves consistent scrollbar space.
- `100dvh` lets the presentation shell track the currently visible mobile viewport while preserving `100vh` and `100svh` fallbacks.
- On every active-slide change, the newly mounted `.presentation-slide` is reset to `scrollTop: 0` with an immediate `useLayoutEffect` scroll. The header, progress row, and bottom navigation stay in their existing shell grid rows, outside the slide scroller.
- Existing typography, colors, slide content, workflow diagrams, animations, timer, and desktop styles were preserved.

## Verification results

| Viewport | Result |
| --- | --- |
| 390 × 844 mobile | All six slides checked. Project headings and content are visible; no horizontal overflow. Slides 3–5 fit in the card at this height. |
| 375 × 812 mobile | All six slides checked. Headings remain visible; no horizontal overflow. |
| 390 × 667 short mobile | All six slides checked. Slides 3, 4, and 5 scroll internally to the final case-study link; the bottom navigation stays reachable and the page itself does not scroll. |
| 768 × 1024 tablet | All six slides checked; no horizontal overflow or clipped heading. |
| 1440 × 900 desktop | All six slides checked; desktop presentation remains intact. |

Additional checks:

- Next, Previous, progress-segment navigation, and ArrowLeft/ArrowRight navigation changed slides and opened each destination at the top. A transition from a scrolled slide 4 to slide 5 reset slide 5 to `scrollTop = 0`; returning to slide 4 also reset it to the top.
- Pause and resume worked. Automatic progression advanced from slide 1 to slide 2 after its timer elapsed. Skip Overview navigated to `/#projects`.
- Browser console error check returned no errors. `/recruiter-view`, `/#projects`, `/projects/healboxx`, `/projects/pk-enterprises`, and `/projects/sri-azhagar-finance` rendered their expected routes.
- TypeScript check passed with `npm run typecheck`.
- Production build passed with `npm run build` (Vite 6.4.6, 1,625 modules).

The two code checks ran in a clean temporary project copy with the edited source files. The working project's existing `node_modules` could not start Vite during inspection, so dependencies were not installed or changed in the project directory.

## Mobile screenshots

Captured from the running local application at 390 × 844 after slide transitions had settled.

### Slide 3 — HealBoxx

![HealBoxx recruiter slide at 390px mobile width](recruiter-view-fix-screenshots/slide-3-healboxx-mobile-390.jpg)

### Slide 4 — PK Enterprises

![PK Enterprises recruiter slide at 390px mobile width](recruiter-view-fix-screenshots/slide-4-pk-enterprises-mobile-390.jpg)

### Slide 5 — Sri Azhagar Finance

![Sri Azhagar Finance recruiter slide at 390px mobile width](recruiter-view-fix-screenshots/slide-5-sri-azhagar-finance-mobile-390.jpg)

## Remaining limitation

Swipe navigation remains wired to the existing touch handlers, but I could not directly verify it with the available browser automation: its drag action generates mouse/pointer input rather than touch input. Keyboard and button navigation were verified. No deployment or live-site validation was performed.
