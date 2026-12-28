'use client';
import { useState, type CSSProperties } from 'react';
import { brands, directions } from '@/lib/data';

const used = [0, 1, 2, 3];

export function Brands() {
  const [dir, setDir] = useState<number | null>(null);
  const count = dir === null ? brands.length : brands.filter(b => b.dirs.includes(dir)).length;
  return (
    <section className="brands" id="marki">
      <div className="brands-top">
        <h2>Марки в поставке</h2>
        <div className="filter" role="group" aria-label="Показать марки по направлению">
          <button type="button" aria-pressed={dir === null} onClick={() => setDir(null)}>Все</button>
          {used.map(i => <button key={i} type="button" aria-pressed={dir === i} style={{ '--c': directions[i].color } as CSSProperties} onClick={() => setDir(dir === i ? null : i)}><i aria-hidden="true" />{directions[i].short}</button>)}
          <output aria-live="polite">Марок: {count}</output>
        </div>
      </div>
      <ul>
        {brands.map(b => {
          const lit = dir !== null && b.dirs.includes(dir);
          return (
            <li key={b.name} data-lit={lit || undefined} data-dim={(dir !== null && !lit) || undefined}>
              <i aria-hidden="true">{b.dirs.map(d => <u key={d} style={{ background: directions[d].color }} />)}</i>
              <b translate="no">{b.name}</b><span>{b.what}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
