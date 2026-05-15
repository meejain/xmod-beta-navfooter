/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-hub
 * Base block: columns
 * Source: https://www.hyundai.com.br/
 * Selector: .link-hub
 *
 * Owners services hub: two-column layout.
 * Left column (.lh-hub-texts): h2 heading "Proprietarios", icon image + h3 subtitle "Servicos",
 *   and 6 service links (.lb-link: Recall, Revisao programada, Quick Service, Atualizacoes, myHyundaiCare, Bluelink).
 * Right column (.lh-image): large vehicle image (Hyundai CRETA).
 *
 * Output: columns block with 1 row, 2 columns.
 *   Col 1 = heading + icon + subtitle + list of links
 *   Col 2 = image
 */
export default function parse(element, { document }) {
  // --- Column 1: Text content with heading, icon, subtitle, and service links ---
  const col1 = [];

  // Main heading (h2)
  const heading = element.querySelector('.lh-title, h2');
  if (heading) col1.push(heading);

  // Icon image + subtitle grouped together
  const icon = element.querySelector('.lh-icon img, .lh-texts-subtitle img');
  if (icon) col1.push(icon);

  const subtitle = element.querySelector('.lh-subtitle, h3');
  if (subtitle) col1.push(subtitle);

  // Service links - build as a list of anchors
  // Use .lb-link (which are <a> elements) to avoid double-selecting
  const serviceLinks = Array.from(element.querySelectorAll('.lb-links .lb-link'));
  serviceLinks.forEach((link) => {
    // Create a clean anchor with the link text
    const a = document.createElement('a');
    a.setAttribute('href', link.getAttribute('href') || '');
    const linkText = link.querySelector('.lh-link-text, span');
    a.textContent = linkText ? linkText.textContent.trim() : link.textContent.trim();
    const p = document.createElement('p');
    p.appendChild(a);
    col1.push(p);
  });

  // --- Column 2: Vehicle image ---
  const col2 = [];
  const vehicleImage = element.querySelector('.lh-image img');
  if (vehicleImage) col2.push(vehicleImage);

  // Build cells: 1 row with 2 columns
  const cells = [
    [col1, col2],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-hub', cells });
  element.replaceWith(block);
}
