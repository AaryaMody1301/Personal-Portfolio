import type from "./brand-type.json" with { type: "json" };

// Original AM geometry. Font outlines come from the bundled OFL fonts.
export const monogram = (color = "currentColor") =>
  `<path fill="${color}" d="M0 36 19 4H27L30 36H22L21.4 28H14L18.2 21H21L20.6 15L8.8 36ZM32 36 37 4H44L49 20 59 4H66L61 36H53L55.3 20 46.3 33 41.6 19 39 36Z"/>`;
export const monogramSVG = (color = "#4169ff") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 40" width="66" height="40">${monogram(color)}</svg>`;
export function outlinedText(key, x, y, width, color = "#f5f7ff") {
  const item = type.outlines[key],
    [left, top, w] = item.viewBox,
    scale = width / w;
  return `<g transform="translate(${x} ${y}) scale(${scale}) translate(${-left} ${-top})" fill="${color}"><path d="${item.path}"/></g>`;
}
export function lockupSVG(color = "#4169ff") {
  const word = type.outlines.wordmark,
    height = (word.viewBox[3] / word.viewBox[2]) * 245;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 64" width="340" height="64"><g transform="translate(0 12)">${monogram(color)}</g>${outlinedText("wordmark", 86, (64 - height) / 2, 245, color)}</svg>`;
}
export const wordmarkSVG = (color = "#4169ff") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${type.outlines.wordmark.viewBox.join(" ")}"><path fill="${color}" d="${type.outlines.wordmark.path}"/></svg>`;
export const faviconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="17" fill="#05070d"/><path d="M10 66H64" stroke="#4169ff" stroke-width="4"/><circle cx="67" cy="66" r="4" fill="#00e5ff"/><g transform="translate(7 20)">${monogram("#ffffff")}</g></svg>`;
