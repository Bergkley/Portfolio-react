import { assets } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useTypewriter } from '../hooks/useTypewriter';
import { Reveal } from '../components/Reveal';

export function Hero({ copy, onResumeRequest, sectionRef }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const typedRole = useTypewriter(copy.hero.roles, prefersReducedMotion);

  return (
    <section className="hero section-pad" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <Reveal className="hero__content">
        <p className="eyebrow">{copy.hero.eyebrow}</p>
        <h1 id="hero-title">{copy.hero.title}</h1>
        <p className="hero__role">
          {copy.hero.rolePrefix} <span className="text" aria-live="polite">{typedRole}</span>
        </p>
        <p className="hero__description">{copy.hero.description}</p>

        <div className="hero__actions" aria-label={copy.aria.mainActions}>
          <a href="#portfolio" className="button button--primary">
            <i className="bx bx-grid-alt" aria-hidden="true" /> {copy.hero.actions.projects}
          </a>
          <a href="#contact" className="button button--secondary">
            <i className="bx bx-send" aria-hidden="true" /> {copy.hero.actions.contact}
          </a>
          <a href="#contact" className="button button--ghost" onClick={onResumeRequest}>
            <i className="bx bx-download" aria-hidden="true" /> {copy.hero.actions.resume}
          </a>
        </div>

        <dl className="hero-stats" aria-label={copy.aria.professionalSummary}>
          {copy.hero.stats.map(([value, label]) => (
            <div key={`${value}-${label}`}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="hero__visual" aria-label={copy.aria.profilePhoto}>
        <figure className="profile-card">
          <img
            src={assets.profile520}
            srcSet={`${assets.profile520} 520w, ${assets.profile780} 780w`}
            sizes="(max-width: 720px) 82vw, 420px"
            alt={copy.hero.profileAlt}
            width="520"
            height="520"
            decoding="async"
            fetchPriority="high"
          />
        </figure>
      </Reveal>
    </section>
  );
}
