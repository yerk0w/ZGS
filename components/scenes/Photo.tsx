import { asset } from '../../lib/asset';
import type { CSSProperties, ReactNode } from 'react';
import type { Direction } from '@/lib/data';

export function Photo({ d, sizes, off, children }: { d: Direction; sizes: string; off?: boolean; children?: ReactNode }) {
  return (
    <div className="ph" data-plug={d.id === 'kabel' || d.id === 'svet' || d.id === 'siz' ? '' : undefined}>
      <img src={asset(`/img/${d.img}.webp`)} srcSet={`${asset(`/img/${d.img}-800.webp`)} 800w, ${asset(`/img/${d.img}.webp`)} ${d.w}w`} sizes={sizes}
        width={d.w} height={d.h} loading="lazy" alt={d.alt} data-off={off || undefined} style={{} as CSSProperties} />
      {children}
    </div>
  );
}
