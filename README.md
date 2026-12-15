# DataViz Studio

CSV and selectable PDF text often contain numbers that are difficult to inspect manually.

## Overview and existing setup

Local-first CSV column analytics and PDF numeric-token analysis with animated CSS 3D artwork and persistent light/dark themes.

## Run

`npm install` then `npm run dev`. Use `npm test` for unit tests and `npm run build` for production. Import into Vercel using the Vite preset. No API key or account required.

## Limitations

PDF numbers are unstructured tokens, including dates and identifiers; they are not inferred financial metrics. Scanned PDFs require OCR, which is not included. CSV accepts plain decimal/scientific numeric cells, not formatted currencies. Review results before use.

## Technology stack

JavaScript, Vite, PapaParse and PDF.js.

## System architecture

```mermaid
flowchart TD
    N0["Select CSV or PDF"] --> N1
    N1["File type dispatch"] --> N2
    N2["CSV parser / PDF text extraction"] --> N3
    N3["Numeric token and column analysis"] --> N4
    N4["Local charts and summary"]
```

## Application workflow

```mermaid
flowchart LR
    N0["Upload sample CSV or selectable-text PDF"] --> N1
    N1["Extract numeric cells or tokens"] --> N2
    N2["Compute summaries"] --> N3
    N3["Inspect charts and validate interpretation"]
```

## How to use

1. Upload sample CSV or selectable-text PDF.
2. Extract numeric cells or tokens.
3. Compute summaries.
4. Inspect charts and validate interpretation.

## Project structure

```text
dataviz-studio/
├── README.md
├── index.html
├── package.json
├── src
├── test
└── vercel.json
```

## Suggested verification checklist

- [ ] Use a CSV with known numeric values and compare results.
- [ ] Try a PDF containing selectable text.
- [ ] Confirm scanned PDFs are not treated as OCR input.
- [ ] Run npm test and npm run build.

This is a reproducible checklist for local verification; the documentation update does not claim that these tests were executed.

## Repository and portfolio

[Source code](https://github.com/Harsh496-rajput/dataviz-studio) · [Harsh Raj portfolio](https://www.harshrajportfolio.in/)
