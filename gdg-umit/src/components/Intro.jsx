import { useEffect, useRef, useState } from 'react';
import introVideo from '../assets/intro.mp4';

export default function Intro() {
  const [show, setShow] = useState(() => !matchMedia('(prefers-reduced-motion:reduce)').matches);
  const elRef = useRef(null);
  const vidRef = useRef(null);
  const sndRef = useRef(null);
  const skipRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const enter = () => {
      root.classList.remove('intro-lock');
      root.classList.add('site-in');
    };

    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      enter();
      return;
    }
    if (!show) return;

    const el = elRef.current,
      v = vidRef.current,
      snd = sndRef.current,
      skip = skipRef.current;

    let ended = false,
      stamped = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const end = () => {
      if (ended) return;
      ended = true;
      v.pause();
      const b = el.querySelector('.badge').getBoundingClientRect();
      el.style.setProperty('--cx', b.left + b.width / 2 + 'px');
      el.style.setProperty('--cy', b.top + b.height / 2 + 'px');
      el.classList.add('wipe');
      later(() => {
        el.classList.add('cleared');
        enter();
      }, 1150);
      later(() => setShow(false), 1800);
    };

    const stamp = () => {
      if (stamped || ended) return;
      stamped = true;
      el.classList.add('stamp');
      later(() => el.classList.add('hit'), 120);
    };

    const onTime = () => {
      if (v.currentTime >= 1.6) stamp();
    };
    const unmute = () => {
      v.muted = false;
      v.play().then(
        () => { snd.hidden = true; },
        () => { snd.hidden = false; },
      );
    };
    const onFirstInteract = () => {
      if (v.muted && !ended) unmute();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') end();
    };
    const types = ['pointerdown', 'keydown', 'touchstart'];

    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', end);
    v.addEventListener('error', end);

    // try with sound; browsers may block that until the visitor interacts
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      snd.hidden = false;
    });

    snd.addEventListener('click', unmute);
    types.forEach((t) => addEventListener(t, onFirstInteract, { once: true }));
    later(stamp, 2600); // fallback if the video can't play
    later(end, 7000); // safety net
    skip.addEventListener('click', end);
    addEventListener('keydown', onKey);

    return () => {
      timers.forEach(clearTimeout);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', end);
      v.removeEventListener('error', end);
      snd.removeEventListener('click', unmute);
      types.forEach((t) => removeEventListener(t, onFirstInteract));
      skip.removeEventListener('click', end);
      removeEventListener('keydown', onKey);
    };
  }, [show]);

  if (!show) return null;

  return (
    <div className="intro" id="intro" role="dialog" aria-label="GDG UMIT 2026-27 intro" ref={elRef}>
      <video id="introVid" src={introVideo} playsInline preload="auto" aria-hidden="true" ref={vidRef}></video>
      <div className="pop badge" aria-hidden="true">
        <svg viewBox="0 0 120 60">
          <path d="M44 8 12 30" fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" stroke="#EA4335" />
          <path d="M12 30 44 52" fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" stroke="#4285F4" />
          <path d="M76 8 108 30" fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" stroke="#34A853" />
          <path d="M108 30 76 52" fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" stroke="#FBBC04" />
        </svg>
      </div>
      <i className="pop s1"></i>
      <i className="pop s2"></i>
      <i className="pop s3"></i>
      <i className="pop s4"></i>
      <div className="ripples" aria-hidden="true">
        <b className="rip" style={{ '--i': 0 }}></b>
        <b className="rip" style={{ '--i': 1 }}></b>
        <b className="rip" style={{ '--i': 2 }}></b>
        <b className="rip" style={{ '--i': 3 }}></b>
        <b className="rip" style={{ '--i': 4 }}></b>
      </div>
      <button className="intro-sound" id="introSound" ref={sndRef} hidden>Tap for sound</button>
      <button className="intro-skip" id="introSkip" ref={skipRef}>Skip intro</button>
    </div>
  );
}
