import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import loadData from '../data';

const C = ['var(--blue)', 'var(--red)', 'var(--yellow)', 'var(--green)'];
const gallery = loadData('gallery', []);

const colSpecs = [
  { w: 'clamp(210px,24vw,320px)', f: [1] },
  { w: 'clamp(260px,32vw,440px)', f: [2, 3] },
  { w: 'clamp(170px,20vw,270px)', f: [1, 1, 1] },
  { w: 'clamp(240px,29vw,400px)', f: [3, 2] },
  { w: 'clamp(190px,23vw,310px)', f: [1, 1] },
];
const tilts = [-2.2, 1.6, -1, 2.4, -1.8, 1.1, -2.6, 1.9];

export default function Gallery() {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [drag, setDrag] = useState({ active: false, startX: 0, startLeft: 0, moved: false });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const columns = [];
  let gi = 0;
  let ci = 0;
  while (gi < gallery.length) {
    const spec = colSpecs[ci++ % colSpecs.length];
    const items = [];
    spec.f.forEach((f) => {
      if (gi >= gallery.length) return;
      const item = gallery[gi];
      items.push({ item, f, i: gi++ });
    });
    columns.push({ spec, items });
  }

  const nudge = (direction) => {
    ref.current?.scrollBy({ left: direction * Math.min(520, ref.current.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <>
    <section className="section gallery grid-surface" id="gallery">
      <svg className="gd gd-tr" viewBox="0 0 300 260" aria-hidden="true"><circle className="y" cx="200" cy="90" r="60" /><circle className="r" cx="70" cy="60" r="17" /><circle className="b" cx="250" cy="215" r="24" /></svg>
      <svg className="gd gd-bl" viewBox="0 0 260 240" aria-hidden="true"><circle className="g" cx="90" cy="150" r="54" /><circle className="y" cx="210" cy="60" r="16" /><circle className="k" cx="40" cy="30" r="7" /></svg>
      <div className="gal-head">
        <h2 className="display">Caught mid-build</h2>
        <div className="arrows">
          <button className="icon-btn" id="galPrev" aria-label="Scroll left" onClick={() => nudge(-1)}>←</button>
          <button className="icon-btn" id="galNext" aria-label="Scroll right" onClick={() => nudge(1)}>→</button>
        </div>
      </div>
      <div
        className={`collage${drag.active ? ' drag' : ''}`}
        id="collage"
        ref={ref}
        tabIndex="0"
        aria-label="Photo collage, scroll sideways"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return;
          setDrag({ active: true, startX: e.clientX, startLeft: ref.current.scrollLeft, moved: false });
        }}
        onPointerMove={(e) => {
          if (!drag.active) return;
          const dx = e.clientX - drag.startX;
          setDrag((d) => ({ ...d, moved: d.moved || Math.abs(dx) > 5 }));
          ref.current.scrollLeft = drag.startLeft - dx;
        }}
        onPointerUp={() => setDrag((d) => ({ ...d, active: false }))}
        onPointerLeave={() => setDrag((d) => ({ ...d, active: false }))}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nudge(1);
          if (e.key === 'ArrowLeft') nudge(-1);
        }}
        onClick={(e) => {
          if (drag.moved) return;
          const shot = e.target.closest('.shot');
          if (!shot) return;
          setSelected(gallery[Number(shot.dataset.i)]);
          setTimeout(() => closeRef.current?.focus(), 0);
        }}
      >
        {columns.map((col, ci2) => (
          <div className="col" key={ci2} style={{ width: col.spec.w }}>
            {col.items.map(({ item, f, i }) => (
              <button
                className="shot"
                data-i={i}
                key={item.caption}
                style={{ '--c': C[(i + 1) % 4], '--f': f, '--rot': `${tilts[i % tilts.length]}deg` }}
                aria-label={item.caption}
              >
                {item.image ? <img src={item.image} alt={item.caption} loading="lazy" /> : <span className="ph">&lt;/&gt;</span>}
                <span className="cap"><b>{item.caption}</b></span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
    {selected && createPortal(
      <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
        <button className="icon-btn" id="lbClose" aria-label="Close" ref={closeRef} onClick={() => setSelected(null)}>✕</button>
        <div className="lb-img" id="lbImg">{selected.image ? <img src={selected.image} alt={selected.caption} /> : 'Photo coming soon'}</div>
        <b id="lbCap">{selected.caption}</b>
      </div>,
      document.body
    )}
    </>
  );
}
