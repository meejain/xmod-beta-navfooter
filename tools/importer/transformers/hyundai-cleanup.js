/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Hyundai Brazil site-wide cleanup.
 * Removes non-authorable content from the DOM before and after block parsing.
 * All selectors validated against migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove retargeting banners (Creta retargeting overlay banners - lines 2-34 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['#creta-unified-retargeting-wrapper']);

    // Remove first-time visitor / welcome organic banners (lines 35-44 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['#first-time-visitor-target-wrapper']);

    // Remove OneTrust cookie consent SDK (lines 1775-2054 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['#onetrust-consent-sdk']);

    // Remove loading spinner (line 48 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['.hyundai-loading']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove Hyundai header / navigation (line 63 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['[id*="experiencefragment-header"]']);

    // Remove Hyundai footer (line 1409 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['.hyundai-footer']);

    // Remove Hand Talk accessibility widget (line 2056 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['.ht-skip']);

    // Remove Adobe Audience Manager tracking iframe (line 1771 in cleaned.html)
    WebImporter.DOMUtils.remove(element, ['iframe']);

    // Remove source elements (empty source tags in picture elements, e.g. lines 1417-1418)
    WebImporter.DOMUtils.remove(element, ['source']);

    // Remove noscript elements
    WebImporter.DOMUtils.remove(element, ['noscript']);

    // Remove link elements
    WebImporter.DOMUtils.remove(element, ['link']);
  }
}
