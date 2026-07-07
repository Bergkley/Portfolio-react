import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { technologies } from '../data/portfolioData';

export function Technologies({ copy }) {
  return (
    <section className="technologies section-pad" aria-labelledby="technologies-title">
      <SectionHeading eyebrow={copy.technologies.eyebrow} title={copy.technologies.title} id="technologies-title" variant="center" />

      <Reveal as="ul" className="tech-grid" aria-label={copy.aria.techList}>
        {technologies.map((technology) => (
          <li key={technology.label}>
            <i className={`bx ${technology.icon}`} aria-hidden="true" />
            <span>{technology.label}</span>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
