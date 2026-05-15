/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-vehicle variant.
 * Base block: hero
 * Source: https://www.hyundai.com.br/
 * Selector: .full-video-page
 *
 * Source structure:
 *   .full-video-page
 *     .fvp-thumb > video (background video)
 *     .fvp-vehicle > img (vehicle overlay image)
 *     .fvp-button-content > a.hyundai-button (CTA link)
 *
 * Target block table:
 *   Row 1: Background image (vehicle image from .fvp-vehicle img, or video poster)
 *   Row 2: CTA link (text + URL from a.hyundai-button)
 */
export default function parse(element, { document }) {
  // Extract vehicle overlay image (primary image for hero)
  const vehicleImg = element.querySelector('.fvp-vehicle img, .fvp-vehicle picture img');

  // Fallback: try video poster attribute if vehicle image not found
  const video = element.querySelector('.fvp-thumb video, video');
  let heroImage = vehicleImg;

  if (!heroImage && video && video.getAttribute('poster')) {
    // Create an img element from the video poster frame
    heroImage = document.createElement('img');
    heroImage.src = video.getAttribute('poster');
    heroImage.alt = '';
  }

  // If still no image found, use a placeholder from the video src (as a reference)
  if (!heroImage && video && video.getAttribute('src')) {
    heroImage = document.createElement('img');
    heroImage.src = video.getAttribute('src');
    heroImage.alt = 'Video background';
  }

  // Extract CTA button/link
  const ctaLink = element.querySelector('a.hyundai-button, .fvp-button-content a, a[class*="button"]');

  // Build cells array matching hero block structure
  const cells = [];

  // Row 1: Background/hero image
  if (heroImage) {
    cells.push([heroImage]);
  }

  // Row 2: CTA link
  if (ctaLink) {
    cells.push([ctaLink]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-vehicle', cells });
  element.replaceWith(block);
}
