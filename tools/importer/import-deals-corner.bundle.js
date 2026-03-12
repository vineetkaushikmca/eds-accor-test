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

  // tools/importer/import-deals-corner.js
  var import_deals_corner_exports = {};
  __export(import_deals_corner_exports, {
    default: () => import_deals_corner_default
  });

  // tools/importer/parsers/hero-deals.js
  function parse(element, { document }) {
    const bgImage = element.querySelector(".cmp-headingpagehero--fullWidth picture img, .cmp-headingpagehero--fullWidth img");
    const kicker = element.querySelector(".cmp-headingpagehero-kicker span, .cmp-headingpagehero-kicker");
    const heading = element.querySelector(".cmp-headingpagehero-title h1, .cmp-headingpagehero-title h2");
    const description = element.querySelector(".cmp-headingpagehero-decription p, .cmp-headingpagehero-description p");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (kicker) {
      const kickerP = document.createElement("p");
      kickerP.textContent = kicker.textContent.trim();
      contentCell.push(kickerP);
    }
    if (heading) {
      contentCell.push(heading);
    }
    if (description) {
      contentCell.push(description);
    }
    if (contentCell.length > 0) {
      cells.push([contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-deals", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-offers.js
  function parse2(element, { document }) {
    const cardItems = element.querySelectorAll("ul.ace-callout-section > li, .ace-callout-section > li");
    const cells = [];
    cardItems.forEach((item) => {
      const img = item.querySelector(".cmp-teaser__image img, .cmp-teaser__imageSet img");
      const titleLink = item.querySelector("h3.cmp-teaser__pretitle a, .cmp-teaser__pretitle a");
      const descriptionEl = item.querySelector(".cmp-teaser__description p, .cmp-teaser__description");
      const imageCell = [];
      if (img) {
        imageCell.push(img);
      }
      const contentCell = [];
      if (titleLink) {
        const h3 = document.createElement("h3");
        const link = document.createElement("a");
        link.href = titleLink.href;
        link.textContent = titleLink.textContent.trim();
        h3.append(link);
        contentCell.push(h3);
      }
      if (descriptionEl) {
        const p = document.createElement("p");
        p.textContent = descriptionEl.textContent.trim();
        contentCell.push(p);
      }
      if (imageCell.length > 0 || contentCell.length > 0) {
        cells.push([imageCell.length > 0 ? imageCell : "", contentCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-offers", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/accor-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#batchsdk-ui-alert-container",
        "#onetrust-consent-sdk"
      ]);
      WebImporter.DOMUtils.remove(element, [".travelUpdateWrapper"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        ".ace-header-navigation"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "footer",
        '[role="contentinfo"]'
      ]);
      WebImporter.DOMUtils.remove(element, [".ace-chip"]);
      WebImporter.DOMUtils.remove(element, [".ace-pagination"]);
      WebImporter.DOMUtils.remove(element, ["iframe", "link", "noscript"]);
    }
  }

  // tools/importer/transformers/accor-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const { document } = payload;
      const template = payload.template;
      if (!template || !template.sections || template.sections.length < 2) return;
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selector = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selector) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetadata);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-deals-corner.js
  var PAGE_TEMPLATE = {
    name: "deals-corner",
    description: "Deals and promotions landing page showcasing current offers and special rates",
    urls: [
      "https://all.accor.com/a/en/deals-corner.html"
    ],
    blocks: [
      {
        name: "hero-deals",
        instances: [".ace-headingpagehero"]
      },
      {
        name: "cards-offers",
        instances: [".ace-callout-container"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: ".ace-headingpagehero",
        style: null,
        blocks: ["hero-deals"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Offers Listing",
        selector: ".ace-callout-container",
        style: null,
        blocks: ["cards-offers"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-deals": parse,
    "cards-offers": parse2
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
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
  var import_deals_corner_default = {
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
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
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
  return __toCommonJS(import_deals_corner_exports);
})();
