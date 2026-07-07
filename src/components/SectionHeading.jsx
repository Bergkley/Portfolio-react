import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, id, variant = '', children }) {
  const className = `section-heading${variant ? ` section-heading--${variant}` : ''}`;

  return (
    <Reveal className={className}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {children}
    </Reveal>
  );
}
