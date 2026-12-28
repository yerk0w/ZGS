'use client';
import { asset } from '../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { company } from '@/lib/data';
import { useRequest } from './request';

const links = [['#napravleniya', 'Что поставляем'], ['#marki', 'Марки'], ['#kompaniya', 'О компании'], ['#zakaz', 'Как заказать'], ['#kontakty', 'Контакты']];

export function Header() {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const { lines } = useRequest();
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); burger.current?.focus(); } };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className="top">
      <a className="logo" href="#main" aria-label="ZetGlobalSupport, в начало"><img src={asset("/img/logo.png")} width={213} height={70} alt="ZetGlobalSupport" /></a>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Разделы" onClick={() => setOpen(false)}>
        {links.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
        <a className="navtel" href={`tel:${company.tel}`}>{company.phone}</a>
      </nav>
      <a className="tel" href={`tel:${company.tel}`}>{company.phone}</a>
      <a className="btn small" href="#zayavka">Заявка{lines.length ? <b key={lines.length} aria-label={`, позиций: ${lines.length}`}>{lines.length}</b> : null}</a>
      <button ref={burger} className="burger" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Закрыть' : 'Меню'}</button>
    <span className="progress" aria-hidden="true" />
    </header>
  );
}
