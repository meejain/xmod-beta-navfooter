/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Hyundai Brazil section breaks.
 * Inserts <hr> section dividers based on template sections from page-templates.json.
 * All section selectors validated against migration-work/cleaned.html.
 *
 * Sections (8 total, 7 <hr> breaks expected):
 *   1. Hero Carousel:              .hyundai-carousel-container (line 905)
 *   2. Kona Video Feature:         #_content_hmb_br_jcr_content_root_responsivegrid_container_colors (line 1022)
 *   3. Vehicle Showroom:           #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1111485370 (line 1054)
 *   4. Promotional Mosaic Grid Top:#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039 (line 1133)
 *   5. Offers Slider:              #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_854163895 (line 1204)
 *   6. Offers Call-to-Action:      #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_904966112 (line 1253)
 *   7. Owners Services Hub:        #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_354976112 (line 1291)
 *   8. Promotional Mosaic Bottom:  #_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1796570009 (line 1359)
 *
 * All sections have style: null, so no Section Metadata blocks are created.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const document = element.ownerDocument;

    // Process sections in reverse order to preserve DOM positions when inserting <hr>
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;

      // Insert Section Metadata block if section has a style
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.parentNode.insertBefore(metaBlock, sectionEl.nextSibling);
      }

      // Insert <hr> before every section except the first
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.parentNode.insertBefore(hr, sectionEl);
      }
    }
  }
}
