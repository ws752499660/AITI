# Tasks: Enhance Share Card and Update Domain

## 1. Preparation
- [x] 1.1 Add `qrcode` as a dependency to `package.json`
- [x] 1.2 Run `npm install`

## 2. Configuration & Metadata
- [x] 2.1 Update `og:url` in `index.html` to `https://aiti.quan9biz.dpdns.org/`

## 3. Image Generation Logic (src/share.js)
- [x] 3.1 Update the footer domain text
- [x] 3.2 Adjust Y-coordinates for `model.name : model.title` and `model.tagline` to prevent overlap
- [x] 3.3 Import `QRCode` from `qrcode`
- [x] 3.4 Generate QR code for the new domain as a data URL
- [x] 3.5 Draw the QR code image onto the canvas in a suitable location

## 4. Verification
- [x] 4.1 Run local dev server
- [x] 4.2 Generate a share card and verify visuals
- [x] 4.3 Test QR code scan to ensure it points to the correct URL
- [x] 4.4 Ensure build still works
