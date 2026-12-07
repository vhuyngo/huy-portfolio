const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** Prefix public asset paths for GitHub Pages basePath (/huy-portfolio). */
export function assetUrl(path) {
  if (!path || /^https?:\/\//i.test(path)) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${BASE_PATH}${normalized}`
}