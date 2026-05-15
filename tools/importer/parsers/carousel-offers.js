/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-offers
 * Base block: carousel
 * Source: https://www.hyundai.com.br/
 * Selector: .offers-slider
 * Generated: 2026-05-14
 *
 * Extracts the offers slider header content (title, subtitle, CTA) from the
 * .offers-slider element. The actual offer cards are dynamically loaded via API
 * and appear as skeleton placeholders in the source HTML, so the parser focuses
 * on capturing the static heading content available in .offer-slider-texts.
 *
 * Target structure:
 *   Row 1: heading (h2), subtitle (h3), CTA link
 */
export default function parse(element, { document }) {
  // Extract heading from .offer-slider-texts area
  // Validated selectors against source.html: h2.os-texts-home-title, h3.os-texts-home-text, a.hyundai-button
  const heading = element.querySelector('h2.os-texts-home-title, h2, [class*="home-title"]');
  const subtitle = element.querySelector('h3.os-texts-home-text, h3, [class*="home-text"]');
  const ctaLink = element.querySelector('.os-texts-home-col-end a.hyundai-button, a.hyundai-button, .offer-slider-texts a');

  // Build content cell with available elements
  const contentCell = [];

  if (heading) {
    contentCell.push(heading);
  }

  if (subtitle) {
    contentCell.push(subtitle);
  }

  if (ctaLink) {
    contentCell.push(ctaLink);
  }

  // Build cells array - single row with heading, subtitle, and CTA
  const cells = [];

  if (contentCell.length > 0) {
    cells.push(contentCell);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-offers', cells });
  element.replaceWith(block);
}
