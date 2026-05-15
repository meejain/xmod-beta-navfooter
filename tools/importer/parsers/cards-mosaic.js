/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-mosaic
 * Base block: cards
 * Source: https://www.hyundai.com.br/
 * Selector: #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039_mosaic
 *
 * Mosaic grid of 5 promotional image tiles in varied sizes.
 * Structure: div.mosaic > div.mosaic-wrapper containing:
 *   - div.mosaic-item > div.mosaic-dual-column > div.mosaic-dual-item (x2, each with a > picture > img)
 *   - div.mosaic-item > a > picture > img (x3 standalone tiles)
 *
 * Each tile becomes one card row: col1 = image, col2 = link with alt text as label.
 */
export default function parse(element, { document }) {
  // Collect all tile anchors - both standalone (.mosaic-item > a) and dual-column (.mosaic-dual-item > a)
  const tileAnchors = Array.from(element.querySelectorAll('.mosaic-dual-item > a, .mosaic-item > a'));

  const cells = [];

  tileAnchors.forEach((anchor) => {
    const img = anchor.querySelector('img');
    if (!img) return;

    const href = anchor.getAttribute('href') || '';
    const altText = img.getAttribute('alt') || '';

    // Col 1: the image element
    const imageCell = img;

    // Col 2: a link using the alt text as the link label
    const link = document.createElement('a');
    link.setAttribute('href', href);
    link.textContent = altText || href;

    cells.push([imageCell, link]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-mosaic', cells });
  element.replaceWith(block);
}
