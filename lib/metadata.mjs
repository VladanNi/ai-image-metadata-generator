export const MAX_BYTES = 4 * 1024 * 1024;
const formats = ['image/jpeg','image/png','image/webp'];

export function validateImage(type, bytes) {
  if (!formats.includes(type)) throw new Error('Choose JPEG, PNG or WebP.');
  if (!Number.isInteger(bytes) || bytes < 1 || bytes > MAX_BYTES) throw new Error('Image must be between 1 byte and 4 MB.');
}

export function normalizeMetadata(data) {
  if (!data || typeof data.title !== 'string' || typeof data.description !== 'string' ||
      !Array.isArray(data.keywords) || !data.keywords.every(k => typeof k === 'string')) {
    throw new Error('Invalid metadata response.');
  }
  return {
    title: data.title.trim().slice(0,150),
    description: data.description.trim().slice(0,500),
    keywords: [...new Set(data.keywords.map(k=>k.trim().toLowerCase().slice(0,80)).filter(Boolean))].slice(0,30)
  };
}
