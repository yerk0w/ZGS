'use client';
import { createContext, use, useCallback, useMemo, useState } from 'react';

export type Line = { name: string; qty: string; unit: string };
type Ctx = { lines: Line[]; toggle: (name: string, unit?: string) => void; edit: (name: string, patch: Partial<Line>) => void };
const RequestContext = createContext<Ctx>({ lines: [], toggle: () => {}, edit: () => {} });

// Позиции, которые посетитель отметил в каталоге, с количеством
export function RequestProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const toggle = useCallback((name: string, unit = 'шт') => setLines(l => (l.some(x => x.name === name) ? l.filter(x => x.name !== name) : [...l, { name, qty: '', unit }])), []);
  const edit = useCallback((name: string, patch: Partial<Line>) => setLines(l => l.map(x => (x.name === name ? { ...x, ...patch } : x))), []);
  const value = useMemo(() => ({ lines, toggle, edit }), [lines, toggle, edit]);
  return <RequestContext value={value}>{children}</RequestContext>;
}
export const useRequest = () => use(RequestContext);
export function usePicked(name: string, unit?: string) {
  const { lines, toggle } = useRequest();
  return [lines.some(l => l.name === name), () => toggle(name, unit)] as const;
}
