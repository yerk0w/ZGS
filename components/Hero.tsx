'use client';
import { asset } from '../lib/asset';
import { useEffect, useRef } from 'react';
import { directions } from '@/lib/data';

const layers = ['Медные жилы в изоляции', 'Поясная изоляция', 'Броня из стальных лент', 'Защитный шланг из ПВХ'];

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hero.current!, $ = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) el.classList.add('still');
    let stop = () => {}, gone = false;
    // three.js грузится отдельно и не задерживает текст
    import('@/lib/cable').then(({ mountCable }) => {
      if (gone) return;
      stop = mountCable({
        hero: el, stage: $('.stage'), canvas: $('canvas'), layersBox: $('.layers'), coresBox: $('.cores'),
        say: [$('.say0'), $('.say1'), $('.say2')],
      }, still);
    }).catch(() => el.classList.add('still', 'nogl'));
    return () => { gone = true; stop(); };
  }, []);
  return (
    <section className="hero" ref={hero} aria-label="Главное">
      <div className="stage">
        <div className="say say0">
          <h1>Комплексное снабжение электро&shy;оборудованием</h1>
          <div className="intro">
            <p>Кабель, щиты, автоматика, свет, СКС и ИБП одной поставкой. Работаем в Атырау с 2012 года.</p>
            <a className="btn" href="#zayavka">Отправить заявку</a>
          </div>
        </div>
        <div className="say say1" aria-hidden="true">
          <p className="h">Кабель ВБбШв в разрезе</p>
          <p>Бронированный силовой кабель из нашего ассортимента. Стальная броня защищает жилы от повреждений.</p>
        </div>
        <div className="say say2" aria-hidden="true"><p className="h">Один поставщик, пять направлений</p></div>
        <canvas aria-hidden="true" />
        <img className="fallback" src={asset("/img/kabel.webp")} width={1600} height={1200} alt="" />
        <div className="layers" aria-hidden="true">{layers.map(t => <span key={t}>{t}</span>)}</div>
        <div className="cores" aria-hidden="true">{directions.map(d => <a key={d.id} tabIndex={-1} href={`#${d.id}`}>{d.short}</a>)}</div>
      </div>
    </section>
  );
}
