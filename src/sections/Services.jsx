import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Services({ copy, sectionRef }) {
  return (
    <section className="services section-pad" id="services" aria-labelledby="services-title" ref={sectionRef}>
      <SectionHeading eyebrow={copy.services.eyebrow} title={copy.services.title} id="services-title" variant="center" />

      <div className="card-grid">
        {copy.services.items.map(([icon, title, description]) => (
          <Reveal as="article" className="service-card" key={title}>
            <i className={`bx ${icon}`} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
