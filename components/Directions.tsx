'use client';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { directions } from '@/lib/data';
import { loom } from '@/lib/loom';
import { CableLab } from './scenes/CableLab';
import { Item } from './scenes/Item';
import { Light } from './scenes/Light';
import { Panel } from './scenes/Panel';
import { Photo } from './scenes/Photo';
import { Rack } from './scenes/Rack';
import { Safety } from './scenes/Safety';

const [kabel, shchity, svet, svyaz, siz] = directions;

// У каждого направления своя сцена
const scenes: ReactNode[] = [
  <div className="s-cable" key="kabel">
    <Photo d={kabel} sizes="(max-width:900px) 90vw, 30vw" />
    <div className="tx"><h3>{kabel.title}</h3><p>Выберите марку и посмотрите, что значат буквы и какой слой за что отвечает.</p><CableLab /></div>
    <ul className="row3">{kabel.items.map(n => <Item key={n} name={n} unit="м" />)}</ul>
  </div>,
  <div className="s-panel" key="shchity">
    <Panel items={shchity.items} />
    <div className="tx"><h3>{shchity.title}</h3><p>От одного автомата до собранного щита и промышленного оборудования.</p><Photo d={shchity} sizes="(max-width:900px) 90vw, 26vw" /></div>
  </div>,
  <Light d={svet} key="svet" />,
  <div className="s-rack" key="svyaz">
    <Rack items={svyaz.items} />
    <div className="tx"><Photo d={svyaz} sizes="(max-width:900px) 90vw, 30vw" /><h3>{svyaz.title}</h3><p>Нажмите на блок в стойке, чтобы добавить его в заявку.</p></div>
  </div>,
  <Safety d={siz} key="siz" />,
];

// Пять жил выходят из 3D-кабеля, тянутся за прокруткой и подключаются каждая к своему разделу
export function Directions() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = root.current!, svg = sec.querySelector('svg')!, groups = [...svg.querySelectorAll('g')], arts = [...sec.querySelectorAll<HTMLElement>('.dir')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let wires: { len: number; down: number }[] = [], raf = 0;
    const measure = () => {
      const box = sec.getBoundingClientRect(), W = sec.clientWidth, l = loom(W);
      svg.setAttribute('viewBox', `0 0 ${W} ${box.height}`); svg.style.height = box.height + 'px';
      wires = arts.map((a, i) => {
        const port = a.querySelector('[data-port]')?.getBoundingClientRect(); // точка ввода, если она у сцены своя
        const r = a.querySelector('[data-plug]')!.getBoundingClientRect(), x = l.x(4 - i), y = (port ? port.top + port.height / 2 : r.top + Math.min(r.height * 0.3, 120)) - box.top, R = l.gap * 1.1, end = r.left;
        const d = `M${x} -2V${(y - R).toFixed(1)}Q${x} ${y.toFixed(1)} ${(x + R).toFixed(1)} ${y.toFixed(1)}H${end.toFixed(1)}`;
        groups[i].querySelectorAll('path').forEach(p => p.setAttribute('d', d));
        const f = a.getBoundingClientRect();
        a.style.setProperty('--lug', `${y - (f.top - box.top)}px`); a.style.setProperty('--lugx', `${r.left - f.left}px`);
        return { len: groups[i].querySelector('path')!.getTotalLength(), down: y };
      });
      paint();
    };
    const paint = () => {
      raf = 0;
      const top = sec.getBoundingClientRect().top, vh = innerHeight;
      const front = vh - top - Math.min(vh * 0.26, Math.max(0, vh - top) * 0.3);
      wires.forEach((w, i) => {
        // Последний горизонтальный отрезок жила проходит быстрее
        const past = front - w.down, seen = still ? w.len : past < 0 ? Math.max(0, front) : Math.min(w.len, w.down + past * 1.6);
        groups[i].style.strokeDasharray = `${seen} ${w.len + 10}`;
        arts[i].classList.toggle('live', seen >= w.len - 1);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    sec.classList.add('armed');
    const ro = new ResizeObserver(measure); ro.observe(sec);
    addEventListener('scroll', onScroll, { passive: true });
    return () => { ro.disconnect(); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="dirs" ref={root}>
      <svg className="wires" aria-hidden="true" fill="none">
        {directions.map((d, i) => (
          <g key={d.id} style={{ '--c': d.color } as CSSProperties}>
            <path className="w-sh" /><path className="w-edge" /><path className="w-body" />{i === 4 ? <path className="w-pe" /> : null}<path className="w-hi" />
          </g>
        ))}
      </svg>
      <div className="dirs-head" id="napravleniya"><h2>Что поставляем</h2><p>Привозим сертифицированное оборудование для коммерческих и государственных строек и для оптовых компаний. Всё ниже можно трогать: что отметите, попадёт в заявку.</p></div>
      {directions.map((d, i) => <article className="dir" key={d.id} id={d.id} style={{ '--i': i, '--c': d.color } as CSSProperties}><span className="lug" aria-hidden="true" />{scenes[i]}</article>)}
    </section>
  );
}
