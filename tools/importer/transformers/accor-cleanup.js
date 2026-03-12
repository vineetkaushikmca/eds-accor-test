/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Accor cleanup.
 * Removes non-authorable content from the page DOM.
 * Selectors from captured DOM of https://all.accor.com/a/en/deals-corner.html
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Cookie/notification banners (from captured DOM: #batchsdk-ui-alert-container)
    WebImporter.DOMUtils.remove(element, [
      '#batchsdk-ui-alert-container',
      '#onetrust-consent-sdk',
    ]);

    // Promo/travel update banner (from captured DOM: .travelUpdateWrapper)
    WebImporter.DOMUtils.remove(element, ['.travelUpdateWrapper']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable: header navigation (from captured DOM: header, .ace-header-navigation)
    WebImporter.DOMUtils.remove(element, [
      'header',
      '.ace-header-navigation',
    ]);

    // Non-authorable: footer (from captured DOM: footer, [role="contentinfo"])
    WebImporter.DOMUtils.remove(element, [
      'footer',
      '[role="contentinfo"]',
    ]);

    // Non-authorable: filter chips in callout section (from captured DOM: .ace-chip)
    WebImporter.DOMUtils.remove(element, ['.ace-chip']);

    // Non-authorable: pagination (from captured DOM: .ace-pagination)
    WebImporter.DOMUtils.remove(element, ['.ace-pagination']);

    // Safe element removal: iframes, link tags, noscript
    WebImporter.DOMUtils.remove(element, ['iframe', 'link', 'noscript']);
  }
}
