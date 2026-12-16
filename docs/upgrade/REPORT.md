# TinkerBox upgrade

## Commits and scope

- bc21a8f recorded the starting point and three decisions.
- cfedff4 prepared the supplied artwork, video, logos, error page and application icons.
- 676991e connected the typed icon manifest to search, lists, saved items and tool pages.
- 7cb97bc added an inline skippable introduction, responsive category scenes and twelve home sections with six picks each.
- 7d84f6d added 54 local workspaces, the SQL worker, icon sheet corrections, metadata, tool tests and Playwright coverage. The word wrapper has a Latin-1 fast path. Receipt tests now expect the zero-sized canvas produced by cleanup.
- Follow-up changes handle Windows module URLs and browser test paths.

The managed Hostinger build continues to use webpack and .next. Static publishing has a separate export command. No user data service or API account was added.

## Assets

The archive used generated filenames. The preparation scripts use its original order. The GIF supplies WebM and MP4. WebP serves the main artwork. Business board 03 contains all 19 icons including board 04. The first image-05 conversion tile was selected from four alternatives. Review boards are beside this report. The catalog resolves 899 entries through 698 WebP icons, including 201 shared presets. No route requires the fallback today. The category mark remains available for future missing files.

The exact named MP4 and separate flagship atlas were unavailable. The inline player leaves search available and omits playback on slow connections or reduced motion. No AVIF set, separate offline intro cache or full CSS recreation of the video was added. Edge quality on cutouts and motion on physical phones still warrant visual review.

## Verification

See [baseline](baseline.md) for the original run. The managed build generated 935 pages, including 899 registered tools. TypeScript and license checks passed (319 packages). The initial focused run passed 148 checks. A wider run found a missing options module for each new host and a hard-coded transition duration. Both were corrected. The production run preceded final copy, asset mapping and import cleanup. The subsequent static compilation and type check passed. Full results follow below.

## Tool coverage

“Core” means the main workflow is implemented. “Limited” means a narrower workflow or approximate output. Browser execution and export fidelity across all formats remain unverified. See [decisions](needs-decision.md) for the deferred network client, TeX distribution and transcription.

