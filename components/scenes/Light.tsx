'use client';
import { useState, type CSSProperties } from 'react';
import type { Direction } from '@/lib/data';
import { BreakerFace } from './Breaker';
import { Item } from './Item';
import { Photo } from './Photo';

const tone = (k: number) => (k < 3600 ? 'Тёплый: зоны отдыха, гостиницы' : k < 5200 ? 'Нейтральный: офисы, магазины' : 'Холодный: цеха, склады');

// Свет: автомат включает зал, ползунок меняет цветовую температуру
export function Light({ d }: { d: Direction }) {
  const [on, setOn] = useState(true);
  const [k, setK] = useState(4000);
  const warm = Math.max(0, (4000 - k) / 1000), cold = Math.max(0, (k - 4400) / 2100);
  return (
    <div className="light" data-night={!on || undefined}>
      <Photo d={d} sizes="80vw" off={!on}>
        <span className="tint" aria-hidden="true" style={{ background: warm ? `rgb(255 170 70 / ${(warm * .62).toFixed(2)})` : `rgb(120 175 255 / ${(cold * .5).toFixed(2)})`, opacity: on ? 1 : 0 } as CSSProperties} />
        <h3>{d.title}</h3>
        <div className="desk">
          <button className="sw" type="button" role="switch" aria-checked={on} aria-label="Свет в зале" onClick={() => setOn(v => !v)}><BreakerFace on={on} /></button>
          <div>
            <label htmlFor="kelvin">Цветовая температура <output htmlFor="kelvin">{k}&nbsp;К</output></label>
            <input id="kelvin" type="range" min={3000} max={6500} step={100} value={k} disabled={!on} onChange={e => setK(+e.target.value)} />
            <p>{on ? tone(k) : 'Свет выключен. Щёлкните автомат.'}</p>
          </div>
        </div>
      </Photo>
      <ul className="row2">{d.items.map(n => <Item key={n} name={n} />)}</ul>
    </div>
  );
}
