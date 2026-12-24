import { useState } from 'react';
import loadData from '../data';

const C = ['var(--blue)', 'var(--red)', 'var(--yellow)', 'var(--green)'];
const shapes = ['50%', '30%', '50% 50% 50% 10%', '20% 50%'];
const getColor = (index) => C[index % C.length];
const getShape = (index) => shapes[index % shapes.length];
const articles = loadData('articles', []);

export default function Articles() {
  const [selected, setSelected] = useState(0);
  const article = articles[selected];
  const selectedColor = getColor(selected);
  const selectedShape = getShape(selected);

  return (
    <section className="section grid-surface articles-section" id="articles">
      <h2 className="display">From our Medium</h2>
      <div className="cat" style={{ '--c': selectedColor }}>
        <div className="cat-list" id="catList" role="tablist" aria-label="Articles" aria-orientation="vertical">
          {articles.map((item, i) => (
            <button
              className="cat-item"
              role="tab"
              id={`art${i}`}
              key={item.title}
              data-i={i}
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              style={{ '--c': getColor(i), '--shape': getShape(i) }}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  setSelected(Math.min(articles.length - 1, selected + 1));
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setSelected(Math.max(0, selected - 1));
                }
              }}
            >
              <span className="n">{i + 1}</span>
              <h4>{item.title}</h4>
            </button>
          ))}
        </div>
        <div
          className="cat-view"
          id="catView"
          role={article ? 'tabpanel' : 'status'}
          aria-labelledby={article ? `art${selected}` : undefined}
          style={{ '--c': selectedColor }}
        >
          {article ? (
            <>
              <div className="cat-art" style={{ '--c': selectedColor }}>
                <div className="cat-pic" style={{ '--c': selectedColor, '--shape': selectedShape }}>{article.thumb ? <img src={article.thumb} /> : '</>'}</div>
                <i className="blob x1" style={{ background: getColor(selected + 1) }}></i>
                <i className="blob x2" style={{ background: getColor(selected + 2) }}></i>
              </div>
              <h3>{article.title}</h3>
              <div className="cat-foot">
                <a className="btn" href={article.url} target="_blank" rel="noopener">Read on Medium</a>
                <span>{article.date}</span>
              </div>
            </>
          ) : (
            <p className="empty">No articles yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
