# Tae Ho Jang · 장태호

[한국어 웹 포트폴리오](https://dooosp.github.io/) · [English site](https://dooosp.github.io/en.html) · [한국어 PDF](TaeHo_Portfolio_KO.pdf) · [English PDF](TaeHo_Portfolio_EN.pdf)

I build tools that let people check the evidence behind technical decisions. The site pairs five short case studies with output files, interactive comparisons and three captioned walkthroughs.

## Project evidence

| Case | Source and scope | Output |
| --- | --- | --- |
| FreeCAD Automation | The [motor mount](https://github.com/dooosp/freecad-automation/tree/4ee57f417a4f9b30af51a3420016bac951b9c447/docs/examples/motor-mount) supplies the STL render and drawing. The [tolerance test](https://github.com/dooosp/freecad-automation/tree/4ee57f417a4f9b30af51a3420016bac951b9c447/tests/fixtures/revision-impact) uses a separate fixture. | [Unchanged](evidence/unchanged.json) · [Changed](evidence/revision_impact_report.json) · [Blank inspection sheet](evidence/inspection_checksheet.csv) |
| Manufacturing Vision Studio | [Synthetic inspection bundle](https://github.com/dooosp/manufacturing-vision-studio/tree/abfdcd7bcf39822c28cde57d6257ad6a93333590/docs/releases/v0.1.0) and [workbench screenshots](https://github.com/dooosp/manufacturing-vision-studio/tree/abfdcd7bcf39822c28cde57d6257ad6a93333590/docs/screenshots). The hash check covers the 15 artifacts listed in the bundle. | [Disposition](evidence/disposition.json) · [Bundle verification](evidence/bundle-verification.json) |
| WONHWA STUDIO · 원화제작실 | Personal Blender scene, 24 fps. The right tile was deliberately delayed in one copy. Restore and decoding figures come from the local archive check on 14 December 2026. | [Selected QA fields](evidence/wonhwa-excerpt.json) · [30-second video](WONHWA_30s.mp4) |
| MALMO | [Live Korean practice app](https://taeho-malmo.netlify.app/). I compared the first Level 1 question in two separate guest sessions. TOPIK practice comprises 12 Level 1 units and six units each at Levels 2–6. | [With help](assets/hint.webp) · [Without help](assets/solo.webp) |
| B2B Lead Agent | [Local demonstration](https://github.com/dooosp/b2b-lead-agent/blob/54e2479b1bc507febaa466bea13f0447da9fe013/docs/portfolio/b2b-portfolio-v1.md) of a single fictional voltage requirement. | [Selected fields from demo.json](evidence/demo-excerpt.json) |

The interface switches between captured outputs. The sample writing exercise runs in the browser and sends no text to a server. The synthetic CAD, vision and sales examples demonstrate software behavior. Physical inspections, factory detection rates and equipment suitability require independent validation.

## Editing and verification

The site uses static HTML, CSS and JavaScript. GitHub Pages serves the repository root on `main`. The existing `?lang=en` URL and project anchors remain supported.

1. Edit `src/content.mjs` for both languages and `src/build.mjs` for the templates.
2. Run `node src/build.mjs` and `node src/check.mjs`. The generator has no third-party dependencies.
3. Run `python3 -m http.server 8080 --bind 127.0.0.1` and preview `index.html` and `en.html`.
4. The print stylesheet defines eight 1920 × 1080 CSS pixel pages per language. Print the default state with background graphics enabled, CSS page size, no margins and no browser headers or footers. Verify each PDF with `pdfinfo` and render at `pdftoppm -scale-to 1920 -png` for review.

The website uses [Manrope](fonts/Manrope-LICENSE.txt), [IBM Plex Mono](fonts/Plex-LICENSE.txt) and [Korean glyph subsets derived from Pretendard](fonts/Pretendard-LICENSE.txt). The subsets are named PortfolioSansKR. Check glyph coverage when adding new Korean text. The source licenses for the [FreeCAD examples](assets/FreeCAD-Automation-LICENSE.txt) and [Vision Studio](assets/Vision-Studio-LICENSE.txt) are bundled with their assets.
