/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-offers.
 * Base: cards. Source: https://all.accor.com/a/en/deals-corner.html
 * Generated: 2026-03-12
 *
 * Cards block library structure (2 columns, multiple rows):
 * Each row = one card: [image] | [title + description + CTA]
 *
 * Source DOM structure (.ace-callout-container):
 * - ul.ace-callout-section > li (each card)
 *   - .cmp-teaser.ace-callout-component (card wrapper)
 *     - .cmp-teaser__image picture > img (card image)
 *     - .cmp-teaser__content
 *       - h3.cmp-teaser__pretitle > a (title with link)
 *       - .cmp-teaser__description > p (description)
 */
export default function parse(element, { document }) {
  // Find all card items (from captured DOM: li inside ul.ace-callout-section)
  const cardItems = element.querySelectorAll('ul.ace-callout-section > li, .ace-callout-section > li');

  const cells = [];

  cardItems.forEach((item) => {
    // Extract image (from captured DOM: .cmp-teaser__image img)
    const img = item.querySelector('.cmp-teaser__image img, .cmp-teaser__imageSet img');

    // Extract title with link (from captured DOM: h3.cmp-teaser__pretitle > a)
    const titleLink = item.querySelector('h3.cmp-teaser__pretitle a, .cmp-teaser__pretitle a');

    // Extract description (from captured DOM: .cmp-teaser__description p)
    const descriptionEl = item.querySelector('.cmp-teaser__description p, .cmp-teaser__description');

    // Build image cell
    const imageCell = [];
    if (img) {
      imageCell.push(img);
    }

    // Build content cell (title + description + optional CTA)
    const contentCell = [];

    if (titleLink) {
      // Create a heading with link for the title
      const h3 = document.createElement('h3');
      const link = document.createElement('a');
      link.href = titleLink.href;
      link.textContent = titleLink.textContent.trim();
      h3.append(link);
      contentCell.push(h3);
    }

    if (descriptionEl) {
      const p = document.createElement('p');
      p.textContent = descriptionEl.textContent.trim();
      contentCell.push(p);
    }

    // Only add row if we have content
    if (imageCell.length > 0 || contentCell.length > 0) {
      cells.push([imageCell.length > 0 ? imageCell : '', contentCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-offers', cells });
  element.replaceWith(block);
}
