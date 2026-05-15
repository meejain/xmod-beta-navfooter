/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-banner
 * Base block: columns
 * Source: https://www.hyundai.com.br/
 * Selector: .mosaic-wrapper.mosaic-dualcolumn
 * Generated: 2026-05-14
 *
 * Two equal-width promotional image tiles side-by-side.
 * Each column contains a single linked image (anchor wrapping picture/img).
 * Output: 1 row with 2 columns — col1 = linked image 1, col2 = linked image 2.
 */
export default function parse(element, { document }) {
  // Extract the two mosaic items (each contains a linked image)
  const mosaicItems = element.querySelectorAll(':scope > .mosaic-item');

  // Build content for each column from the mosaic items
  const columns = [];
  mosaicItems.forEach((item) => {
    const link = item.querySelector('a');
    const picture = item.querySelector('picture');

    if (link && picture) {
      // Clone the link and place the picture inside it to preserve the linked image
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.appendChild(picture);
      columns.push(anchor);
    } else if (picture) {
      // Fallback: image without a link
      columns.push(picture);
    } else if (link) {
      // Fallback: link without an image
      columns.push(link);
    }
  });

  // Build cells: single row with each column as a separate cell
  const cells = [columns];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-banner', cells });
  element.replaceWith(block);
}
