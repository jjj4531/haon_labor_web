export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string): string => `${base}${path}`;

/** '/a.html', '/a/', '/a/index.html' → '/a' (루트는 '/'). 빌드 형식(file)과 무관하게 경로를 비교할 때 사용합니다. */
export const normalizePath = (pathname: string): string => {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return p === '' ? '/' : p;
};
