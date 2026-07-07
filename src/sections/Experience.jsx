import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Experience({ copy, locale, sectionRef }) {
  return (
    <section className="experience section-pad" id="trajectory" aria-labelledby="experience-title" ref={sectionRef}>
      <SectionHeading eyebrow={copy.experience.eyebrow} title={copy.experience.title} id="experience-title" variant="center" />

      <Reveal as="ol" className="timeline">
        {copy.experience.items.map(([type, title, place, date]) => (
          <li className="timeline-item" key={`${title}-${place}`}>
            <span className="timeline-item__type">{type}</span>
            <h3>{title}</h3>
            <p>{place}</p>
            <time dateTime={date.datetime}>{date.period[locale]}</time>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
