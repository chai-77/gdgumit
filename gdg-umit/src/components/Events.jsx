import { useState } from 'react';
import loadData from '../data';

const events = loadData('events', []);

export default function Events() {
  const [kind, setKind] = useState(events.some((e) => e.status === 'upcoming') ? 'upcoming' : 'past');
  const list = events
    .filter((e) => e.status === kind)
    .sort((a, b) => kind === 'upcoming' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));

  return (
    <section className="section" id="events">
      <div className="ev-head">
        <h2 className="display">Events</h2>
        <div className="seg" id="seg" role="tablist" aria-label="Events" data-on={kind} style={{ '--i': kind === 'upcoming' ? 0 : 1 }}>
          <i aria-hidden="true"></i>
          <button role="tab" id="tab-upcoming" aria-selected={kind === 'upcoming'} data-k="upcoming" tabIndex={kind === 'upcoming' ? 0 : -1} onClick={() => setKind('upcoming')}>Upcoming</button>
          <button role="tab" id="tab-past" aria-selected={kind === 'past'} data-k="past" tabIndex={kind === 'past' ? 0 : -1} onClick={() => setKind('past')}>Past</button>
        </div>
      </div>
      <div className="tickets" id="tickets" role="tabpanel" aria-live="polite" aria-labelledby={`tab-${kind}`}>
        {list.length ? list.map((event, i) => {
          const date = new Date(event.date + 'T00:00');
          const day = date.getDate();
          const mon = date.toLocaleDateString('en-IN', { month: 'short' });
          const year = date.getFullYear();
          return (
            <article className={`tk ${kind === 'upcoming' ? 'live' : 'done'}`} key={event.title} style={{ '--n': i }}>
              <div className="stub" style={event.poster ? { backgroundImage: `url('${event.poster}')` } : undefined}>
                <div className="dt"><b>{day}</b><span>{mon}{kind === 'past' ? ' ' + String(year).slice(2) : ''}</span></div>
              </div>
              <div className="info">
                <h4>{event.title}</h4>
                {kind === 'upcoming' ? (
                  <>
                    <p>{event.time ? event.time + ' · ' : ''}{event.venue}</p>
                    <a className="btn" href={event.lumaUrl} target="_blank" rel="noopener">RSVP</a>
                  </>
                ) : (
                  <a className="link" href={event.lumaUrl} target="_blank" rel="noopener">Recap →</a>
                )}
              </div>
            </article>
          );
        }) : <p className="empty">{kind === 'upcoming' ? 'Nothing scheduled right now.' : 'No past events yet.'}</p>}
      </div>
    </section>
  );
}