| Workspace                          | Scope   | Behavior and limits                                                                                                               |
| ---------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| pdf/pdf-viewer                     | Limited | Search indexes the selectable text layer. Choose a matching page number or use the zoom slider to inspect small print.            |
| pdf/pdf-to-svg                     | Limited | The SVG wraps a rendered page image at twice the page dimensions. Paths and text are not editable vectors.                        |
| pdf/web-optimize-pdf               | Core    | Linearization puts the first page and its resources near the start of the file. Your server must support byte ranges.             |
| pdf/remove-pdf-watermark           | Limited | Choose Stamp or Watermark to remove only that annotation subtype. Flattened graphics are part of the page and remain unchanged.   |
| pdf/pdf-screenshot                 | Limited | Set the crop box as percentages of the selected page. A width of 50 captures half of the page at twice its normal resolution.     |
| pdf/pdf-presentation-mode          | Core    | Use the arrow keys to move between slides. Enter full screen and move the pointer over the page to highlight a detail.            |
| image/photo-editor                 | Limited | Trim an equal percentage from each edge, adjust brightness and contrast, then add a single caption before downloading a PNG.      |
| image/image-upscaler               | Limited | Doubling both dimensions produces four times as many pixels. Choose 2× first and use light sharpening to avoid edge halos.        |
| image/image-redactor               | Limited | Select a rectangle with four percentages. Pixelation may leave details recognizable, so review the downloaded image closely.      |
| image/remove-watermark-from-image  | Limited | Choose an interior rectangle with clean pixels on all sides. The fill blends opposite edges and works best on simple backgrounds. |
| image/sticker-maker                | Limited | Start with a transparent PNG or remove near-white pixels. Increase the outline for a thicker sticker border.                      |
| image/color-splash-effect          | Core    | Pick a target color and increase the tolerance to preserve more neighboring shades. Other pixels become grayscale.                |
| media/add-audio-to-video           | Limited | Select a video and an audio file together. Recording runs in real time and finishes when the video ends.                          |
| media/video-to-vertical            | Limited | The entire frame fits inside a 720 × 1280 canvas. Choose a solid color or a blurred copy of the video behind it.                  |
| media/audio-reverb-echo            | Core    | Mix an echo with the original signal or choose a simulated room. Delay applies to the echo and the result is stereo WAV.          |
| code/json-to-code-classes          | Limited | Paste a flat JSON object. Check generated identifiers for reserved words and refine nested object types before compiling.         |
| code/dockerfile-linter             | Limited | The rules flag common patterns such as unpinned images and root execution. Multiline instructions may need manual review.         |
| code/htaccess-nginx-generator      | Limited | Enter a source path and an absolute destination. Check the resulting snippet against your server configuration before use.        |
| code/openapi-viewer                | Limited | Paste a JSON or YAML specification. Each operation in paths is shown with its method, path and summary.                           |
| code/html-css-js-playground        | Core    | Each run creates a fresh sandboxed frame. External libraries and remote styles are blocked by the preview policy.                 |
| code/javascript-playground         | Limited | Use console.log to display values. The preview executes in an isolated frame, so avoid long or unbounded loops.                   |
| data/data-chart-maker              | Limited | Use a header row followed by two columns. Scatter plots need numbers on both axes and pie charts need positive totals.            |
| data/json-viewer                   | Core    | Expand a key to inspect its children. A search term opens matching branches and filters the tree by key or value.                 |
| data/json-to-xlsx                  | Core    | Use an array of flat objects with consistent keys. The first sheet contains the combined keys as column headings.                 |
| data/csv-to-html-table             | Core    | The first CSV row becomes the table header. Special characters are escaped so cell text cannot add markup.                        |
| data/data-masker                   | Core    | List exact column names separated by commas. Inspect free-text columns separately for information that still identifies someone.  |
| text/readability-score             | Core    | The syllable count uses English vowel groups. Treat the reading grade as an estimate, especially for names and abbreviations.     |
| text/extractive-summarizer         | Core    | Sentences are ranked by recurring words and returned in their original order. The output quotes your text directly.               |
| text/bionic-reading                | Core    | The first half of each word receives extra emphasis. Copy the Markdown version or print the formatted preview.                    |
| text/handwriting-generator         | Limited | The result uses the cursive font available on your device. Keep text within one page and print the PNG to save a PDF.             |
| design/tailwind-shade-generator    | Core    | The seed sits at 500. Lighter steps mix toward white and darker steps toward black in RGB space.                                  |
| design/css-3d-transform-playground | Core    | Change the angles in degrees and distances in pixels. Apply the values to preview the transform and copy the CSS declaration.     |
| design/logo-maker                  | Limited | Use a short name and a contrasting accent. The SVG retains editable text, while the PNG preserves the rendered appearance.        |
| design/material-theme-generator    | Limited | These approximate role colors are derived by blending the seed. Check contrast before using them in a production interface.       |
| calc/spin-the-wheel                | Core    | Each nonempty line gets one equal segment. Repeating an entry gives that choice more chances to win.                              |
| calc/paint-tile-calculator         | Limited | The estimate covers four rectangular walls and a square floor tile. Subtract openings separately if they are significant.         |
| calc/heart-rate-zones              | Core    | Training bands use resting pulse and an estimated maximum of 220 minus age. Individual heart rates can differ.                    |
| calc/download-time-calculator      | Core    | The estimate assumes a constant connection speed in megabits per second. GiB uses binary units while GB uses decimal units.       |
| security/secret-leak-scanner       | Limited | Only line numbers and possible matches are reported. A clean result cannot rule out every kind of credential.                     |
| security/encrypted-notepad         | Limited | Use at least eight characters. Save the encrypted text yourself and keep the passphrase separate because there is no recovery.    |
| security/cookie-inspector          | Core    | Paste one header per line. Request cookies carry name and value pairs but do not include server protection attributes.            |
| security/security-txt-generator    | Core    | Publish the downloaded file under the well-known directory over HTTPS. Renew the contact details before the expiry date.          |
| business/resume-builder            | Limited | Keep each section concise and check print preview for page breaks. Choose Save as PDF in the print dialog.                        |
| business/cover-letter-generator    | Limited | Use the experience field to describe one measurable result. Review the salutation and sign-off before printing.                   |
| business/certificate-maker         | Limited | Enter a name, accomplishment and date. Choose landscape orientation in print preview for a wider certificate.                     |
| business/okr-planner               | Core    | Enter one result per row with its name, current value and positive target. Overall progress averages the capped percentages.      |
| social/whatsapp-link-generator     | Core    | Use a phone number with country code. Review the link before sharing because it includes the number and message.                  |
| social/content-calendar            | Limited | Each line becomes a post on a consecutive date. Use the CSV to rearrange the schedule in a spreadsheet.                           |
| social/instagram-grid-preview      | Core    | Select several photos together. Each photo is cropped to a centered square in a three-column grid.                                |
| social/youtube-tag-generator       | Limited | The suggestions are phrases from your own title. They do not include external popularity or search volume estimates.              |
| files/font-converter               | Limited | TTF and OTF files are packaged in WOFF without changing outlines. Unpacking recovers the original outline format.                 |
| files/sqlite-viewer                | Core    | Start with the table list and run one SELECT statement at a time. Queries stop after fifteen seconds or one thousand result rows. |
| files/tar-archive-browser          | Limited | Use a partial path to filter regular files. The matching entries are saved together in a ZIP archive.                             |
| files/epub-viewer                  | Limited | Chapters are read as text in filename order. Search filters complete chapters and protected books cannot be opened.               |

## Check results and remaining work

- Static export passed. Site health passed all rules on 924 pages. The offline script reported 180 KB gzip on average per saved tool beyond the page itself. SQLite uses additional local assets that need independent offline verification.
- Both new Playwright scenarios passed in installed Chrome with a temporary runner configuration. They exercise intro skip, reduced motion, light and dark home checks with axe, phone width, a category, an icon and the error page. The default runner lacked its downloaded Chromium executable. Full browser coverage and Lighthouse are outstanding.
- Weight failed. Home was 167.3 KB gzip against 150 KB, shared code 151.4 KB against 148 KB and recent tools 170.9 KB against 160 KB. The client icon lookup was subsequently reduced to aliases. No budgets changed. A new export and measurement are needed.
- Windows path, motion, registry and preset checks passed on rerun (190 tests). A separate 56-test rerun passed after removing the shipped image upscaler from pending search entries and preserving PDF search order. Final TypeScript check passed.
- The full test run encountered further timing and Windows symlink failures. The full lint run reported the copied SQL vendor bundle and a category asset filename. The generated vendor directory now follows the existing vendor exclusion and the asset path uses the category ID. Full gates remain outstanding. This is a partial release, with the scope limits above.
