# Proposal: Enhance Share Card and Update Domain

## Problem & Motivation

The current personality test result share card (generated image) has several issues:
1. **Layout Overlap**: The model name/title and the tagline are rendered at the same Y-coordinate, causing them to overlap and appear bunched up.
2. **Outdated Domain**: The card and `index.html` mention `aiti.pages.dev`, but the project is moving to `https://aiti.quan9biz.dpdns.org/`.
3. **Missing QR Code**: Users cannot easily share the test by showing the card to others for scanning; a QR code pointing to the new domain is needed on the card.

## Proposed Change

A comprehensive update to the image generation logic and project configuration to ensure a premium, shareable result experience.

### Key Features

1. **Layout Correction**: Adjust the vertical spacing in `src/share.js` to prevent text overlap.
2. **Domain Porting**: Update all references to the domain in `index.html` and `src/share.js`.
3. **QR Code Integration**: Add `qrcode` as a dependency and integrate it into the `generateShareCard` function to draw a QR code on the card.

## Impact

- **User Experience**: Improved readability of the share card.
- **Brand Consistency**: Correct domain reflected in all outward-facing metadata and artifacts.
- **Engagement**: Easier sharing via physical scanning of the QR code.
- **Dependencies**: Adds `qrcode` to the project.

## Stakeholders

- Users of the AITI personality test.
- Platform administrators (domain change).
