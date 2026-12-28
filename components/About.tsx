import { asset } from '../lib/asset';
import { company } from '@/lib/data';
import { cities, kz } from '@/lib/map';

const [ax, ay] = cities.atyrau;

export function About() {
  return (
    <section className="about" id="kompaniya">
      <div className="shot">
        <img src={asset("/img/zavod.webp")} srcSet={`${asset("/img/zavod-800.webp")} 800w, ${asset("/img/zavod.webp")} 2200w`} sizes="100vw" width={2200} height={1469} loading="lazy" alt="Промышленный завод ночью, освещённый прожекторами" />
        <h2>На рынке Казахстана с&nbsp;2012&nbsp;года</h2>
      </div>
      <div className="base">
        <svg className="kz" viewBox="0 0 800 440" role="img" aria-label="Карта Казахстана, офис компании в Атырау">
          <defs><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5.5" cy="5.5" r="2.6" fill="#8fa0f0" /></pattern></defs>
          <path d={kz} fill="url(#dots)" stroke="#5b6bc4" strokeWidth="1.5" />
          {([['Астана', cities.astana], ['Алматы', cities.almaty]] as const).map(([n, [x, y]]) => <g key={n}><circle cx={x} cy={y} r="6" fill="#fff" stroke="#0b1030" strokeWidth="3" /><text x={x} y={y - 16} textAnchor="middle">{n}</text></g>)}
          <circle className="ping" cx={ax} cy={ay} r="14" /><circle cx={ax} cy={ay} r="11" fill="#e8303c" stroke="#fff" strokeWidth="4" />
          <text className="home" x={ax + 24} y={ay + 11}>Атырау</text>
        </svg>
        <div className="tx">
          <p className="lead">{company.name} поставляет электрооборудование для электрических и информационных сетей, светотехнику и кабель мировых производителей.</p>
          <ul>
            <li><b>Проектам</b><span>Комплектуем крупные коммерческие и государственные стройки.</span></li>
            <li><b>Оптовикам</b><span>Снабжаем компании, которые закупают партиями.</span></li>
            <li><b>Партнёрам</b><span>Держим особые условия для поставщиков и постоянных покупателей.</span></li>
          </ul>
          <dl><div><dt>БИН</dt><dd>{company.bin}</dd></div><div><dt>Офис</dt><dd>{company.address}</dd></div></dl>
        </div>
      </div>
    </section>
  );
}
