'use client';
import { BreakerFace } from './Breaker';
import { usePicked } from '../request';

// Мягкие переносы для узких табличек
const soft = (s: string) => s.replace('Электроустан', 'Электро\u00adустан').replace('Распредели', 'Распреде\u00adли').replace('коммутацион', 'комму\u00adтацион').replace('оборудование', 'обору\u00adдование').replace('Автоматиз', 'Автомати\u00adз').replace('Промышл', 'Промыш\u00adл').replace('установочн', 'устано\u00adвочн');

function Way({ name, poles }: { name: string; poles: number }) {
  const [on, toggle] = usePicked(name);
  return (
    <button className="way" type="button" aria-pressed={on} onClick={toggle}>
      <BreakerFace on={on} poles={poles} /><span className="plate"><i className="led" aria-hidden="true" />{soft(name)}</span>
    </button>
  );
}

// Щит: каждая группа товаров висит на своём автомате. Включил, и она в заявке
export function Panel({ items }: { items: string[] }) {
  return (
    <div className="cabinet" data-plug="">
      <div className="rail">{items.map((n, i) => <Way key={n} name={n} poles={[1, 2, 1, 2, 1][i] ?? 1} />)}<p className="cab-top"><span className="cab-sign">Включите автомат, и позиция попадёт в заявку</span></p></div>
    </div>
  );
}
