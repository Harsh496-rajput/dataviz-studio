# DataViz Studio

Local-first CSV column analytics and PDF numeric-token analysis with animated CSS 3D artwork and persistent light/dark themes.

## Run

`npm install` then `npm run dev`. Use `npm test` for unit tests and `npm run build` for production. Import into Vercel using the Vite preset. No API key or account required.

## Limitations

PDF numbers are unstructured tokens, including dates and identifiers; they are not inferred financial metrics. Scanned PDFs require OCR, which is not included. CSV accepts plain decimal/scientific numeric cells, not formatted currencies. Review results before use.
