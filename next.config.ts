import type { NextConfig } from 'next';

// Статическая сборка: папка out загружается на любой хостинг.
// NEXT_PUBLIC_BASE_PATH нужен, только если сайт открывается из подпапки (GitHub Pages)
const config: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
};
export default config;
