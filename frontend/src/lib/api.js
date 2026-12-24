/**
 * Public site API client — Tilak Global School
 *
 * URL strategy (no NEXT_PUBLIC_ prefix):
 *   Server-side → process.env.API_URL (private, full Render URL)
 *   Client-side → '/api' (relative, Vercel rewrite → backend)
 *
 * All functions return { data, error } — never throw.
 *
 * Fallback strategy:
 *   - 5-second timeout on public content requests (was 30s)
 *   - No retries on cold-start errors for public pages (too slow)
 *   - 502/503 retried once only for form submissions
 *   - All failures return { data: null, error } so pages use static fallbacks
 */

import { getApiBase } from './apiUrl';

// ── Public page fetch — fast timeout, no retries ──────────────────────────────
async function apiFetch(path, options = {}) {
  const url        = `${getApiBase()}${path}`;
  const isWrite    = options.method && options.method !== 'GET';
  // Public reads: 5s timeout. Writes (form submissions): 15s.
  const timeoutMs  = isWrite ? 15000 : 5000;

  try {
    const controller = new AbortController();
    const timer      = setTimeout(() => controller.abort(), timeoutMs);

    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
      credentials: 'include',
      signal:      controller.signal,
    });

    clearTimeout(timer);

    // For form submissions retry once on cold-start
    if ((res.status === 502 || res.status === 503) && isWrite) {
      await new Promise(r => setTimeout(r, 3000));
      return apiFetch(path, options);
    }

    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        data:  null,
        error: { message: json.message || `Request failed (${res.status})`, status: res.status },
      };
    }

    return { data: json.data ?? json, error: null };

  } catch (err) {
    return {
      data:  null,
      error: {
        message: err.name === 'AbortError'
          ? 'Request timed out'
          : (err.message || 'Network error'),
        status: 0,
      },
    };
  }
}

// ── Public read-only endpoints ────────────────────────────────────────────────

/** Site settings: school name, contact, director message, banner text */
export function getSettings() {
  return apiFetch('/settings');
}

/** CMS content blocks for a given page e.g. 'home', 'about' */
export function getContent(page) {
  return apiFetch(`/content/${page}`);
}

/** Published news/events list. Optional query string e.g. '?category=News' */
export function getNews(query = '') {
  return apiFetch(`/news${query}`);
}

/** Single news/event post by slug */
export function getNewsBySlug(slug) {
  return apiFetch(`/news/${slug}`);
}

/** Published gallery images. Optional query string e.g. '?category=Sports' */
export function getGallery(query = '') {
  return apiFetch(`/gallery${query}`);
}

/** Published documents/downloads */
export function getDocuments(query = '') {
  return apiFetch(`/documents${query}`);
}

/** Fee structure rows */
export function getFees() {
  return apiFetch('/fees');
}

/** Published FAQs */
export function getFaqs() {
  return apiFetch('/faqs');
}

/** Submit admission enquiry / application (rate-limited on backend) */
export function submitApplication(data) {
  return apiFetch('/applications', {
    method: 'POST',
    body:   JSON.stringify(data),
  });
}

/** Submit contact form (rate-limited on backend) */
export function submitContact(data) {
  return apiFetch('/contact', {
    method: 'POST',
    body:   JSON.stringify(data),
  });
}

/**
 * Section images — admin-assigned images grouped by section and slot.
 * Returns { sectionKey: { slotKey: { imageUrl, alt, objectPosition } } }
 * Falls back gracefully to {} on error so static data-file images are used.
 */
export function getSectionImages() {
  return apiFetch('/section-images');
}

export default apiFetch;
