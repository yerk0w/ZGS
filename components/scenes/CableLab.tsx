'use client';
import { useId, useState } from 'react';
import { marks, type Layer, type Mark } from '@/lib/data';
import { usePicked } from '../request';

const TINT = ['#7a4526', '#26272c', '#9aa0a8', '#1f5fb8', '#2f8f3f'];
const round = (n: number) => Math.round(n * 10) / 10;
const ring = (n: number, R: number, a0 = -90) => Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return [round(Math.cos(a) * R), round(Math.sin(a) * R)] as const; });
const STRANDS = [...ring(1, 0), ...ring(6, 13.6), ...ring(12, 26.6, -75)];

function Core({ x, y, r, color, metal, dim }: { x: number; y: number; r: number; color: string; metal: string; dim: (l: Layer) => number }) {
  const thin = r < 40;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={color} stroke="#14161f" strokeOpacity=".45" strokeWidth="1.5" opacity={dim('ins')} />
      {color === TINT[4] ? <path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0L${r * .74} 0A${r * .74} ${r * .74} 0 0 0 ${-r * .74} 0Z`} fill="#f0c800" opacity={dim('ins')} /> : null}
      <g opacity={dim('core')}>
        {thin ? <circle r={r * .55} fill={metal} /> : <><circle r={r * .74} fill="#3a2a20" fillOpacity=".55" />{STRANDS.map(([a, b]) => <circle key={`${a},${b}`} cx={a} cy={b} r="6.5" fill={metal} />)}</>}
      </g>
    </g>
  );
}

function Section({ m, hi }: { m: Mark; hi: Layer | null }) {
  const id = useId();
  const dim = (l: Layer) => (!hi || hi === 'all' || hi === l ? 1 : .16);
  const cores = m.cores === 10 ? [...ring(2, 27, 0), ...ring(8, 82)] : ring(m.cores, m.cores === 5 ? 80 : 72, m.cores === 4 ? -45 : -90);
  const r = m.cores === 10 ? 25 : m.cores === 5 ? 45 : 48;
  const metal = `url(#${id}${m.metal})`;
  return (
    <svg className="section" viewBox="-200 -200 400 400" role="img" aria-label={`Кабель ${m.name} в разрезе`}>
      <defs>
        <radialGradient id={`${id}cu`} cx=".35" cy=".3"><stop stopColor="#ffd0a6" /><stop offset=".5" stopColor="#d98548" /><stop offset="1" stopColor="#9a4f22" /></radialGradient>
        <radialGradient id={`${id}al`} cx=".35" cy=".3"><stop stopColor="#fff" /><stop offset=".5" stopColor="#c3c9d1" /><stop offset="1" stopColor="#7e8692" /></radialGradient>
        <linearGradient id={`${id}sh`} x2=".7" y2="1"><stop stopColor="#4a4c54" /><stop offset=".45" stopColor="#1d1e22" /><stop offset="1" stopColor="#0c0d0f" /></linearGradient>
        <linearGradient id={`${id}st`} x2="1" y2="1"><stop stopColor="#f3f5f8" /><stop offset=".5" stopColor="#8f98a5" /><stop offset="1" stopColor="#dde1e7" /></linearGradient>
      </defs>
      <circle r="186" fill={`url(#${id}sh)`} opacity={dim('sheath')} />
      <circle r="164" fill="#fff" />
      {m.armour ? <g fill="none" stroke={`url(#${id}st)`} strokeWidth="7" opacity={dim('armour')}><circle r="159" strokeDasharray="930 69" transform="rotate(20)" /><circle r="150" strokeDasharray="870 72" transform="rotate(200)" /></g> : null}
      {m.screen ? <circle r="155" fill="none" stroke={`url(#${id}st)`} strokeWidth="6" opacity={dim('screen')} /> : null}
      <circle r="143" fill="#d5dae2" opacity={dim('belt')} />
      <circle r="134" fill="#aab1bd" opacity={hi && hi !== 'all' ? .25 : 1} />
      {cores.map(([x, y], i) => <Core key={`${m.name}${i}`} x={x} y={y} r={r} metal={metal} dim={dim} color={m.cores === 10 ? (i === 0 ? TINT[3] : i === 1 ? TINT[0] : '#f7f8fa') : m.cores === 4 && i === 2 ? TINT[4] : TINT[i]} />)}
    </svg>
  );
}

// Разбор марки: выбираешь кабель, наводишь на букву, подсвечивается слой
export function CableLab() {
  const [at, setAt] = useState(0);
  const [hi, setHi] = useState<number | null>(null);
  const m = marks[at], layer = hi === null ? null : m.parts[hi][2];
  const [on, toggle] = usePicked(`Кабель ${m.name}`, 'м');
  return (
    <div className="lab">
      <div className="lab-tabs" role="group" aria-label="Марка кабеля">
        {marks.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setHi(null); }}>{x.name}</button>)}
      </div>
      <div className="lab-body">
        <Section m={m} hi={layer} />
        <div className="lab-info">
          <p className="lab-kind">{m.kind}</p>
          <ul onPointerLeave={() => setHi(null)}>
            {m.parts.map(([k, v], i) => (
              <li key={k + i}><button type="button" aria-pressed={hi === i} onPointerEnter={e => { if (e.pointerType === 'mouse') setHi(i); }} onClick={() => setHi(hi === i ? null : i)}><b>{k}</b><span>{v}</span></button></li>
            ))}
          </ul>
          {m.metal === 'cu' && m.cores !== 10 ? <p className="lab-note">Буквы А в начале нет, значит жилы медные.</p> : null}
          <button className="btn" type="button" aria-pressed={on} onClick={toggle}>{on ? `${m.name} в заявке, убрать` : `Добавить ${m.name} в заявку`}</button>
        </div>
      </div>
    </div>
  );
}
