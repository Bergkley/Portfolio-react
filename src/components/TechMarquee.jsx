import { useLayoutEffect, useRef, useState } from 'react';
import { techMarqueeItems } from '../data/portfolioData';

function TechTrack({ ariaHidden = false, trackRef }) {
  return (
    <ul className="tech-marquee__track" aria-hidden={ariaHidden || undefined} ref={trackRef}>
      {techMarqueeItems.map((item) => (
        <li className={`tech-marquee__item ${item.className}`} key={item.label}>
          <i className={`bx ${item.icon}`} aria-hidden="true" />
          {!ariaHidden && <span className="sr-only">{item.label}</span>}
        </li>
      ))}
    </ul>
  );
}

export function TechMarquee({ ariaLabel }) {
  const marqueeRef = useRef(null);
  const contentRef = useRef(null);
  const firstTrackRef = useRef(null);
  const [trackCopies, setTrackCopies] = useState(2);

  useLayoutEffect(() => {
    function syncMarquee() {
      const marquee = marqueeRef.current;
      const content = contentRef.current;
      const firstTrack = firstTrackRef.current;

      if (!marquee || !content || !firstTrack) {
        return;
      }

      const contentStyles = window.getComputedStyle(content);
      const gap = Number.parseFloat(contentStyles.columnGap || contentStyles.gap) || 0;
      const step = firstTrack.getBoundingClientRect().width + gap;

      if (step <= gap) {
        return;
      }

      content.style.setProperty('--marquee-step', `${step}px`);
      setTrackCopies(Math.max(2, Math.ceil((marquee.clientWidth + step * 2) / step)));
    }

    syncMarquee();
    window.addEventListener('resize', syncMarquee);

    return () => window.removeEventListener('resize', syncMarquee);
  }, []);

  return (
    <div className="tech-marquee reveal is-visible" aria-label={ariaLabel} ref={marqueeRef}>
      <div className="tech-marquee__content" ref={contentRef}>
        {Array.from({ length: trackCopies }).map((_, index) => (
          <TechTrack
            ariaHidden={index > 0}
            key={index}
            trackRef={index === 0 ? firstTrackRef : undefined}
          />
        ))}
      </div>
    </div>
  );
}
