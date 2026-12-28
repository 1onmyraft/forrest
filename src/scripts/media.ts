// Shopify themes can't be relied on to hold video or audio files, so the theme ships each clip as base64 inside a small
// JSON file ({"type": "video/mp4", "data": "..."}). Everywhere else a clip is an ordinary file and is used as it is.
const cache = new Map<string, Promise<string>>();

export function playable(src: string): Promise<string> {
  if (!/\.json(\?|$)/.test(src)) return Promise.resolve(src);
  let url = cache.get(src);
  if (!url) {
    url = fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`clip ${r.status}`))))
      .then(({ type, data }: { type: string; data: string }) => URL.createObjectURL(new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], { type })));
    url.catch(() => cache.delete(src));
    cache.set(src, url);
  }
  return url;
}
