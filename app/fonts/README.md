# Söhne Font Setup

To use the Söhne font, you need to add the font files to this directory.

## Required Font Files

Place the following font files in this directory (`app/fonts/`):

1. `Söhne-Regular.woff2` - Regular weight (400)
2. `Söhne-Bold.woff2` - Bold weight (700)
3. `Söhne-Breit-Regular.woff2` - Breit variant regular (400)
4. `Söhne-Breit-Bold.woff2` - Breit variant bold (700)

## Where to Get Söhne

Söhne is a commercial font from Klim Type Foundry. You can purchase it from:
- https://klim.co.nz/retail-fonts/soehne/

## Alternative Formats

If you have the fonts in different formats (`.woff`, `.ttf`, `.otf`), you can:
1. Convert them to `.woff2` using online tools
2. Or update `lib/fonts.ts` to use your font file extensions

## After Adding Fonts

Once you've added the font files, restart your development server:
```bash
npm run dev
# or
pnpm dev
```

The Söhne font will automatically load and be used for project page headings.
