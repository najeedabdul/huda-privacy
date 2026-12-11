/* No analytics, cookies, remote scripts or network requests. */
(function (root) {
  'use strict';
  const SELECTORS = new Set(['id', 'surah', 'verse', 'ayah', 'chapter', 'hadith', 'focus', 'section', 'period', 'item', 'part', 'collection', 'topic', 'tab', 'mode', 'page', 'view', 'info', 'category', 'entry', 'kind', 'tool', 'filter', 'salah']);

  function sharedRoute(search) {
    const input = new URLSearchParams(search).get('route');
    if (!input || input.length > 2048) return null;
    const [path, query = ''] = input.split('?');
    if (!/^\/(?:[a-zA-Z0-9_-]+(?:\.[0-9]+)?\/?)*$/.test(path)) return null;
    const params = new URLSearchParams(query);
    for (const key of [...params.keys()]) if (!SELECTORS.has(key)) params.delete(key);
    const suffix = params.toString();
    return `${path}${suffix ? `?${suffix}` : ''}`;
  }

  function mount(win, doc) {
    // The install QR also uses this page and has no content route.
    if (!new URLSearchParams(win.location.search).has('route')) return;
    const route = sharedRoute(win.location.search);
    const open = doc.getElementById('open');
    const status = doc.getElementById('status');

    status.hidden = false;
    if (route) {
      doc.title = 'Shared from Huda';
      doc.getElementById('heading').textContent = 'Shared from Huda';
      open.href = `huda://${route}`;
      open.hidden = false;
      status.textContent = 'New to Huda? Install it below, then return to this link.';
      open.addEventListener('click', () => {
        status.textContent = 'If Huda stays closed, open this page in Safari or Chrome and tap “Open in Huda” again. If you need Huda, install it below.';
      });
    } else {
      status.textContent = 'This shared link is incomplete or invalid. You can still get Huda below.';
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { sharedRoute, mount };
  else mount(root, root.document);
})(typeof window !== 'undefined' ? window : globalThis);
