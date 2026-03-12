/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-deals.
 * Base: hero. Source: https://all.accor.com/a/en/deals-corner.html
 * Generated: 2026-03-12
 *
 * Hero block library structure (1 column, 2 content rows):
 * Row 1: Background image (optional)
 * Row 2: Title (heading) + Subheading (text) + CTA (optional)
 *
 * Source DOM structure (.ace-headingpagehero):
 * - .cmp-headingpagehero--fullWidth > picture > img (background image)
 * - .cmp-headingpagehero-kicker > span (kicker text)
 * - .cmp-headingpagehero-title > h1 (heading)
 * - .cmp-headingpagehero-decription > span > p (description)
 */
export default function parse(element, { document }) {
  // Extract background image from hero (from captured DOM: picture inside .cmp-headingpagehero--fullWidth)
  const bgImage = element.querySelector('.cmp-headingpagehero--fullWidth picture img, .cmp-headingpagehero--fullWidth img');

  // Extract kicker text (from captured DOM: .cmp-headingpagehero-kicker span)
  const kicker = element.querySelector('.cmp-headingpagehero-kicker span, .cmp-headingpagehero-kicker');

  // Extract heading (from captured DOM: .cmp-headingpagehero-title h1)
  const heading = element.querySelector('.cmp-headingpagehero-title h1, .cmp-headingpagehero-title h2');

  // Extract description (from captured DOM: .cmp-headingpagehero-decription span p, note: typo in source class name)
  const description = element.querySelector('.cmp-headingpagehero-decription p, .cmp-headingpagehero-description p');

  const cells = [];

  // Row 1: Background image (matches hero block library: 2nd row = image)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content cell (matches hero block library: 3rd row = title + subheading + CTA)
  const contentCell = [];

  if (kicker) {
    // Create a paragraph element for the kicker text
    const kickerP = document.createElement('p');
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
    // Wrap in array to create single cell with multiple elements (1-column layout)
    cells.push([contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-deals', cells });
  element.replaceWith(block);
}
