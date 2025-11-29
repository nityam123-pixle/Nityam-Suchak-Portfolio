# Söhne Font Setup Instructions

## Current Status
✅ Font configuration is set up
⏳ **You need to add the Söhne font files**

## Steps to Add Söhne Font

### 1. Get Söhne Font Files
Söhne is a commercial font from Klim Type Foundry. You need to:
- Purchase/download Söhne font files from: https://klim.co.nz/retail-fonts/soehne/
- Or use your existing Söhne font files

### 2. Add Font Files
Place these font files in: `app/fonts/`

Required files:
- `Söhne-Regular.woff2` (or `.woff`, `.ttf`, `.otf`)
- `Söhne-Bold.woff2`
- `Söhne-Breit-Regular.woff2`
- `Söhne-Breit-Bold.woff2`

### 3. Update Font Paths (if needed)
If your font files have different names or formats, edit `lib/fonts.ts` and update the file paths.

### 4. Restart Dev Server
After adding the fonts, restart your development server:
```bash
npm run dev
```

## What's Configured

- ✅ Söhne font is configured to load from `app/fonts/`
- ✅ Font variable `--font-soehne` is available
- ✅ Project pages use `.font-soehne` class for headings
- ✅ Only Söhne and its variants will be used (no Inter fallback for headings)

## Font Usage

The Söhne font is now used for:
- Project page titles (h1) - Bold weight
- Section headings (h2, h3) - Bold weight
- All headings on project pages

Body text still uses Inter font.

## Troubleshooting

If Söhne is not showing:
1. Check that font files are in `app/fonts/` directory
2. Verify file names match exactly (case-sensitive)
3. Check browser console for font loading errors
4. Ensure font files are in `.woff2` format (or update paths in `lib/fonts.ts`)
