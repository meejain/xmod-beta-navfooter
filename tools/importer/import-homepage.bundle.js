/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/carousel-promo.js
  function parse(element, { document }) {
    const slides = element.querySelectorAll(".swiper-slide.hc-item");
    const cells = [];
    slides.forEach((slide) => {
      const link = slide.querySelector(":scope > a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const img = slide.querySelector("picture img, img:not(.swiper-lazy)");
      const video = slide.querySelector(".hc-video video.hc-video-desktop, .hc-video video");
      const col1 = [];
      if (img) {
        const picture = img.closest("picture") || img;
        col1.push(picture);
      } else if (video) {
        const videoSrc = video.getAttribute("src") || "";
        if (videoSrc) {
          const videoLink = document.createElement("a");
          videoLink.href = videoSrc;
          videoLink.textContent = videoSrc;
          col1.push(videoLink);
        }
      }
      const col2 = [];
      if (href) {
        const slideLink = document.createElement("a");
        slideLink.href = href;
        const altText = img ? img.getAttribute("alt") || "" : "";
        slideLink.textContent = altText || href;
        col2.push(slideLink);
      }
      if (col1.length > 0 || col2.length > 0) {
        cells.push([col1.length === 1 ? col1[0] : col1, col2.length === 1 ? col2[0] : col2]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-vehicle.js
  function parse2(element, { document }) {
    const vehicleImg = element.querySelector(".fvp-vehicle img, .fvp-vehicle picture img");
    const video = element.querySelector(".fvp-thumb video, video");
    let heroImage = vehicleImg;
    if (!heroImage && video && video.getAttribute("poster")) {
      heroImage = document.createElement("img");
      heroImage.src = video.getAttribute("poster");
      heroImage.alt = "";
    }
    if (!heroImage && video && video.getAttribute("src")) {
      heroImage = document.createElement("img");
      heroImage.src = video.getAttribute("src");
      heroImage.alt = "Video background";
    }
    const ctaLink = element.querySelector('a.hyundai-button, .fvp-button-content a, a[class*="button"]');
    const cells = [];
    if (heroImage) {
      cells.push([heroImage]);
    }
    if (ctaLink) {
      cells.push([ctaLink]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-vehicle", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-vehicle.js
  function parse3(element, { document }) {
    const cells = [];
    const panelImage = element.querySelector("img.vs-panel-image");
    const pricePrefix = element.querySelector(".vs-price-prefix, .vs-footer-price span:not(.MuiSkeleton-root)");
    const imageCell = [];
    if (panelImage) {
      imageCell.push(panelImage);
    }
    const textCell = [];
    const vehicleName = element.querySelector(".vs-description > span:not(.MuiSkeleton-root), .vs-vehicle h2, .vs-vehicle h3");
    if (vehicleName) {
      textCell.push(vehicleName);
    }
    if (pricePrefix) {
      textCell.push(pricePrefix);
    }
    const ctaLinks = element.querySelectorAll(".vs-footer a, .vs-footer-content a, .vs-body a");
    if (ctaLinks.length > 0) {
      ctaLinks.forEach((link) => textCell.push(link));
    }
    if (imageCell.length > 0 || textCell.length > 0) {
      cells.push([
        imageCell.length > 0 ? imageCell : "",
        textCell.length > 0 ? textCell : ""
      ]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-vehicle", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-mosaic.js
  function parse4(element, { document }) {
    const tileAnchors = Array.from(element.querySelectorAll(".mosaic-dual-item > a, .mosaic-item > a"));
    const cells = [];
    tileAnchors.forEach((anchor) => {
      const img = anchor.querySelector("img");
      if (!img) return;
      const href = anchor.getAttribute("href") || "";
      const altText = img.getAttribute("alt") || "";
      const imageCell = img;
      const link = document.createElement("a");
      link.setAttribute("href", href);
      link.textContent = altText || href;
      cells.push([imageCell, link]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-mosaic", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-offers.js
  function parse5(element, { document }) {
    const heading = element.querySelector('h2.os-texts-home-title, h2, [class*="home-title"]');
    const subtitle = element.querySelector('h3.os-texts-home-text, h3, [class*="home-text"]');
    const ctaLink = element.querySelector(".os-texts-home-col-end a.hyundai-button, a.hyundai-button, .offer-slider-texts a");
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
    const cells = [];
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-offers", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-cta.js
  function parse6(element, { document }) {
    const image = element.querySelector(".cp-image img, .cp-image picture");
    const heading = element.querySelector('.cp-texts h3, .cp-content h3, h3[class*="cp-title"]');
    const subtext = element.querySelector('.cp-texts h4, .cp-content h4, h4[class*="cp-text"]');
    const ctaLink = element.querySelector('.cp-link a, .cp-content a.hyundai-button, .cp-content a[class*="button"]');
    const col1 = [];
    if (image) {
      col1.push(image);
    }
    const col2 = [];
    if (heading) {
      col2.push(heading);
    }
    if (subtext) {
      const p = document.createElement("p");
      p.textContent = subtext.textContent;
      col2.push(p);
    }
    if (ctaLink) {
      const ctaParagraph = document.createElement("p");
      const link = document.createElement("a");
      link.href = ctaLink.href;
      link.textContent = ctaLink.textContent;
      ctaParagraph.appendChild(link);
      col2.push(ctaParagraph);
    }
    const cells = [
      [col1, col2]
    ];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-hub.js
  function parse7(element, { document }) {
    const col1 = [];
    const heading = element.querySelector(".lh-title, h2");
    if (heading) col1.push(heading);
    const icon = element.querySelector(".lh-icon img, .lh-texts-subtitle img");
    if (icon) col1.push(icon);
    const subtitle = element.querySelector(".lh-subtitle, h3");
    if (subtitle) col1.push(subtitle);
    const serviceLinks = Array.from(element.querySelectorAll(".lb-links .lb-link"));
    serviceLinks.forEach((link) => {
      const a = document.createElement("a");
      a.setAttribute("href", link.getAttribute("href") || "");
      const linkText = link.querySelector(".lh-link-text, span");
      a.textContent = linkText ? linkText.textContent.trim() : link.textContent.trim();
      const p = document.createElement("p");
      p.appendChild(a);
      col1.push(p);
    });
    const col2 = [];
    const vehicleImage = element.querySelector(".lh-image img");
    if (vehicleImage) col2.push(vehicleImage);
    const cells = [
      [col1, col2]
    ];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-hub", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-banner.js
  function parse8(element, { document }) {
    const mosaicItems = element.querySelectorAll(":scope > .mosaic-item");
    const columns = [];
    mosaicItems.forEach((item) => {
      const link = item.querySelector("a");
      const picture = item.querySelector("picture");
      if (link && picture) {
        const anchor = document.createElement("a");
        anchor.href = link.href;
        anchor.appendChild(picture);
        columns.push(anchor);
      } else if (picture) {
        columns.push(picture);
      } else if (link) {
        columns.push(link);
      }
    });
    const cells = [columns];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/hyundai-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, ["#creta-unified-retargeting-wrapper"]);
      WebImporter.DOMUtils.remove(element, ["#first-time-visitor-target-wrapper"]);
      WebImporter.DOMUtils.remove(element, ["#onetrust-consent-sdk"]);
      WebImporter.DOMUtils.remove(element, [".hyundai-loading"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, ['[id*="experiencefragment-header"]']);
      WebImporter.DOMUtils.remove(element, [".hyundai-footer"]);
      WebImporter.DOMUtils.remove(element, [".ht-skip"]);
      WebImporter.DOMUtils.remove(element, ["iframe"]);
      WebImporter.DOMUtils.remove(element, ["source"]);
      WebImporter.DOMUtils.remove(element, ["noscript"]);
      WebImporter.DOMUtils.remove(element, ["link"]);
    }
  }

  // tools/importer/transformers/hyundai-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const document = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.parentNode.insertBefore(metaBlock, sectionEl.nextSibling);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.parentNode.insertBefore(hr, sectionEl);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "carousel-promo": parse,
    "hero-vehicle": parse2,
    "cards-vehicle": parse3,
    "cards-mosaic": parse4,
    "carousel-offers": parse5,
    "columns-cta": parse6,
    "columns-hub": parse7,
    "columns-banner": parse8
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Hyundai Brazil homepage with hero carousel, vehicle lineup, promotions, and brand content",
    urls: [
      "https://www.hyundai.com.br/"
    ],
    blocks: [
      {
        name: "carousel-promo",
        instances: [".hyundai-carousel-container"]
      },
      {
        name: "hero-vehicle",
        instances: [".full-video-page"]
      },
      {
        name: "cards-vehicle",
        instances: [".vehicle-showroom"]
      },
      {
        name: "cards-mosaic",
        instances: ["#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039_mosaic"]
      },
      {
        name: "carousel-offers",
        instances: [".offers-slider"]
      },
      {
        name: "columns-cta",
        instances: [".call-page"]
      },
      {
        name: "columns-hub",
        instances: [".link-hub"]
      },
      {
        name: "columns-banner",
        instances: [".mosaic-wrapper.mosaic-dualcolumn"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Carousel",
        selector: ".hyundai-carousel-container",
        style: null,
        blocks: ["carousel-promo"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Kona Video Feature",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors",
        style: null,
        blocks: ["hero-vehicle"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Vehicle Showroom",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1111485370",
        style: null,
        blocks: ["cards-vehicle"],
        defaultContent: ["h1.vs-title"]
      },
      {
        id: "section-4",
        name: "Promotional Mosaic Grid Top",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1161884039",
        style: null,
        blocks: ["cards-mosaic"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Offers Slider",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_854163895",
        style: null,
        blocks: ["carousel-offers"],
        defaultContent: [".os-texts-home-title", ".os-texts-home-text", ".os-texts-home-col-end .hyundai-button"]
      },
      {
        id: "section-6",
        name: "Offers Call-to-Action",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_904966112",
        style: null,
        blocks: ["columns-cta"],
        defaultContent: []
      },
      {
        id: "section-7",
        name: "Owners Services Hub",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_354976112",
        style: null,
        blocks: ["columns-hub"],
        defaultContent: []
      },
      {
        id: "section-8",
        name: "Promotional Mosaic Grid Bottom",
        selector: "#_content_hmb_br_jcr_content_root_responsivegrid_container_colors_1796570009",
        style: null,
        blocks: ["columns-banner"],
        defaultContent: []
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
