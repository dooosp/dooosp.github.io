# Tae Ho Jang · 장태호

[한국어 웹 포트폴리오](https://dooosp.github.io/) · [English site](https://dooosp.github.io/en.html) · [한국어 PDF](TaeHo_Portfolio_KO.pdf) · [English PDF](TaeHo_Portfolio_EN.pdf)

I build tools that let people check the evidence behind technical decisions. The site pairs five short case studies with output files, interactive comparisons and three captioned walkthroughs.

## Project evidence

| Case | Source and scope | Output |
| --- | --- | --- |
| FreeCAD Automation | [KS-GH-001 reproduction package](evidence/gear/ks-gh-001.zip) includes the patch against [FreeCAD Automation](https://github.com/dooosp/freecad-automation/tree/4ee57f417a4f9b30af51a3420016bac951b9c447), the three configurations and both STEP revisions. | [Rev A](evidence/gear/KS-GH-001-A.pdf) · [Rev B](evidence/gear/KS-GH-001-B.pdf) · [Impact](evidence/revision-impact-ks-gh-001.json) · [Blocked edit](evidence/untracked.json) · [Checklist](evidence/inspection_checksheet.csv) · [CLI log](evidence/commands.log) |
| Manufacturing Vision Studio | [Image difference model](https://github.com/dooosp/freecad-automation/blob/4ee57f417a4f9b30af51a3420016bac951b9c447/packages/vision-inspection/src/manufacturing_vision_studio/model.py) with an explicit top-view region on the same Rev B housing. One synthetic image pair and a zero-change control. | [Model output](evidence/gear/result.json) · [Review package](evidence/gear/vision-review.zip) · [File hashes](evidence/gear/verification.json) |
| WONHWA STUDIO · 원화제작실 | Personal Blender scene, 24 fps. The right tile was deliberately delayed in one copy. Restore and decoding figures come from the local archive check on 14 December 2026. | [Selected QA fields](evidence/wonhwa-excerpt.json) · [30-second video](WONHWA_30s.mp4) |
| MALMO | [Live Korean practice app](https://taeho-malmo.netlify.app/). I compared the first Level 1 question in two separate guest sessions. TOPIK practice comprises 12 Level 1 units and six units each at Levels 2–6. | [With help](assets/hint.webp) · [Without help](assets/solo.webp) |
| B2B Lead Agent | [Original voltage demo](https://github.com/dooosp/b2b-lead-agent/blob/54e2479b1bc507febaa466bea13f0447da9fe013/docs/portfolio/b2b-portfolio-v1.md) and a [portfolio extension](src/rfq.mjs) to check capacity and test report currency in [one fictional RFQ](evidence/rfq.txt). | [Three outcomes and a missing-report control](evidence/rfq-results.json) · [Voltage-only video](B2B_30s.mp4) |

### Reading the engineering evidence

The reinspection summary counts only the four named characteristics, not every package-level action. The CSV contains two CMM requirements and a setup review. Actual measurements are blank. The tooling records an unresolved [drain clearance failure](evidence/dfm.log). The STEP test covers a FreeCAD self-export only. The attached A3 presentation sheets pair TechDraw projections with a shaded isometric and review annotations. The original [Rev A SVG](evidence/gear/TechDraw-A.svg) and [Rev B SVG](evidence/gear/TechDraw-B.svg) are also available.

The input seat uses the specified bilateral tolerance. The [H7 reference limits](https://sfp.tw/en/tol/hole/h7.html) differ. KS D 4301 is a [historical reference](https://www.standard.go.kr/KSCI/standardIntro/getStandardSearchView.do?ksNo=KSD4301&reformNo=13&tmprKsNo=KSD4301). GD&T symbols are topics for review. No automatic geometric tolerance assignment is claimed.

The Vision panel renders the model results and file integrity checks directly. Its ZIP is a portfolio archive containing seven files plus a checksum list. Its needs-review status is a workflow flag. This result does not establish the measured diameter or a defect rate.

The interface switches between captured outputs. The sample writing exercise runs in the browser and sends no text to a server. The synthetic CAD, vision and sales examples demonstrate software behavior. Physical inspections, factory detection rates and equipment suitability require independent validation.

## Editing and verification

The site uses static HTML, CSS and JavaScript. GitHub Pages serves the repository root on `main`. The existing `?lang=en` URL and project anchors remain supported.

1. Edit `src/content.mjs` for both languages and `src/build.mjs` for the templates.
2. Run `node src/build.mjs` and `node src/check.mjs`. The generator has no third-party dependencies.
3. Run `python3 -m http.server 8080 --bind 127.0.0.1` and preview `index.html` and `en.html`.
4. The print stylesheet defines eight 1920 × 1080 CSS pixel pages per language. Print the default state with background graphics enabled, CSS page size, no margins and no browser headers or footers. Verify each PDF with `pdfinfo` and render at `pdftoppm -scale-to 1920 -png` for review.

The website uses [Manrope](fonts/Manrope-LICENSE.txt), [IBM Plex Mono](fonts/Plex-LICENSE.txt) and [Korean glyph subsets derived from Pretendard](fonts/Pretendard-LICENSE.txt). The subsets are named PortfolioSansKR. Check glyph coverage when adding new Korean text. The source licenses for the [FreeCAD examples](assets/FreeCAD-Automation-LICENSE.txt) and [Vision Studio](assets/Vision-Studio-LICENSE.txt) are bundled with their assets.
