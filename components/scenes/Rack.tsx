'use client';
import { usePicked } from '../request';

const times = (n: number) => Array.from({ length: n }, (_, i) => i);
const CORD = ['#1f5fb8', '#c9ced6', '#1f5fb8', '#f0c800', '#c9ced6', '#c4202b'];

// Лицевые панели: патч-панель, органайзер, ИБП, рабочая станция, видеорегистратор
const FACES = [
  <g key="patch">{times(24).map(i => <g key={i} transform={`translate(${34 + i * 18.6} 14)`}><rect width="13" height="13" rx="1" fill="#05070b" /><path d="M3 9h7" stroke="#c9a24a" strokeWidth="1.6" />{i % 3 !== 1 ? <path d={`M6.5 8C6.5 ${34 + i % 4 * 3} ${i % 2 ? 18 : -6} ${32 + i % 3 * 4} ${i % 2 ? 22 : -10} 52`} stroke={CORD[i % 6]} strokeWidth="4.2" fill="none" strokeLinecap="round" /> : null}</g>)}</g>,
  <g key="org" fill="none" stroke="#7b8494" strokeWidth="4">{times(6).map(i => <rect key={i} x={44 + i * 78} y="9" width="26" height="36" rx="7" />)}{[0, 1, 2].map(i => <path key={i} d={`M22 ${22 + i * 6}C120 ${16 + i * 7} 300 ${34 + i * 3} 498 ${20 + i * 6}`} stroke={CORD[i * 2 + (i === 2 ? 1 : 0)]} strokeWidth="4.5" />)}</g>,
  <g key="ups"><rect x="34" y="11" width="120" height="32" rx="2" fill="#0a1a2c" /><g className="bars" fill="#58c1ff">{times(5).map(i => <rect key={i} x={98 + i * 10} y="18" width="7" height="18" />)}</g><path d="M60 16l-10 13h8l-3 10 11-14h-8z" fill="#58c1ff" />{times(22).map(i => <path key={i} d={`M${180 + i * 12} 12v30`} stroke="#05070b" strokeWidth="5" />)}<circle cx="470" cy="27" r="9" fill="#05070b" stroke="#7b8494" strokeWidth="2" /></g>,
  <g key="pc">{times(4).map(i => <g key={i} transform={`translate(${34 + i * 92} 10)`}><rect width="84" height="34" rx="2" fill="#2a303c" stroke="#59606f" /><path d="M8 26h46" stroke="#05070b" strokeWidth="4" /><circle className="blink" style={{ animationDelay: `${i * -.37}s` }} cx="72" cy="10" r="3" fill="#48d06a" /></g>)}<rect x="414" y="18" width="24" height="8" fill="#05070b" /><rect x="444" y="18" width="24" height="8" fill="#05070b" /></g>,
  <g key="nvr"><rect x="34" y="10" width="176" height="34" rx="2" fill="#05070b" />{times(4).map(i => <rect key={i} x={39 + i * 42.5} y="14" width="39" height="26" fill={['#27496e', '#34516b', '#1f3b57', '#2c4660'][i]} />)}<circle className="blink" cx="46" cy="20" r="3" fill="#ff4d4d" /><circle cx="264" cy="27" r="14" fill="#10141c" stroke="#7b8494" strokeWidth="2" /><circle cx="264" cy="27" r="6" fill="#27496e" />{times(12).map(i => <rect key={i} x={304 + i * 14} y="21" width="9" height="12" fill="#05070b" />)}</g>,
];

function Unit({ name, i }: { name: string; i: number }) {
  const [on, toggle] = usePicked(name);
  return (
    <button className="unit" type="button" aria-pressed={on} onClick={toggle}>
      <svg viewBox="0 0 520 54" aria-hidden="true" data-port={i === 1 || undefined}><rect width="520" height="54" fill="#3a4150" /><path d="M0 1h520" stroke="#6b7384" strokeWidth="2" /><circle cx="11" cy="13" r="3.5" fill="#0c0f15" /><circle cx="11" cy="41" r="3.5" fill="#0c0f15" /><circle cx="509" cy="13" r="3.5" fill="#0c0f15" /><circle cx="509" cy="41" r="3.5" fill="#0c0f15" />{FACES[i]}</svg>
      <span>{name}</span><i aria-hidden="true" />
    </button>
  );
}

// Стойка: каждая группа товаров занимает своё место
export function Rack({ items }: { items: string[] }) {
  return <div className="rack" data-plug="">{items.map((n, i) => <Unit key={n} name={n} i={i} />)}</div>;
}
