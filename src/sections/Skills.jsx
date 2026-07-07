import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { filterOrder } from '../data/portfolioData';

const skillGroups = [
  {
    category: 'frontend',
    icon: 'bx-code-curly',
    title: 'Front-End',
    items: [
      ['bxl-html5', 'HTML', 'advanced'],
      ['bxl-css3', 'CSS', 'advanced'],
      ['bxl-tailwind-css', 'Tailwind CSS', 'basic'],
      ['bxl-javascript', 'JavaScript', 'intermediate'],
      ['bxl-git', 'Git', 'intermediate'],
      ['bxl-react', 'React', 'intermediate'],
    ],
  },
  {
    category: 'backend',
    icon: 'bx-server',
    title: 'Back-End',
    items: [
      ['bx-data', 'MySQL', 'intermediate'],
      ['bxl-postgresql', 'PostgreSQL', 'intermediate'],
      ['bxl-mongodb', 'MongoDB', 'intermediate'],
      ['bxl-nodejs', 'Node.js', 'intermediate'],
    ],
  },
];

export function Skills({ copy, sectionRef }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const personalItems = [
    ['bx-message-rounded-dots', copy.skills.personalSkills[0], 'intermediate'],
    ['bx-bulb', copy.skills.personalSkills[1], 'intermediate'],
    ['bx-group', copy.skills.personalSkills[2], 'advanced'],
    ['bx-star', copy.skills.personalSkills[3], 'intermediate'],
    ['bx-target-lock', copy.skills.personalSkills[4], 'advanced'],
    ['bx-calendar-check', copy.skills.personalSkills[5], 'intermediate'],
  ];
  const groups = [
    ...skillGroups,
    { category: 'personal', icon: 'bx-user-voice', title: copy.skills.personalTitle, items: personalItems },
  ];

  return (
    <section className="skills-section section-pad" id="skill" aria-labelledby="skills-title" ref={sectionRef}>
      <SectionHeading eyebrow={copy.skills.eyebrow} title={copy.skills.title} id="skills-title" variant="center" />

      <Reveal className="filter-bar" role="group" aria-label={copy.aria.filterSkills}>
        {filterOrder.map((filter) => (
          <button
            className={`filter-btn skill-filter${activeFilter === filter ? ' active' : ''}`}
            type="button"
            data-filter={filter}
            aria-pressed={activeFilter === filter}
            key={filter}
            onClick={() => setActiveFilter(filter)}
          >
            {copy.skills.filters[filter]}
          </button>
        ))}
      </Reveal>

      <div className="skills-grid">
        {groups.map((group) => (
          <Reveal
            as="article"
            className="skill-card"
            data-category={group.category}
            hidden={activeFilter !== 'all' && activeFilter !== group.category}
            key={group.category}
          >
            <h3>
              <i className={`bx ${group.icon}`} aria-hidden="true" /> {group.title}
            </h3>
            <ul className="skill-list">
              {group.items.map(([icon, label, level]) => (
                <li key={label}>
                  <i className={`bx ${icon}`} aria-hidden="true" />
                  <span>{label}</span>
                  <strong>{copy.skills.levels[level]}</strong>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
