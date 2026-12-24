import { useState } from 'react';
import useReveal from '../hooks/useReveal';

const pillars = [
  { name: 'Learn', className: 'p-blue' },
  { name: 'Build', className: 'p-red' },
  { name: 'Explore', className: 'p-yellow' },
  { name: 'Team up', className: 'p-green' },
];

export default function About() {
  const [selected, setSelected] = useState(0);
  const [ref, seen] = useReveal();

  return (
    <section className={`section about reveal${seen ? ' in' : ''}`} id="about" ref={ref}>
      <svg className={`about-lines${seen ? ' in' : ''}`} viewBox="0 0 360 360" aria-hidden="true">
        <defs>
          <pattern id="ad" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2.2" fill="rgba(28,26,23,.4)" />
          </pattern>
        </defs>
        <path className="shape-blue" d="M60 340V160a120 120 0 0 1 240 0v180z" />
        <rect x="92" y="196" width="104" height="104" fill="url(#ad)" />
        <path className="shape-yellow mul" d="M340 340H170a170 170 0 0 1 170-170z" />
      </svg>
      <h2 className="display">We&apos;re students who like making things.</h2>
      <div className="about-body">
        <ul className="pillars">
          {pillars.map((pillar, i) => (
            <li
              key={pillar.name}
              className={`${pillar.className}${selected === i ? ' on' : ''}`}
              tabIndex="0"
              role="button"
              aria-pressed={selected === i}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setSelected(i);
              }}
              onClick={() => setSelected(i)}
              onFocus={() => setSelected(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(i);
                }
              }}
            >
              <strong>{pillar.name}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
