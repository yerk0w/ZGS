import { useId } from 'react';

// Лицевая панель автомата. Рычаг двигает CSS по состоянию кнопки-родителя
export function BreakerFace({ on, poles = 1 }: { on: boolean; poles?: number }) {
  const id = useId(), W = 72 * poles;
  return (
    <svg className="face" viewBox={`0 0 ${W} 168`} aria-hidden="true">
      <defs><linearGradient id={id} x2="1"><stop stopColor="#fff" /><stop offset=".75" stopColor="#eceef1" /><stop offset="1" stopColor="#c3c8d0" /></linearGradient></defs>
      {Array.from({ length: poles }, (_, i) => (
        <g key={i} transform={`translate(${i * 72})`}>
          <rect x="1" y="1" width="70" height="166" rx="3" fill={`url(#${id})`} stroke="#aeb4be" strokeWidth=".8" />
          <circle cx="36" cy="17" r="8.5" fill="#777e8a" /><path d="M31 17h10M36 12v10" stroke="#3c414e" strokeWidth="2.6" />
          <circle cx="36" cy="151" r="8.5" fill="#777e8a" /><path d="M31 151h10M36 146v10" stroke="#3c414e" strokeWidth="2.6" />
          <rect x="1" y="33" width="70" height="4" fill="#c4202b" />
          <rect x="20" y="49" width="32" height="70" rx="3" fill="#a9afb9" /><rect x="23" y="52" width="26" height="64" rx="2" fill="#7d8490" />
          <rect x="26" y="126" width="20" height="8" rx="1" fill={on ? '#c4202b' : '#2c8a3c'} />
        </g>
      ))}
      <g className="lever"><rect x="18" y="52" width={W - 36} height="31" rx="3" fill="#1d1e23" /><rect x="22" y="56" width={W - 44} height="5" rx="2" fill="#6a6f7c" /><rect x="22" y="76" width={W - 44} height="3" rx="1" fill="#000" fillOpacity=".5" /></g>
    </svg>
  );
}
