# Design: Enhance Share Card and Update Domain

## Context

The `src/share.js` file handles the generation of a PNG share card using a hidden canvas. Currently, it has layout issues where text elements bunch up, and it uses an outdated domain. The user also wants to add a QR code for easier physical sharing.

## Goals

1. **Fix Text Overlap**: Ensure model identification and tagline are clearly separated vertically.
2. **Update Domain**: Synchronize all URLs to `https://aiti.quan9biz.dpdns.org/`.
3. **QR Code Integration**: Add a QR code to the bottom of the card.

## Implementation Details

### 1. Domain Update
- **File**: `index.html`
  - Update `og:url` meta tag to `https://aiti.quan9biz.dpdns.org/`.
- **File**: `src/share.js`
  - Update the footer text at line 185 to use the new domain.

### 2. Layout Correction
- **File**: `src/share.js`
  - Current overlap at `cardY + 390`:
    - `model.name : model.title` renders at `cardY + 390`.
    - `model.tagline` renders at `cardY + 390`.
  - **Proposed Change**:
    - Keep `model.name : model.title` at `cardY + 390`.
    - Move `model.tagline` to `cardY + 440`.
    - Adjust the `cardHeight` if necessary (currently 440, might need to be 500 to accommodate the shift).

### 3. QR Code Integration
- **Dependency**: Add `qrcode` package.
- **File**: `src/share.js`
  - Import `QRCode` from `qrcode`.
  - Generate a data URL for `https://aiti.quan9biz.dpdns.org/` using `QRCode.toDataURL`.
  - Load the generated QR code as an image and draw it onto the canvas at a suitable footer location (e.g., near the bottom right or center).

## Rationale
Using the `qrcode` library is the most reliable way to generate QR codes on the fly in a pure frontend environment. Canvas-based adjustments are necessary because the layout is manually positioned.

## Risks / Trade-offs
- **Bundler Size**: Adding `qrcode` adds a dependency, but it's relatively small and only used for share card generation.
- **Canvas Complexity**: Manual positioning in Canvas requires careful testing across different text lengths.
