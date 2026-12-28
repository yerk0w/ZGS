'use client';
import { usePicked } from '../request';

export function Item({ name, unit }: { name: string; unit?: string }) {
  const [on, toggle] = usePicked(name, unit);
  return (
    <li className="item"><button type="button" aria-pressed={on} onClick={toggle}>
      <span>{name}</span><i aria-hidden="true" /><em>{on ? 'В заявке' : 'В заявку'}</em>
    </button></li>
  );
}
