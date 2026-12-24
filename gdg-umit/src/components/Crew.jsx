import { useEffect, useRef, useState } from 'react';
import loadData from '../data';

const C = { blue: 'var(--blue)', red: 'var(--red)', yellow: 'var(--yellow)', green: 'var(--green)' };
const { organizers = [], domains = [] } = loadData('crew', { organizers: [], domains: [] });
const getColor = (color) => C[color] ?? color ?? C.blue;

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.9.1-.7.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.7 0-1 .4-1.9 1-2.5-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.6 1 1.5 1 2.5 0 3.6-2.3 4.5-4.5 4.7.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 8.3H2.1V22h3.1V8.3ZM3.7 2A1.8 1.8 0 1 0 3.7 5.6 1.8 1.8 0 0 0 3.7 2ZM22 13.4c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-4 2.2V8.3H9.8V22h3.1v-6.8c0-1.8.3-3.6 2.6-3.6s2.3 2.1 2.3 3.7V22H22v-8.6Z" />
    </svg>
  );
}

function SocialLinks({ member }) {
  return (
    <div className="crew-links">
      {member.github ? (
        <a href={member.github} aria-label={`${member.name} on GitHub`}>
          <GitHubIcon />
        </a>
      ) : (
        <span className="crew-link-placeholder" role="img" aria-label={`${member.name} has no GitHub profile`}>
          <GitHubIcon />
        </span>
      )}
      {member.linkedin ? (
        <a href={member.linkedin} aria-label={`${member.name} on LinkedIn`}>
          <LinkedInIcon />
        </a>
      ) : (
        <span className="crew-link-placeholder" role="img" aria-label={`${member.name} has no LinkedIn profile`}>
          <LinkedInIcon />
        </span>
      )}
    </div>
  );
}

function Person({ member, color, index = 0 }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={`person${flipped ? ' flipped' : ''}`} style={{ '--c': color, '--n': index }}>
      <div className="person-turn">
        <button
          className="person-front person-flip"
          type="button"
          aria-label={`Show social links for ${member.name}`}
          onClick={() => setFlipped((v) => !v)}
          onBlur={() => setFlipped(false)}
        >
          <div className="portrait">{member.image && <img src={member.image} alt={member.name} loading="lazy" />}</div>
          <b>{member.name}</b>
          <span>{member.role}</span>
        </button>
        <div className="person-back">
          <SocialLinks member={member} />
        </div>
      </div>
    </div>
  );
}

