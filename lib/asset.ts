// На GitHub Pages сайт живёт в подпапке, поэтому к путям картинок добавляется её имя
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
