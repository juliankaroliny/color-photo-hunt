export const $ = (selector) => document.querySelector(selector);

// Clones the first element of a <template> from index.html.
export function fromTemplate(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}