export default function Crew() {
  const [activeDomain, setActiveDomain] = useState(null);
  const [workforceDomain, setWorkforceDomain] = useState(null);
  const domainRefs = useRef([]);
  const roadItemsRef = useRef(null);
  const workforceTitleRef = useRef(null);
  const returnFocusRef = useRef(null);
  const wasOpenRef = useRef(false);
  const [roadWidth, setRoadWidth] = useState(0);
  const isDialogOpen = workforceDomain !== null;

  useEffect(() => {
    const roadItems = roadItemsRef.current;
    if (!roadItems) return undefined;
    const measureRoad = () => {
      const items = Array.from(roadItems.children);
      const listLeft = roadItems.getBoundingClientRect().left;
      const contentEnd = items.reduce(
        (end, item) => Math.max(end, item.getBoundingClientRect().right - listLeft),
        0,
      );
      const paddingRight = Number.parseFloat(window.getComputedStyle(roadItems).paddingRight) || 0;
      setRoadWidth(Math.max(roadItems.clientWidth, contentEnd + paddingRight));
    };
    measureRoad();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureRoad);
      return () => window.removeEventListener('resize', measureRoad);
    }
    const observer = new ResizeObserver(measureRoad);
    observer.observe(roadItems);
    return () => observer.disconnect();
  }, [workforceDomain]);

  useEffect(() => {
    if (isDialogOpen) {
      workforceTitleRef.current?.focus();
      wasOpenRef.current = true;
    } else if (wasOpenRef.current) {
      returnFocusRef.current?.focus();
      wasOpenRef.current = false;
    }
  }, [workforceDomain, isDialogOpen]);

  useEffect(() => {
    if (!isDialogOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setWorkforceDomain(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isDialogOpen]);

  const selectDomain = (index, trigger) => {
    returnFocusRef.current = trigger;
    setActiveDomain(index);
    setWorkforceDomain((current) => current === index ? null : index);
    domainRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const moveDomain = (direction, trigger) => {
    if (domains.length === 0) return;
    const nextDomain = activeDomain === null
      ? (direction > 0 ? 0 : domains.length - 1)
      : Math.max(0, Math.min(domains.length - 1, activeDomain + direction));
    returnFocusRef.current = trigger;
    setActiveDomain(nextDomain);
    setWorkforceDomain(null);
    domainRefs.current[nextDomain]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section className="section crew-section grid-surface" id="crew">
      <div className="crew-heading">
        <h2 className="display">The Crew</h2>
        <div className="arrows crew-road-controls" role="group" aria-label="Roadmap navigation">
          <button
            className="icon-btn"
            type="button"
            onClick={(event) => moveDomain(-1, event.currentTarget)}
            disabled={domains.length === 0 || activeDomain === 0}
            aria-label="Previous crew stop"
          >
            ←
          </button>
          <button
            className="icon-btn"
            type="button"
            onClick={(event) => moveDomain(1, event.currentTarget)}
            disabled={domains.length === 0 || activeDomain === domains.length - 1}
            aria-label="Next crew stop"
          >
            →
          </button>
        </div>
      </div>

      <div className="crew-road-scroll" role="region" aria-label="Crew roadmap" tabIndex={0}>
        <ol
          className="crew-road-items"
          ref={roadItemsRef}
          style={{ '--road-width': `${roadWidth}px` }}
        >
          <li className="crew-road-gate organisers-gate">
            <div className="crew-road-sign" style={{ '--stop-color': C.green }}>
              <span className="crew-road-name">Organisers</span>
            </div>
          </li>
          {organizers.map((member, index) => (
            <li className="crew-road-person" key={`organiser-${member.name}-${index}`}>
              <Person
                member={member}
                color={['var(--blue)', 'var(--red)', 'var(--yellow)'][index % 3]}
                index={index}
              />
            </li>
          ))}
          {domains.map((domain, index) => {
            const heads = domain.heads ?? [];
            const team = domain.team ?? [];
            const active = activeDomain === index;
            const isOpen = workforceDomain === index;
            const hasHeads = heads.length > 0;
            return (
              <li className="crew-road-domain" key={domain.name}>
                <div className={`crew-domain-row${hasHeads ? '' : ' no-heads'}`}>
                  <div
                    className={`crew-road-gate domain-gate${active ? ' is-active' : ''}${index % 2 ? ' gate-low' : ' gate-high'}`}
                    style={{ '--stop-color': getColor(domain.color) }}
                  >
                    <button
                      className="crew-road-sign"
                      type="button"
                      ref={(element) => { domainRefs.current[index] = element; }}
                      aria-label={`${domain.name} goalpost`}
                      aria-pressed={active}
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? 'crew-workforce' : undefined}
                      onClick={(event) => selectDomain(index, event.currentTarget)}
                    >
                      <span className="crew-road-name">{domain.name}</span>
                    </button>
                    <button
                      className="crew-goal-marker"
                      type="button"
                      aria-label={`${isOpen ? 'Close' : 'Open'} ${domain.name} workforce`}
                      aria-pressed={isOpen}
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? 'crew-workforce' : undefined}
                      onClick={(event) => selectDomain(index, event.currentTarget)}
                    >
                      <span aria-hidden="true">+</span>
                    </button>
                  </div>
                  <div
                    className={`crew-domain-heads${hasHeads ? '' : ' no-heads'}`}
                    style={{ '--head-count': Math.max(heads.length, 1) }}
                  >
                    {heads.map((member, memberIndex) => (
                      <div className="crew-road-person" key={`head-${member.name}-${memberIndex}`}>
                        <Person
                          member={member}
                          color={['var(--blue)', 'var(--red)', 'var(--yellow)', 'var(--green)'][memberIndex % 4]}
                          index={memberIndex}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {isOpen && (
                  <div className="crew-road-workforce">
                    <div
                      className={`crew-workforce${team.length ? '' : ' no-team'}`}
                      id="crew-workforce"
                      role="dialog"
                      aria-modal="false"
                      aria-labelledby="crew-workforce-title"
                      style={{
                        '--stop-color': getColor(domain.color),
                        '--team-count': Math.max(team.length, 1),
                      }}
                    >
                      <div className="crew-workforce-heading">
                        <h3 id="crew-workforce-title" ref={workforceTitleRef} tabIndex={-1}>
                          {domain.name} workforce
                        </h3>
                      </div>
                      <div className={`crew-workforce-cards${team.length ? '' : ' no-team'}`}>
                        {team.map((member, memberIndex) => (
                          <Person
                            key={`team-${member.name}-${memberIndex}`}
                            member={member}
                            color={['var(--blue)', 'var(--red)', 'var(--yellow)', 'var(--green)'][memberIndex % 4]}
                            index={memberIndex}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <span className="crew-sr-only" aria-live="polite">
        {isDialogOpen ? `${domains[workforceDomain].name} workforce opened` : 'Workforce dialog closed'}
      </span>
    </section>
  );
}
