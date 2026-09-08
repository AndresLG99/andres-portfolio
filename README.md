# Andres Lopez — iOS-style bilingual portfolio

Files:
- index.html
- styles.css
- app.js
- data.json
- profile.jpeg

## Run locally

From CMD inside this folder:

    py -m http.server 8000

or:

    python -m http.server 8000

Then open:

    http://localhost:8000

## Language toggle

The EN / ES switch is in the top navigation bar.
The selected language is saved in localStorage, so the site remembers the visitor's choice.

## Content

All English and Spanish profile content is stored in data.json.

Current section order:
1. Overview
2. Core Skills
3. Career / Experience
4. Education

## Resume / CV download

The download button changes automatically with the language toggle:
- EN -> Andres_Lopez_Resume.pdf
- ES -> Andres_Lopez_CV.pdf

Both PDF files must remain in the same folder as index.html.

## v5 changes

- Replaced Walmart-specific business-impact metrics with a general Professional Focus section.
- Added four professional pillars: Financial Analysis, Data Analytics, Business Intelligence, and Process Optimization.
- Moved Walmart scale metrics into the Walmart experience card as achievement badges.
- Changes are fully bilingual (EN / ES).
