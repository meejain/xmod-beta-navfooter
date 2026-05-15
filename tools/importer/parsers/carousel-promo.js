/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-promo
 * Base block: carousel
 * Source: https://www.hyundai.com.br/
 * Selector: .hyundai-carousel-container
 * Generated: 2026-05-14
 *
 * Extracts a full-width promotional hero carousel with multiple slides.
 * Each slide contains a linked image or video. Slides with videos are
 * converted to image references where possible; otherwise the video
 * source URL is preserved as a link.
 *
 * Target table structure (one row per slide):
 *   Row N: [ image (or video link) , slide link ]
 */
export default function parse(element, { document }) {
  // Select all carousel slide items
  const slides = element.querySelectorAll('.swiper-slide.hc-item');
  const cells = [];

  slides.forEach((slide) => {
    const link = slide.querySelector(':scope > a');
    if (!link) return;

    const href = link.getAttribute('href') || '';

    // Try to find an image in the slide (picture > img or direct img)
    const img = slide.querySelector('picture img, img:not(.swiper-lazy)');

    // Try to find a video in the slide
    const video = slide.querySelector('.hc-video video.hc-video-desktop, .hc-video video');

    // Build column 1: the visual media
    const col1 = [];
    if (img) {
      // Image slide: use the image element directly
      const picture = img.closest('picture') || img;
      col1.push(picture);
    } else if (video) {
      // Video slide: create a link to the desktop video source
      const videoSrc = video.getAttribute('src') || '';
      if (videoSrc) {
        const videoLink = document.createElement('a');
        videoLink.href = videoSrc;
        videoLink.textContent = videoSrc;
        col1.push(videoLink);
      }
    }

    // Build column 2: the slide destination link
    const col2 = [];
    if (href) {
      const slideLink = document.createElement('a');
      slideLink.href = href;
      // Use image alt text as link text if available, otherwise use the href
      const altText = img ? (img.getAttribute('alt') || '') : '';
      slideLink.textContent = altText || href;
      col2.push(slideLink);
    }

    // Only add row if we have at least media content
    if (col1.length > 0 || col2.length > 0) {
      cells.push([col1.length === 1 ? col1[0] : col1, col2.length === 1 ? col2[0] : col2]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-promo', cells });
  element.replaceWith(block);
}
