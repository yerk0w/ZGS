import { company, people } from '@/lib/data';
import { RequestForm } from './RequestForm';

export function Contact() {
  return (
    <section className="contact" id="kontakty">
      <div className="info">
        <h2>Напишите или позвоните</h2>
        <a className="big" href={`tel:${company.tel}`}>{company.phone}</a>
        <a className="big" href={`mailto:${company.email}`}>{company.email}</a>
        <p>{company.address}<br /><a href={company.map} target="_blank" rel="noopener">Найти на карте 2ГИС</a></p>
        <ul>{people.map(p => <li key={p.mail}><b>{p.ask}</b><span>{p.role}</span><a href={`mailto:${p.mail}`}>{p.mail}</a></li>)}</ul>
      </div>
      <RequestForm />
    </section>
  );
}
