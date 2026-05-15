/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-vehicle
 * Base block: cards
 * Source: https://www.hyundai.com.br/
 * Selector: .vehicle-showroom
 * Generated: 2026-05-14
 *
 * The source is a dynamic vehicle showroom/configurator with skeleton loading
 * placeholders. Most vehicle data (names, prices, specs) is loaded via JS at
 * runtime and not present in the static HTML. This parser extracts the
 * statically available content:
 *   - Panel image (img.vs-panel-image)
 *   - Price prefix text ("A partir de")
 *
 * The section heading "Confira os carros da Hyundai" is handled as default
 * content outside this block (per authoring analysis).
 *
 * Cards table structure (per block library):
 *   Row N: [image] | [heading + description + CTA]
 */
export default function parse(element, { document }) {
  const cells = [];

  // Extract the vehicle panel image (statically present in source HTML)
  const panelImage = element.querySelector('img.vs-panel-image');

  // Extract the price prefix text (statically present)
  const pricePrefix = element.querySelector('.vs-price-prefix, .vs-footer-price span:not(.MuiSkeleton-root)');

  // Build a single card row with the available static content
  // Col 1: image, Col 2: text content
  const imageCell = [];
  if (panelImage) {
    imageCell.push(panelImage);
  }

  const textCell = [];

  // Add a placeholder heading for the vehicle card
  // The actual vehicle names are dynamically loaded, so we use what is available
  const vehicleName = element.querySelector('.vs-description > span:not(.MuiSkeleton-root), .vs-vehicle h2, .vs-vehicle h3');
  if (vehicleName) {
    textCell.push(vehicleName);
  }

  // Add price prefix if available
  if (pricePrefix) {
    textCell.push(pricePrefix);
  }

  // Look for any CTA links in the footer area
  const ctaLinks = element.querySelectorAll('.vs-footer a, .vs-footer-content a, .vs-body a');
  if (ctaLinks.length > 0) {
    ctaLinks.forEach((link) => textCell.push(link));
  }

  // Only add a card row if we have at least an image or text content
  if (imageCell.length > 0 || textCell.length > 0) {
    cells.push([
      imageCell.length > 0 ? imageCell : '',
      textCell.length > 0 ? textCell : '',
    ]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-vehicle', cells });
  element.replaceWith(block);
}
