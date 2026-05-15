/* eslint-disable */
/* global WebImporter */

import carouselPromoParser from './parsers/carousel-promo.js';
import heroVehicleParser from './parsers/hero-vehicle.js';
import cardsVehicleParser from './parsers/cards-vehicle.js';
import cardsMosaicParser from './parsers/cards-mosaic.js';
import carouselOffersParser from './parsers/carousel-offers.js';
import columnsCtaParser from './parsers/columns-cta.js';
import columnsHubParser from './parsers/columns-hub.js';
import columnsBannerParser from './parsers/columns-banner.js';

import hyundaiCleanupTransformer from './transformers/hyundai-cleanup.js';
import hyundaiSectionsTransformer from './transformers/hyundai-sections.js';

const parsers = {
  'carousel-promo': carouselPromoParser,
  'hero-vehicle': heroVehicleParser,
  'cards-vehicle': cardsVehicleParser,
  'cards-mosaic': cardsMosaicParser,
  'carousel-offers': carouselOffersParser,
  'columns-cta': columnsCtaParser,
  'columns-hub': columnsHubParser,
  'columns-banner': columnsBannerParser,
};

const transformers = [
  hyundaiCleanupTransformer,
  hyundaiSectionsTransformer,
];

const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Hyundai Brazil homepage with hero carousel, vehicle lineup, promotions, and brand content',
  urls: [
    'https://www.hyundai.com.br/',
  ],
  blocks: [
    {
      name: 'carousel-promo',
      instances: ['.hyundai-carousel-container'],
    },
    {
      name: 'hero-vehicle',
      instances: ['.full-video-page'],
    },
    {
      name: 'cards-vehicle',
      instances: ['.vehicle-showroom'],
    },
    {
      name: 'cards-mosaic',
      instances: ['#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039_mosaic'],
    },
    {
      name: 'carousel-offers',
      instances: ['.offers-slider'],
    },
    {
      name: 'columns-cta',
      instances: ['.call-page'],
    },
    {
      name: 'columns-hub',
      instances: ['.link-hub'],
    },
    {
      name: 'columns-banner',
      instances: ['.mosaic-wrapper.mosaic-dualcolumn'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero Carousel',
      selector: '.hyundai-carousel-container',
      style: null,
      blocks: ['carousel-promo'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Kona Video Feature',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors',
      style: null,
      blocks: ['hero-vehicle'],
      defaultContent: [],
    },
    {
      id: 'section-3',
      name: 'Vehicle Showroom',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1111485370',
      style: null,
      blocks: ['cards-vehicle'],
      defaultContent: ['h1.vs-title'],
    },
    {
      id: 'section-4',
      name: 'Promotional Mosaic Grid Top',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039',
      style: null,
      blocks: ['cards-mosaic'],
      defaultContent: [],
    },
    {
      id: 'section-5',
      name: 'Offers Slider',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_854163895',
      style: null,
      blocks: ['carousel-offers'],
      defaultContent: ['.os-texts-home-title', '.os-texts-home-text', '.os-texts-home-col-end .hyundai-button'],
    },
    {
      id: 'section-6',
      name: 'Offers Call-to-Action',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_904966112',
      style: null,
      blocks: ['columns-cta'],
      defaultContent: [],
    },
    {
      id: 'section-7',
      name: 'Owners Services Hub',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_354976112',
      style: null,
      blocks: ['columns-hub'],
      defaultContent: [],
    },
    {
      id: 'section-8',
      name: 'Promotional Mosaic Grid Bottom',
      selector: '#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1796570009',
      style: null,
      blocks: ['columns-banner'],
      defaultContent: [],
    },
  ],
};

function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    executeTransformers('beforeTransform', main, payload);

    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    executeTransformers('afterTransform', main, payload);

    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index',
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
