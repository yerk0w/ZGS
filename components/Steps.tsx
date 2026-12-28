const rows = [['Кабель ВБбШв 5×50', '300 м'], ['Щит распределительный', '2 шт'], ['Светильник складской', '48 шт'], ['Каска защитная', '20 шт']];

const Sheet = ({ checked }: { checked?: boolean }) => (
  <div className="sheet">
    <b>{checked ? 'Расчёт' : 'Спецификация'}</b>
    {rows.map(([n, q]) => <p key={n}><span>{n}</span><em>{q}</em>{checked ? <i>✓</i> : null}</p>)}
    {checked ? <strong>Марки подобраны, цена посчитана</strong> : null}
  </div>
);

// Барабан с кабелем и ящики: всё из списка приезжает вместе
const Load = () => (
  <svg className="load" viewBox="0 0 360 230" aria-hidden="true">
    <path d="M10 206h340" stroke="#8a5a34" strokeWidth="10" /><path d="M30 218h40M160 218h40M290 218h40" stroke="#6d4526" strokeWidth="14" />
    <g transform="translate(94 122)"><circle r="78" fill="#c89562" /><circle r="78" fill="none" stroke="#8a5a34" strokeWidth="6" />{[0, 30, 60, 90, 120, 150].map(a => <path key={a} d="M-74 0H74" stroke="#a87443" strokeWidth="2.5" transform={`rotate(${a})`} />)}<circle r="46" fill="#1d1e23" />{[40, 34, 28, 22].map(r => <circle key={r} r={r} fill="none" stroke="#4a4d57" strokeWidth="1.6" />)}<circle r="16" fill="#c89562" stroke="#8a5a34" strokeWidth="4" /><circle r="5" fill="#3a2414" /></g>
    <g transform="translate(188 104)"><rect width="78" height="96" fill="#d8dce3" stroke="#8e96a3" strokeWidth="3" /><rect x="10" y="12" width="58" height="72" fill="#eef0f4" stroke="#8e96a3" strokeWidth="2" /><path d="M39 30l-11 19h9l-4 17 14-22h-9z" fill="#f0c800" stroke="#14161f" strokeWidth="1.5" /><rect x="60" y="44" width="5" height="16" fill="#4b5061" /></g>
    <g transform="translate(276 138)"><rect width="66" height="62" fill="#d9a56c" stroke="#8a5a34" strokeWidth="3" /><path d="M0 18h66M33 0v18" stroke="#8a5a34" strokeWidth="3" /></g>
    <g transform="translate(276 94)"><path d="M4 42a29 29 0 0 1 58 0z" fill="#f28a1d" stroke="#a85708" strokeWidth="3" /><path d="M-2 42h70" stroke="#a85708" strokeWidth="6" strokeLinecap="round" /><path d="M27 14h12v26H27z" fill="#ffa94d" /></g>
  </svg>
);

const steps = [
  { t: 'Пришлите список', p: 'Спецификация, проект или просто перечень позиций. Чего нет на сайте, тоже спрашивайте.', art: <Sheet /> },
  { t: 'Получите расчёт', p: 'Менеджер подберёт оборудование и посчитает стоимость. Цена зависит от марки и объёма.', art: <Sheet checked /> },
  { t: 'Примите поставку', p: 'Привезём всё комплектом, чтобы вы не собирали заказ по разным поставщикам.', art: <Load /> },
];

export function Steps() {
  return (
    <section className="steps" id="zakaz">
      <div className="steps-top"><h2>Как заказать</h2><a className="btn" href="#zayavka">Начать со списка</a></div>
      <ol>{steps.map(s => <li key={s.t}><div className="art" aria-hidden="true">{s.art}</div><h3>{s.t}</h3><p>{s.p}</p></li>)}</ol>
      <p className="sample">Позиции на листах приведены для примера.</p>
    </section>
  );
}
