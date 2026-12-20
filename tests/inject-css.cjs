module.exports = function injectCss(css) {
  return `document.head.appendChild(document.createElement('style')).textContent = ${JSON.stringify(css)};`;
};
