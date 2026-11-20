// Since 2026-11-20 the PWA icons in public/icons/ (pwa-192, pwa-512, maskable-512,
// apple-touch-icon-180, favicon-32) are the Hygieia head crest cut from the operator's poster
// (same crop as Zeus HQ's crest, zeus-hq scripts/gen-product-logos.mjs) and committed as PNGs.
// They are no longer rasterised from icon.svg, so this script only says so instead of
// overwriting them. favicon.svg and icons/icon.svg stay (the live smoke probes favicon.svg).
console.log('icons: public/icons/*.png are the committed Hygieia crest; nothing to generate.')
