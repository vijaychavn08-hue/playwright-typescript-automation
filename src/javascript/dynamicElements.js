/**
 * Dynamic Element Utility for In-Browser DOM Evaluation
 */
function getElementMetrics(selector) {
  const element = document.querySelector(selector);
  if (!element) {
    return null;
  }
  const rect = element.getBoundingClientRect();
  const computedStyle = window.getComputedStyle(element);
  return {
    tagName: element.tagName.toLowerCase(),
    visible: rect.width > 0 && rect.height > 0 && computedStyle.display !== 'none' && computedStyle.visibility !== 'hidden',
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    top: Math.round(rect.top),
    left: Math.round(rect.left),
    classes: Array.from(element.classList),
    id: element.id || null,
  };
}

module.exports = {
  getElementMetrics,
};
