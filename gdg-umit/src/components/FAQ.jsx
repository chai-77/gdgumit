import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import loadData from '../data';

const C = { blue: 'var(--blue)', red: 'var(--red)', yellow: 'var(--yellow)', green: 'var(--green)' };
const faqs = loadData('faq', []);

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const [ref, seen] = useReveal();

  return (
    <div
      ref={ref}
      className={`faq-item reveal${seen ? ' in' : ''}${open ? ' open' : ''}`}
      style={{ '--c': C[item.color] ?? item.color ?? C.blue, '--shape': item.shape }}
    >
      <button
        className="faq-question"
        type="button"
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        onClick={() => setOpen((o) => !o)}
      >
        <h3>{item.question}</h3>
        <span className="faq-plus" aria-hidden="true">+</span>
      </button>
      <div
        className="faq-answer"
        id={`faq-answer-${index}`}
        aria-hidden={!open}
      >
        <div className="faq-answer-content">
          {open && <i className="faq-shape" aria-hidden="true"></i>}
          <p>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="section grid-surface" id="faq">
      <h2 className="display">FAQ</h2>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <FAQItem key={`${item.question}-${index}`} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
