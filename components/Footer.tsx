import { company, directions } from '@/lib/data';

export function Footer() {
  return (
    <footer>
      <div className="foot">
        <p className="mark" translate="no">ZetGlobalSupport</p>
        <nav aria-label="Направления">{directions.map(d => <a key={d.id} href={`#${d.id}`}><i style={{ background: d.color }} aria-hidden="true" />{d.short}</a>)}</nav>
        <address><a href={`tel:${company.tel}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><span>{company.address}</span></address>
        <p className="soc"><a href="https://www.instagram.com/zgs.sales/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/profile.php?id=100017837949987" target="_blank" rel="noopener">Facebook</a></p>
      </div>
      <p className="legal">{company.name}, БИН {company.bin}</p>
    </footer>
  );
}
