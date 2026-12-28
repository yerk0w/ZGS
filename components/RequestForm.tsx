'use client';
import { useRef, useState } from 'react';
import { company } from '@/lib/data';
import { useRequest } from './request';

export function RequestForm() {
  const { lines, toggle, edit } = useRequest();
  const [errors, setErrors] = useState<{ contact?: string; message?: string }>({});
  const [text, setText] = useState('');
  const [copied, setCopied] = useState('Скопировать текст');
  const contact = useRef<HTMLInputElement>(null), message = useRef<HTMLTextAreaElement>(null);

  // Письмо собирается в браузере. Чтобы принимать заявки прямо на сайте, замените location.href на fetch к своему серверу.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k) ?? '').trim();
    const next = {
      contact: get('contact') ? undefined : 'Укажите телефон или почту, чтобы мы ответили.',
      message: get('message') || lines.length ? undefined : 'Напишите, что нужно, или отметьте позиции в каталоге.',
    };
    setErrors(next);
    if (next.contact) return contact.current?.focus();
    if (next.message) return message.current?.focus();
    const body = [`Имя и компания: ${get('name') || 'не указано'}`, `Контакт: ${get('contact')}`, '', ...(lines.length ? ['Позиции:', ...lines.map(l => `- ${l.name}${l.qty ? `: ${l.qty} ${l.unit}` : ''}`), ''] : []), get('message')].join('\n').trim();
    setText(body); setCopied('Скопировать текст');
    location.href = `mailto:${company.email}?subject=${encodeURIComponent('Заявка с сайта')}&body=${encodeURIComponent(body)}`;
  }
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied('Скопировано'); } catch { setCopied('Не вышло, напишите на почту вручную'); }
  }
  return (
    <form id="zayavka" noValidate onSubmit={submit}>
      <h3>Заявка на расчёт</h3>
      {lines.length ? (
        <ul className="picked" aria-label="Выбранные позиции">
          {lines.map(l => (
            <li key={l.name}>
              <span>{l.name}</span>
              <input value={l.qty} onChange={e => edit(l.name, { qty: e.target.value })} inputMode="numeric" autoComplete="off" name={`qty-${l.name}`} aria-label={`Количество: ${l.name}`} placeholder="Сколько" />
              <select value={l.unit} onChange={e => edit(l.name, { unit: e.target.value })} aria-label={`Единица: ${l.name}`}>{['шт', 'м', 'компл'].map(u => <option key={u}>{u}</option>)}</select>
              <button type="button" onClick={() => toggle(l.name)} aria-label={`Убрать: ${l.name}`}>×</button>
            </li>
          ))}
        </ul>
      ) : <p className="hint">Пока пусто. Отметьте позиции <a href="#napravleniya">в каталоге</a> или опишите заказ словами.</p>}
      <label htmlFor="f-name">Имя и компания</label>
      <input id="f-name" name="name" autoComplete="name" />
      <label htmlFor="f-contact">Телефон или почта</label>
      <input ref={contact} id="f-contact" name="contact" autoComplete="tel" placeholder="+7 701 000 00 00…" aria-invalid={!!errors.contact} aria-describedby="e-contact" />
      <p className="err" id="e-contact" aria-live="polite">{errors.contact}</p>
      <label htmlFor="f-message">{lines.length ? 'Что добавить' : 'Что нужно и сколько'}</label>
      <textarea ref={message} id="f-message" name="message" rows={4} placeholder="ВБбШв 5×50, 300 м; щит распределительный, 2 шт…" aria-invalid={!!errors.message} aria-describedby="e-message" />
      <p className="err" id="e-message" aria-live="polite">{errors.message}</p>
      <button className="btn" type="submit">Подготовить письмо</button>
      <p className="note">Откроется ваша почта с готовым письмом на {company.email}. Останется нажать «Отправить».</p>
      <div role="status">{text ? <div className="done"><p>Если почтовая программа не открылась, скопируйте текст и отправьте на {company.email}.</p><button className="btn line" type="button" onClick={copy}>{copied}</button></div> : null}</div>
    </form>
  );
}
