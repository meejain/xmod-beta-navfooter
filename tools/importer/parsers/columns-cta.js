/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-cta variant.
 * Base block: columns
 * Source: https://www.hyundai.com.br/
 * Selector: .call-page
 * Generated: 2026-05-14
 *
 * Source structure:
 *   .call-page > .hyundai-container > .container > .row
 *     .cp-image > img (circular icon/image)
 *     .cp-content > .cp-texts > h3 (heading), h4 (subtext)
 *     .cp-content > .cp-link > a.hyundai-button (CTA)
 *
 * Target: Columns block with 1 row, 2 columns:
 *   Col 1: image
 *   Col 2: heading + paragraph text + CTA link
 */
export default function parse(element, { document }) {
  // --- Column 1: Image ---
  // Validated selector: .cp-image img exists in source.html
  const image = element.querySelector('.cp-image img, .cp-image picture');

  // --- Column 2: Text content + CTA ---
  // Validated selectors from source.html:
  //   h3.cp-title (heading), h4.cp-text (subtext), a.hyundai-button (CTA)
  const heading = element.querySelector('.cp-texts h3, .cp-content h3, h3[class*="cp-title"]');
  const subtext = element.querySelector('.cp-texts h4, .cp-content h4, h4[class*="cp-text"]');
  const ctaLink = element.querySelector('.cp-link a, .cp-content a.hyundai-button, .cp-content a[class*="button"]');

  // Build column 1 cell
  const col1 = [];
  if (image) {
    col1.push(image);
  }

  // Build column 2 cell: heading + subtext paragraph + CTA link
  const col2 = [];
  if (heading) {
    col2.push(heading);
  }
  if (subtext) {
    // Convert h4 subtext to a paragraph for proper semantics in the block
    const p = document.createElement('p');
    p.textContent = subtext.textContent;
    col2.push(p);
  }
  if (ctaLink) {
    // Wrap CTA in a paragraph to ensure proper block rendering
    const ctaParagraph = document.createElement('p');
    const link = document.createElement('a');
    link.href = ctaLink.href;
    link.textContent = ctaLink.textContent;
    ctaParagraph.appendChild(link);
    col2.push(ctaParagraph);
  }

  // Cells: 1 row with 2 columns [col1, col2]
  const cells = [
    [col1, col2],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-cta', cells });
  element.replaceWith(block);
}
