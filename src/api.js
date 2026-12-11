// Base URL API Express. Default "/express" sama dengan path di production
// (nginx: /express/ -> Express). Saat development, Vite mem-proxy path ini
// ke http://localhost:3000 (lihat vite.config.js).
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/express').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`Request ${path} gagal: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export const getPosts = () => request('/posts')
export const getPostById = (id) => request(`/posts/${id}`)
