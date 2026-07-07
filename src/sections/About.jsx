import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TechMarquee } from '../components/TechMarquee';

export function About({ copy, sectionRef }) {
  return (
    <section className="about section-pad" id="about" aria-labelledby="about-title" ref={sectionRef}>
      <SectionHeading eyebrow={copy.about.eyebrow} title={copy.about.title} id="about-title" />

      <div className="about__grid">
        <Reveal className="about__copy">
          {copy.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal className="value-grid" aria-label={copy.aria.values}>
          {copy.about.values.map(([icon, title, description]) => (
            <article className="value-card" key={title}>
              <i className={`bx ${icon}`} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </Reveal>
      </div>

      <TechMarquee ariaLabel={copy.aria.techMarquee} />
    </section>
  );
}
