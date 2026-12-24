import { useEffect, useRef } from 'react';
import logo from '../assets/logo.svg';

export default function Hero() {
  const artRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const art = artRef.current,
      b = badgeRef.current;
    if (!art || !b) return;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

    /* badge path */
    const P = [[80, 230], [200, 360], [350, 360], [445, 300]];
    let p = 0,
      target = 0,
      raf = 0,
      last = 0;
    const at = (t) => {
      const u = 1 - t;
      return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
    };
    const draw = () => {
      const e = p * p * (3 - 2 * p),
        c = at(e);
      b.setAttribute('transform', 'translate(' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ')');
    };
    const step = (ts) => {
      const dt = Math.min(0.05, (ts - last) / 1000 || 0.016),
        v = dt / 1.3,
        d = target - p;
      last = ts;
      p = Math.abs(d) < v ? target : p + (d > 0 ? v : -v);
      draw();
      raf = p === target ? 0 : requestAnimationFrame(step);
    };
    const go = (t) => {
      target = t;
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    draw();
    if (reduce) return () => cancelAnimationFrame(raf);

    /* hero parallax follows cursor */
    const layers = art.querySelectorAll('[data-depth]');
    const onMove = (e) => {
      const r = art.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((el) => {
        const d = +el.dataset.depth;
        el.style.transform = `translate(${x * d}px,${y * d}px)`;
      });
    };
    const onEnter = () => go(1);
    const onLeave = () => {
      layers.forEach((el) => (el.style.transform = ''));
      go(0);
    };

    art.addEventListener('pointermove', onMove);
    art.addEventListener('pointerenter', onEnter);
    art.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      art.removeEventListener('pointermove', onMove);
      art.removeEventListener('pointerenter', onEnter);
      art.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className="hero grid-surface">
      <div className="hero-copy">
        <h1>Learn it.<br /><span className="h1-soft">Build it.</span><br /><span className="h1-red">Break it.</span> <span className="h1-green">Together.</span></h1>
        {/* <p className="lead">Learn, build and find people to grow with.</p> */}
        <div className="row">
          <a className="btn" style={{ color: 'black' }} href="#join">Join the community</a>
          <a className="btn btn-ghost" href="#events">See what&apos;s on</a>
        </div>
      </div>
      <div className="hero-art" id="heroArt" ref={artRef}>
        <svg viewBox="0 0 520 520" role="img" aria-label="A code editor on a laptop with overlapping arches, circles and a wavy line">
          <defs>
            <pattern id="hd" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="2.2" fill="rgba(28,26,23,.34)" />
            </pattern>
          </defs>
          <g data-depth="-10">
            <path className="mul hv hv-arch" d="M40 440V230a120 120 0 0 1 240 0v210z" fill="#4285F4" />
            <rect className="hv hv-dots" x="64" y="212" width="96" height="96" fill="url(#hd)" />
            <circle className="mul hv hv-sun" cx="372" cy="172" r="100" fill="#FBBC04" />
            <path className="mul hv hv-quarter" d="M520 520H330a190 190 0 0 1 190-190z" fill="#EA4335" />
            <circle className="mul hv hv-dot" cx="77" cy="62" r="34" fill="#34A853" />
          </g>
          <g data-depth="4">
            <g className="hv hv-wave">
              <path className="sq" d="M24 480q24-38 48 0t48 0t48 0t48 0t48 0t48 0t48 0" />
              <path d="M24 480q24-38 48 0t48 0t48 0t48 0t48 0t48 0t48 0" fill="none" stroke="transparent" strokeWidth="34" style={{ pointerEvents: 'stroke' }} />
            </g>
          </g>
          <g className="laptop-hover" transform="translate(92 190) rotate(-5 158 102)">
            <rect className="laptop-hitbox" x="-28" y="-14" width="372" height="264" fill="transparent" pointerEvents="all" />
            <g className="hv-laptop">
                <rect x="10" y="16" width="316" height="204" rx="12" fill="#1C1A17" opacity=".16" />
                <rect width="316" height="204" rx="12" fill="#25232C" />
                <circle cx="22" cy="20" r="5" fill="#EA4335" />
                <circle cx="38" cy="20" r="5" fill="#FBBC04" />
                <circle cx="54" cy="20" r="5" fill="#34A853" />
                <text x="158" y="25" textAnchor="middle" fill="#F6F5FF" fontFamily="Bricolage Grotesque,sans-serif" fontWeight="800" fontSize="14">GDG UMIT</text>
                <g strokeLinecap="round" strokeWidth="9" fill="none">
                  <path d="M28 56h56" stroke="#5B9DFF" />
                  <path d="M96 56h104" stroke="#8D8AA0" />
                  <path d="M44 82h84" stroke="#FF6B6B" />
                  <path d="M140 82h56" stroke="#FFC53D" />
                  <path d="M44 108h132" stroke="#3DD68C" />
                  <path d="M28 134h44" stroke="#FFC53D" />
                  <path d="M84 134h92" stroke="#8D8AA0" />
                </g>
                <rect x="186" y="127" width="10" height="16" fill="#F6F5FF" />
                <path d="M-18 204h352l-14 26H-4z" fill="#EDE6D6" />
                <rect x="128" y="204" width="60" height="8" rx="3" fill="#1C1A17" opacity=".18" />
            </g>
          </g>
          <g data-depth="14">
            <g id="heroBadge" ref={badgeRef} transform="translate(80 230)">
              <circle className="bd" r="36" />
              <image href={logo} x="-30" y="-15" width="60" height="30" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
