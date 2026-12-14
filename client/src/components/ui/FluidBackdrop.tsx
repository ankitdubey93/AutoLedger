/**
 * The moving shapes behind a `.fluid-hero`: two morphing blobs over two looping
 * waves. Each wave path repeats every 720 of its 1440 units and the SVG is twice
 * the panel's width, so translating it by -50% lands on an identical frame and
 * the loop has no seam. Purely decorative, and still under reduced motion.
 *
 * `compact` scales the shapes for a dashboard tile: smaller blobs kept to the
 * right-hand edge, where they never sit behind the figure.
 */
export default function FluidBackdrop({ waveHeight = 96, compact = false }: { waveHeight?: number; compact?: boolean }) {
  const coral = compact
    ? { width: 150, height: 150, right: -40, top: -70 }
    : { width: 340, height: 340, right: '6%', top: -170 };
  const plum = compact
    ? { width: 90, height: 90, right: 60, top: 40 }
    : { width: 210, height: 210, right: '30%', top: 40 };
  return (
    <div aria-hidden="true">
      <span className="fluid-hero__blob" style={{ ...coral, background: 'var(--hero-coral)' }} />
      <span className="fluid-hero__blob" style={{ ...plum, background: 'var(--hero-plum)', animationDelay: '-6s' }} />
      <div className="fluid-hero__wave fluid-hero__wave--back" style={{ height: waveHeight }}>
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path fill="var(--hero-deep)" d="M0 40 Q 180 0 360 40 T 720 40 T 1080 40 T 1440 40 V96 H0 Z" />
        </svg>
      </div>
      <div className="fluid-hero__wave" style={{ height: waveHeight * 0.66 }}>
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path fill="var(--hero-plum)" d="M0 52 Q 180 16 360 52 T 720 52 T 1080 52 T 1440 52 V96 H0 Z" />
        </svg>
      </div>
    </div>
  );
}
