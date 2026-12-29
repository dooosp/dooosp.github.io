# Tae Ho Jang · 장태호 | AI Product Builder

[한국어 웹 포트폴리오](https://dooosp.github.io/) · [English site](https://dooosp.github.io/en.html) · [한국어 PDF](TaeHo_Portfolio_KO.pdf) · [English PDF](TaeHo_Portfolio_EN.pdf)

I use generative AI to build tools for video review, language learning, document review and engineering. I define what to measure, then test the output against known examples.

## Interactive examples

[말모 30초 체험](labs/malmo.html) · [B2B 문서 30건](labs/voltage.html) · [상담 5분 실습](labs/workshop.html) · [재검토량](labs/vision.html) · [기와 동작 비교](labs/wonhwa.html)

English versions use the same names ending in `-en.html`. No sign-in or answer storage. The classroom example is a prototype. The workshop uses fictional data. The B2B page replays authored examples from [the Node.js test](https://github.com/dooosp/b2b-lead-agent/tree/0944079ab19a4652b2d14201edddbe61fcda1a52/eval/fixtures/voltage-review) and makes no AI calls. The review calculator uses [paired M2 counts](evidence/vision-m2.json). Run `node evidence/review-risk.mjs` to reproduce the workload. The Blender animation recreates recorded timings for demonstration. The original 30-second slide presentation is retained for older links.

## [Decision log](https://dooosp.github.io/en.html#decisions)

Each project separates the problem, my decision, AI assistance, evidence and limits. The first two links below describe a controlled comparison and a software test. Archived versions are not attributed to a model unless authorship is documented.

- [WONHWA](https://dooosp.github.io/en.html#trace-wonhwa) compares the original and delayed clips with the left tile as a control.
- [MALMO](https://dooosp.github.io/en.html#trace-malmo) documents two local readiness checks under deliberately delayed responses. The example compares two retry designs and shows how help affects scoring. The tests measure neither learning outcomes nor production latency.
- [FreeCAD](https://github.com/dooosp/freecad-automation/pull/222) separates cutter length from effective bore depth.
- [Vision](https://github.com/dooosp/manufacturing-vision-studio/pull/18) distinguishes detections from correctly located markers on the same 46 examples.
- [B2B Lead Agent](https://dooosp.github.io/en.html#b2b) uses the synthetic [decision excerpt](evidence/demo-excerpt.json). The [original agent record](https://github.com/dooosp/b2b-lead-agent/blob/master/docs/portfolio/b2b-portfolio-v1-agent-simulation.json) is excluded from human participation counts.

## Project evidence

| Project | Experiment | Files |
| --- | --- | --- |
| WONHWA STUDIO | At 24 fps the right tile first landed on frame 73 in the original and 79 in a delayed copy. This is a controlled test. | [Selected QA fields](evidence/wonhwa-excerpt.json) · [15-second reconstruction](WONHWA_15s.mp4) |
| [MALMO](https://taeho-malmo.netlify.app/) | The retry prototype hides a translation while retaining the help history. The live app keeps the translation visible in this exercise. The example runs locally and does not save answers. | [Try the example](https://dooosp.github.io/en.html#malmo) |
| [B2B Lead Agent](https://dooosp.github.io/en.html#audit) | On seven synthetic cases, a value-only rule matched two documented decisions. Adding the evidence and timing checks matched all seven. | [Results](evidence/b2b-checks.json) · [Replay script](evidence/compare.mjs) |
| [FreeCAD Automation](https://github.com/dooosp/freecad-automation) | 14 of 17 external STEP models met all scored criteria. The remaining three matched partly. In KS-GH-001, one axis moved 2 mm. | [External results](evidence/external-step.json) · [STEP A→A](evidence/direct-aa.json) · [STEP A→B](evidence/direct-ab.json) · [STEP impact](evidence/direct-ab-impact.json) · [DFM log](evidence/dfm.log) |
| [Manufacturing Vision Studio](https://github.com/dooosp/manufacturing-vision-studio) | v2.5 and v2.6 both decided 334 of 353 images automatically. Thread detections rose from 38 to 43 of 46. Correct locations rose from 29 to 38. The separate synthetic housing example maps a scratch to the revised seat. | [v2.6 camera study](evidence/vision-relief.json) · [v2.5 thread study](evidence/vision-thread.json) · [v2.4 lighting study](evidence/vision-lighting.json) · [v2.3 scratch study](evidence/vision-scratches.json) · [v2.1 and v2.2 results](evidence/vision-comparison.json) · [v1 and v2 baseline](evidence/vision-benchmark.json) · [Synthetic result](evidence/gear/result.json) · [Review ZIP](evidence/gear/vision-review.zip) · [Checksums](evidence/gear/verification.json) |

### Reproduce the seven B2B cases

Check out [the tested revision](https://github.com/dooosp/b2b-lead-agent/tree/54e2479b1bc507febaa466bea13f0447da9fe013) of B2B Lead Agent. Copy [compare.mjs](evidence/compare.mjs) to its root and run `node compare.mjs` with Node 24. Compare the rows and counts in `B2B_Result.json` with the published results. Timing varies by machine. The reference decisions come from that revision’s pilot documentation. This replay measures agreement on existing examples. It provides no estimate of customer impact or human review time.

### Reproduce the housing review

The [reproduction ZIP](evidence/gear/ks-gh-001.zip) contains the inputs, two replay scripts and SHA-256 checksums. [Commands and exit codes](evidence/commands.log) identify each run. Direct geometry used FreeCAD Automation revision `553e73d`. The historical review-pack replay used `4ee57f4` and only the archived revision-impact rules. The historical adapter reads the package slug and treats a datum-only setup change as a human review. [Reimport summary](evidence/step-review.json) · [Package impact](evidence/revision-impact-ks-gh-001.json) · [Blocked revision](evidence/untracked.json) · [Checksheet](evidence/inspection_checksheet.csv) · [Rev A](evidence/gear/KS-GH-001-A.pdf) · [Rev B](evidence/gear/KS-GH-001-B.pdf)

### Reading the engineering evidence

The reinspection summary counts only the four named characteristics, not every package-level action. The CSV contains two CMM requirements and a setup review. Actual measurements are blank. The tooling records an unresolved [drain clearance failure](evidence/dfm.log). The housing is a FreeCAD self-export and is excluded from the external benchmark. The direct STEP run leaves approval blocked. Only the drawing and review package supply tolerance and setup intent. The attached A3 presentation sheets pair TechDraw projections with a shaded isometric and review annotations. The original [Rev A SVG](evidence/gear/TechDraw-A.svg) and [Rev B SVG](evidence/gear/TechDraw-B.svg) are also available.

The input seat uses the specified bilateral tolerance. The [H7 reference limits](https://sfp.tw/en/tol/hole/h7.html) differ. KS D 4301 is a [historical reference](https://www.standard.go.kr/KSCI/standardIntro/getStandardSearchView.do?ksNo=KSD4301&reformNo=13&tmprKsNo=KSD4301). GD&T symbols are topics for review. No automatic geometric tolerance assignment is claimed.

The Vision panel renders the model results and file integrity checks directly. Its ZIP is a portfolio archive containing seven files plus a checksum list. Its needs-review status is a workflow flag. This result does not establish the measured diameter or a defect rate.

The separate [MVTec AD](https://www.mvtec.com/research-teaching/datasets/mvtec-ad) study used the complete metal nut, screw and grid test splits. © 2019 MVTec Software GmbH. [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). See Bergmann, Fauser, Sattlegger and Steger, CVPR 2019. The baseline used Manufacturing Vision Studio revision `e4810fc`. The regional experiment used `1e71600`. Only aggregates are included. The JSON identifies the source report by SHA-256.

In the original v2 baseline, each category used one normal reference and up to 20 separate normal calibration samples. The image AUROC describes scored images only. Of 33 scored images in v2, one grid image had no calibrated threshold. Pixel F1 uses the model masks on valid overlap. A missed defect costs 10 or 100 times a false alarm. Cost per request excludes manual review. These results do not establish factory performance.

The later experiment used the same 353 test images. The two newer versions both deferred 19 images for review. At q95, regional inspection detected 19 tip defects and 25 thread defects. It missed all 49 head and neck scratches and lost all three previous hits. The q90 setting found 86 defects but flagged 3 good screws, exceeding the limit of two. Neither qualified for adoption. The site compares both thresholds at a fixed 10 to 1 miss penalty on 160 screws. The archived q90 experiment also reports the 100 to 1 scenario. AUROC uses scored images only. An independent test set is still needed.

The v2.3 comparison uses revision `d6a6402` on the same test set. The scratch check combines brightness and directional texture. It recovered 17 head scratches and 15 neck scratches while keeping all 44 earlier hits. The main operating point keeps the v2.2 cutoff and adds an alert above the highest scratch score on normal calibration and development controls. Dimming the same images by 10% raised false alarms from 1 to 19 of 41 in both versions. These repeated views provide a sensitivity check only.

The [v2.4 study](evidence/vision-lighting.json) uses the same inputs as v2.3. It checks illumination, alignment and regional surface patterns. At 90% brightness, detections rose from 68 to 94 and false alarms fell from 19 to zero. The first candidate at `bbdc58b` flagged six good screws under horizontal glare. After seeing this, I added a band correction at `582a06f`. The repeat produced one false alarm. A shifted band raised false alarms from zero in v2.3 to one in v2.4. The 12 conditions reuse the same 160 screw images. All three new thread alerts peaked outside the annotated damage. These are offline image decisions only.

The [v2.5 study](evidence/vision-thread.json) aligns normal thread patterns and compares neighboring turns. It uses a single proposed point in the original image to check localization. The 46 thread defects include 23 side and 23 top cases. Ten earlier misses became alerts, eight with a correct point. I revised location selection after inspecting earlier mistakes. Nine of 38 alerts still pointed outside the annotation. All 12 lighting and rotation conditions reuse the same 160 screws.

The [v2.6 study](evidence/vision-relief.json) compares crests and dark grooves. I adjusted location selection after inspecting errors on the same MVTec images. The original and 17 earlier transformations retained the previous detections and correct locations. Under Gaussian blur of 0.8 px both versions deferred all 160 images. On 1,000 upright M2 body photographs, both versions deferred every image at the input geometry check. A separate classifier trained on M2 detected 295 of 500 defects with 24 false alarms among 500 normal screws. One defect required review. There are no M2 location labels.

M2 source and modifications. Prastio and Indrawan, [M2 screw defect detection dataset V2](https://doi.org/10.17632/2y6mcsyrpy.2), 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Local feature extraction, simulated lighting and blur, separate model fitting and aggregate reporting only.

The [v2.7 M2 comparison](evidence/vision-m2.json) adds shoulder and groove measurements and compensates for camera roll. On the same 1,000 photos, hits rose from 295 to 357 of 500 defects and false alerts fell from 24 to eight of 500 good screws. One defective image still went to review. Test failures informed design. Both metrics improved in 16 of 18 simulations. Bright motion raised false alarms from two to three. With −4° roll and blur, hits fell from 423 to 358 and false alarms from 212 to seven. These are repeated tests on known photos. The MVTec AD pipeline remained unchanged.

## Editing and verification

The site uses static HTML, CSS and JavaScript. GitHub Pages serves the repository root on `main`. The existing `?lang=en` URL and project anchors remain supported. The MALMO anchor opens the learning example. The B2B anchor opens an offline example based on the synthetic evidence excerpt.

1. Edit `src/content.mjs` for both languages, `src/decisions.mjs` for the decision log and B2B example, and `src/build.mjs` for the templates.
2. Run `node src/build.mjs` and `node src/check.mjs`. The generator has no third-party dependencies.
3. Run `python3 -m http.server 8080 --bind 127.0.0.1` and preview `index.html` and `en.html`.
4. The print stylesheet defines eleven 1920 × 1080 CSS pixel pages per language. Print the default state with background graphics enabled, CSS page size, no margins and no browser headers or footers. Verify each PDF with `pdfinfo` and render at `pdftoppm -scale-to 1920 -png` for review.

The website uses [Manrope](fonts/Manrope-LICENSE.txt), [IBM Plex Mono](fonts/Plex-LICENSE.txt) and [Korean glyph subsets derived from Pretendard](fonts/Pretendard-LICENSE.txt). The subsets are named PortfolioSansKR and include the new Korean glyphs from Pretendard 1.3.9. A small [Noto Sans CJK KR subset](fonts/Supplement-LICENSE.txt) covers additional Hangul syllables. Check glyph coverage when adding new Korean text. The source licenses for the [FreeCAD examples](assets/FreeCAD-Automation-LICENSE.txt) and [Vision Studio](assets/Vision-Studio-LICENSE.txt) are bundled with their assets.
