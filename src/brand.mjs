import type from "./brand-type.json" with { type: "json" };

// Original AM geometry. Font outlines come from the bundled OFL fonts.
export const monogram = (color = "currentColor") =>
  `<path fill="${color}" d="M0 36 17 4h7l7 32h-8l-1.5-8H12l4-7h4l-1-6-11 21ZM33 36V4h7l9 15 9-15h7v32h-8V18l-8 13-8-13v18Z"/>`;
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
export const faviconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="17" fill="#05070d"/><ellipse cx="40" cy="40" rx="39" ry="23" transform="rotate(-28 40 40)" fill="none" stroke="#4169ff" stroke-width="4"/><circle cx="61" cy="11" r="5" fill="#00e5ff"/><g transform="translate(7 20)">${monogram("#ffffff")}</g></svg>`;
