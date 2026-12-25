# Kunarimew

Kişisel hizmet sitesi (TR / EN). Yayın: https://kunarimew.github.io/kunarimew_site/

Kütüphanesiz HTML, CSS ve JavaScript. Blok sahneleri `assets/js/blocks.js` içindeki küçük WebGL2 motoruyla çizilir.

| Ne | Nerede |
|---|---|
| Bütün metinler, iki dil | `tools/content.mjs` |
| Sayfa şablonu, SEO, sitemap, llms.txt | `tools/build.mjs` |
| Blok çizimleri | `assets/js/shapes.js` |
| Portre verisi | `tools/portrait.py` |
| Favicon ve ikonlar | `tools/images.py` |
| Paylaşım görselleri | `tools/og.mjs` |

Yayın: `git push origin main main:gh-pages` (Pages `gh-pages` dalını sunar).

Metin değişince `node tools/build.mjs` çalıştır; `index.html` ve `en/index.html` elle düzenlenmez.
Hizmet başlığı değişirse önce `tools/fit.mjs`. Alan adı alınırsa `tools/content.mjs` içindeki `SITE` ve `build.mjs` içindeki 404 kök yolu değişir.

Fontlar: Anybody ve Schibsted Grotesk (SIL OFL, `assets/fonts`).
