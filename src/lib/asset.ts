// Resolves files in /public (works with any Vite `base`). External URLs pass through.
export const asset = (path: string) =>
  /^https?:\/\//.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, '');
