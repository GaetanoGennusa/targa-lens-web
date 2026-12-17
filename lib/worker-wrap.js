// Il file della lingua è pubblicato in base64 (.txt): lo decodifichiamo qui
// prima di passarlo a Tesseract, che lo chiede come eng.traineddata.gz.
const realFetch = self.fetch.bind(self);
self.fetch = async (url, opts) => {
  const u = String(url);
  if (u.endsWith('.traineddata.gz')) {
    const r = await realFetch(u + '.b64.txt', opts);
    if (!r.ok) return r;
    const bin = atob((await r.text()).trim());
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Response(bytes, { status: 200 });
  }
  return realFetch(url, opts);
};
importScripts('worker.min.js');
