'use client';
import type { Direction } from '@/lib/data';
import { usePicked } from '../request';
import { Item } from './Item';
import { Photo } from './Photo';

function Spot({ name, label, x, y }: { name: string; label: string; x: number; y: number }) {
  const [on, toggle] = usePicked(name);
  return <button className="spot" type="button" aria-pressed={on} aria-label={`${label}: ${on ? 'убрать из заявки' : 'добавить в заявку'}`} style={{ left: `${x}%`, top: `${y}%` }} onClick={toggle}><i aria-hidden="true" /><span>{label}</span></button>;
}

export function Safety({ d }: { d: Direction }) {
  return (
    <div className="safety">
      <Photo d={d} sizes="(max-width:900px) 90vw, 60vw">
        <Spot name={d.items[0]} label="Каски" x={49} y={27} />
        <Spot name={d.items[2]} label="Жилеты" x={55} y={78} />
      </Photo>
      <div className="tx"><h3>{d.title}</h3><p>Каски и жилеты можно отметить прямо на фото.</p><ul>{d.items.map(n => <Item key={n} name={n} unit={n === 'Аптечки' ? 'шт' : 'компл'} />)}</ul></div>
    </div>
  );
}
