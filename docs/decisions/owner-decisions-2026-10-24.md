# Owner decisions — 2026-10-24 (after testing 1.0.203 on their phone)

The owner's requests and their answers to the questions asked, in order. The spec built from them:
`docs/superpowers/specs/2026-10-24-place-anywhere-scanner-crop-design.md` (Parts 1–7).

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 1 | Add photos | "Add more images option needed." | Add photos / Add files: Gallery or File manager; the files join the job (spec Part 3) |
| 2 | Moving a photo | "Press and hold the image to make it movable anywhere … place the image in his desired place in the page." Question: what happens to the others? Answer: **free, others stay** (Word's "In front of text") | Press and hold, then drag; snapping guides; overlap allowed, the moved one on top; Move ↑ ↓ ← → and To previous / next page; Automatic re-tidies (Part 5) |
| 3 | Crop | "For all crops give this kind of cropping frame UI … doc scanner app … the same cropping UI." Question: corners free or a rectangle? Answer: **free corners that straighten** | Scanner-style frame for photos, photo pages and ID cards: corner and side handles, magnifier, Cancel · Whole photo · Turn left · Turn right · Done (Part 4) |
| 4 | Passport "Fit the face" | Question: the scanner frame too? Answer: **keep it as it is** | Unchanged |
| 5 | Splash | "App logo isn't proper on splash screen, please correct it." | The whole v3 logo from the first frame, on Android's splash and the app's (Part 1) |
| 6 | Same-frame crop | "Allow to crop: use same frame to allow cropping of images." Question: side handles or a crop mode? Answer: **side handles crop** (Word style) | A pill on each side of the chosen photo on Adjust (Part 5) |
| 7 | Margins | "Default margin layout must be narrow, same as Word." Questions: size, start, scope. Answers: **Word's names, Narrow default**; **top-left like Word**; **photo pages on A4 only** | Settings → Margins (Narrow 1.27 cm / Normal 2.54 cm / Small 0.6 cm); photos fill pages from the top-left (Part 2) |
| 8 | Card edges | "Also fix invisible border for the cards. Also check other places." | A 2 px edge on every card, tile, row, choice, thumbnail and preview area; a test over every screen (Part 6) |
| 9 | Printer set-up | "Remove the set up the printer button and its section. It's not needed." | Home's set-up panel removed; the test page stays in Settings (Part 7) |
| 10 | Fixed header | "Do we need to make the logo and the header static on scroll? Please suggest." After the suggestion: **"keep it static on home page only"** | Home's logo bar stays at the top while it is small; other screens unchanged (Part 7) |
| 11 | Zoom buttons | "Interchange … zoom in keep right, zoom out keep left." | Fit the face: Zoom out left, Zoom in right (Part 7) |
| 12 | ID card back side | "Where is the option to print the back side? … optional … front only or both sides on one page vertically." | Add the back side (one side found); Print front only with Undo (two sides) (Part 7) |
| 13 | Building | "Approve, build it all." | Spec and plan in the repository, built to closure without further check-ins |
| 14 | Publishing | Push the result to the public repository? **Yes, as a new commit** | After the security scan, one new commit on the public repository |
| 15 | Resize everywhere | During the closure, with a screenshot of Adjust on an ID card: "Allow to resize. Told u resizes must be allowed for all sections that have photos in the preview." | The round corner resizes ID cards, document pages and passport photos too, as Smaller / Bigger do (Phase 24 report) |

## Round 3 (after testing 1.0.224, same day)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 16 | Crop frame | "Remove those corner circles. Don't allow stretch from corners. Must be draggable from the horizontal and vertical lines only from middle bar." Question: where? Answer: **everywhere** | Photos, document pages and ID cards: the four middle bars only; automatic straightening kept (spec 2026-10-24 round 3, 25c) |
| 17 | ID card back side | "Add back side functionality not working after we select photo from the gallery." | Bug fixed (25b) |
| 18 | Passport count | "Add custom number for passport size photos, auto adjust on next page if space isn't enough." | Type any number 1–100; extra sheets as needed (25d) |
| 19 | Card edges | "Left right borders inside the container … being hidden … check all areas … I have told so many times." | Root cause fixed for every screen, with a test of the painted pixels (25a) |
| 20 | Colour | "All print output must be colour; a Colour / B&W toggle on Ready to print, extremely user friendly." Question: remember a B&W choice? Answer: **always colour** for new jobs | Colour by default for every kind; Colour \| Black & white switch on Ready (26) |
| 21 | Bigger preview | "Increase the size of preview … for all categories, just like this app" (Doc Scanner). Question: where do the tools go? Answer: **one row at the bottom** | The page across the screen on every Adjust screen; one sliding row of tools (27) |
| 22 | Rotate handle | "Allow to rotate images from the image itself, like this" (WPS). Question: how? Answer: **any angle, snaps straight** | A handle above the chosen photo; any angle, snapping within 3°; Tilt buttons (28) |
| 23 | Building | "Approve, build it all." | Spec and plan in the repository, built to closure; APK, report and a public-repo commit |

## Round 4 (after testing 1.0.239, same day)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 24 | Colour toggle | "Put this Colour and Black & white at the top, and it should be a toggle, next to Ready to print." Question: which control? Answer: **two-part toggle** | Colour \| B&W in Ready's title line (spec 2026-10-24 round 4, 32a) |
| 25 | ID card crop | "Let the user see the crop screen for front and back … crop frame default to card size." | The crop screen for every photo side in turn; card-shaped frame when nothing is found (29a) |
| 26 | Change photo | "If the wrong photo is selected for front or back, we must be able to replace it." | Change photo per side (29b) |
| 27 | Card turns | "Allow rotating images in all directions in the ID card front and back sections." | Turn left / Turn right; a quarter-turned card prints standing (29c) |
| 28 | Adjust tools and zoom | "Make the bottom buttons smaller … allow zooming the page in and out." | Compact 56 px tools; Zoom out / Zoom in and pinch, 100–400 % (30a, 30b) |
| 29 | Leaving a job | "Ask whether they really want to leave the job and discard, or continue working." Question: which choices? Answer: **Keep working / Leave / Delete** | "Leave this job?" (31a) |
| 30 | Exit from Home | "When going back from the home page, ask: stay in the app or exit." | "Close PrintSaathi?" Stay / Close the app (31b) |
| 31 | Home | "Remove 'Customer sent files on WhatsApp?' from Home." | Removed (Help keeps the steps) (31c) |
| 32 | Paper type | "Where is the paper type selection? Normal, glossy …" Question: Android cannot set it — what should it do? Answer: **reminder only** | Paper type Plain / Glossy on Change; glossy reminder on Ready (32b) |
| 33 | Pages | "Allow scrolling through all the pages in the edit preview." Answer: Ready already does; on Adjust **show next and previous page sideways**, without disturbing the page | Pages side by side on Adjust, ‹ › beside the page number (30c) |
| 34 | Building | "Approve, build it all." | Spec and plan in the repository, built to closure; APK, report and a public-repo commit |

## Round 5 (after testing 1.0.252, 2026-10-25)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 35 | Copy and paste | "Copy paste, cut paste, options needed." Question: how? Answer: **Word-like Copy / Cut / Paste**, within one job | Copy, Cut, Paste on Adjust (spec 2026-10-25 round 5, 33a) |
| 36 | Where Paste goes | "Check if a cursor is needed on pages, just like Word." Answer (design): a **"+" mark** where an empty spot is tapped | The "+" mark (33b) |
| 37 | Hint line | "Remove the highlighted section under Photo 4 of 5." | Removed on every Adjust screen (33c) |
| 38 | Pages | "Disable finger swipe between pages; keep only previous and next, as fast as possible." | ‹ › only, instant (34a) |
| 39 | Zoom | "Zoom must be allowed only in Adjust, just to zoom the printable page." | The phone's screen zoom off in the app; Adjust's page zoom kept (34b) |
| 40 | ID card drag | "Allow drag so that we can place the image anywhere." Question: how? Answer: **hold and drag each card** | Cards placed by hand (35a) |
| 41 | Side by side | "What if the user wants front and back horizontal? Default must be vertical." Question: where? Answer: **a toggle on Adjust** | One under another (default) \| Side by side (35b) |
| 42 | Back from the print screen | "The button must show PRINT as soon as we press Back on the print screen." Question: what then? Answer: **back on Ready, PRINT ready** | Known at once that nothing was sent (36a) |
| 43 | Deleting jobs | "Clear or delete all recent jobs … the app must always be lightweight." Question: which? Answer: **Delete all + delete one**; keep the 1-day auto delete | Delete on each row and Delete all jobs on Recent jobs (36b) |
| 44 | Building | "Go ahead." | Spec and plan in the repository, built to closure; APK, report and a public-repo commit |
| 45 | A document library for Adjust? | "Do we require any lightweight doc library for the Adjust view, so we are flexible like Word? What do you recommend?" | No library: Adjust edits the job's own plan, so the preview and the print stay one; a canvas editor would add a second copy of the page, hide the photos from TalkBack and weigh on 2 GB phones. The Word-like gaps are added on the existing model instead |
| 46 | Round 6 scope | "Do whatever is best and recommended." | Round 6 (after round 5 is closed): **Undo / Redo for every change on Adjust**, and **Bring to front / Send to back**. Later options, not built: Align and Distribute, select several photos, a text box (needs the print engine to draw text) |
| 47 | Adjust tool row (photos) | "Replace undo with crop, zoom out with cut, zoom in with copy, smaller with turn." Question: Undo would be far from Redo. Answer: **keep Undo by Redo** | Photos: Cut, Copy, Crop, Turn, Undo, Redo, Paste, Zoom out, Zoom in, Smaller, Bigger, then the rest |
| 48 | The cursor | "Cursor must be pipe and blinking right?" Question: where does Paste put the photo? Answer: **starts at the line** | A blinking vertical line (Word's), steady when the phone asks for less motion; the pasted photo's top-left corner is at the line |
| 49 | Side bars | "Why like this? Must be on edges right?" (the top and left bars were drawn inside the photo near the page's edge) | Every side bar is drawn on the photo's edge; only its touch area stays inside |
| 50 | ID card gap | "For ID card keep the distance this much by default for front and back." Question: about 6 cm as in the screenshot? Answer: **about 6 cm** | Top and bottom: 60 mm between front and back by default (was 10 mm); side by side and many copies unchanged |
| 51 | Viewing printed pages | "How to view printed file/pages?" Question: what should happen? Answer: **open on its pages** | Tapping a printed job in Recent jobs opens Ready with its pages as printed; jobs not printed open as before |
| 52 | Space between photos | "Keep at least this much space between images … when we import images" (a page spaced by hand: ~9 mm between rows, ~21 mm side by side). Question asked; answer: **about 1 cm all round** | Photo layouts place photos 10 mm apart (was 3 mm); passport and ID cards unchanged |
| 53 | Printing a text message | "Some people come like this [a long WhatsApp text] … rare case. But option should be there." Question: how does the text get in? Answer: **share it, or paste it** | Share target accepts text; Home tile Text message (paste box); prints as an A4 document (WhatsApp *bold* etc. kept), Text size in Change, Edit text on Ready |
| 54 | Scanning documents | "What if someone wants to scan documents? They got hardcopies" (DocScanner screenshots). Question: which camera? Answer: **the phone's own camera** | Home tile Scan pages and Scan with camera on a document's add screen: the phone's camera app (no permission), page edges found, straightened, multi-page |
| 55 | Corners for scanned pages | Question: corner circles were removed everywhere in round 3; for scanned pages only, may they come back? Answer: **corners for scanned pages only** | Page n screen: corner circles and side bars, each with buttons; everything else keeps side bars only |
| 56 | Round 8 build | Design approved in chat; "approved go ahead in autonomous loop mode, im going to sleep" + Requirement → plan → implement → real test → evidence → adversarial challenge → fix → re-test → regression check → self-audit → explicit closure | Spec docs/superpowers/specs/2026-10-26-round-8-photo-gap-text-scan-design.md; built to closure; APK, report, public commit |

## Round 9 (after testing 1.0.286, 2026-10-27)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 57 | Office files | "When doc file is shared through WhatsApp … we get this error, also what about .pptx … priority must be pdf, word, pptx, and low priority: excel." Question: how? Answer: **both, in stages** (open in an office app, and PrintSaathi making the pages) | Spec 2026-10-27 round 9, Phases 44–47 |
| 58 | Office app on the shop phone | Answer: **WPS Office** | Print with WPS Office (44) |
| 59 | How close the pages must be | Answer: **close is fine, the preview must be honest** (accepting the file goes to WPS through the button) | Ready's note; WPS as the fallback (45–47) |
| 60 | Examples | "What will be the output? Please give a real example." | Worked examples in chat (the owner's own .docx, a 12-slide .pptx, a price-list .xlsx) |
| 61 | Round 9 design | "approved" | Spec written; plan and stages follow |

## Round 10 (after testing 1.0.305, 2026-10-29)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 62 | Some pages in colour, some in black & white | "What if some pages need to be printed in color and some pages need to be printed in black and white." Question: what matters most? Answer: **pages in order, one print** (not two prints to save colour ink) | Spec 2026-10-29 round 10, Phase 48 |
| 63 | How pages are marked | Answer: **tap pages, with the app's first guess** (pages with colour start as Colour) | Choose pages in colour; the first guess from the page pictures |
| 64 | Per page, while paging | "Also hope we will be able to change per pages as well, navigating through the pages." | "Colour of page N" under each page's picture |
| 65 | Approval | "Go ahead, do what's best, recommended, extremely user friendly. Also fix this issue" (a screenshot: a page picture showing through the status-bar strip above the pinned Previous / Next bar) | Phase 48 and the status-bar cover |

## Round 11 (after testing 1.0.310, 2026-11-08)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 66 | Move photos across pages | "What if we want to manually move photos across pages? Eg: Move to page 2, move to page 1, etc. Think of every scenario." | Move to page: a list of pages, or a new page at the end; the photo keeps its size and, where free, its place (spec 2026-11-08 round 11, Phase 49) |
| 67 | Home order | "Swap position of photos card with passport photos card." | Passport photos first, Photos second |
| 68 | The resize handle | "Remove the round circle from the resize image blue circle on bottom right corner … replace with the stretching crop corner. Behaviour will remain the same … extremely user friendly." (a screenshot of another app's crop corners) | An L-shaped corner on the photo's corner, in the side handles' look; the touch area stays 56 px |
| 69 | The turn handle | "This blue button doesn't look good, make it a rotate symbol for better UI/UX, make it look like the image can be rotated with that button. Just solid blue doesn't look good." (2026-11-12, a screenshot of the handle) | A white knob with the circular-arrow icon and the main colour's ring, on the same stick; behaviour unchanged |
| 70 | Passport photo quality | "Also make sure passport size photos taken as best quality, also even with best quality the print must aim for fast printing." Asked what best quality means: "**best quality I meant image as is.**" | Passport photos are made from the photo's own pixels up to 600 dpi, JPEG quality 98, one image stored once, still in the printer's fast document mode (spec Part E) |
| 71 | Approval | The standing "do what's best, recommended, extremely user friendly" | Phase 49 |

## Round 12 (after testing 1.0.316, 2026-11-20)

| # | Topic | The owner's words or choice | Built as |
|---|---|---|---|
| 72 | Documents fill the page | "Check the document when we select it doesn't consume full image as other doc scanner app." Question: answer **auto-crop to the paper** | Paper page found in a photo, cut to its corners (spec 2026-11-20, Phase 50) |
| 73 | Ink | "Hope the prints are ink efficient ... without compromising print quality." Answer: **automatic for documents** | Job of paper pages: Clean colour / Sharp Black |
| 74 | Sharpness | "No blurry images show anywhere ... even when we crop retain quality." | Screen pictures at 1536 px (was 640), page pictures 640 (was 320) |
| 75 | One on each page | "Why not centred? ... ask crop mode for each image before sending to the page ... for multiple or just one" | Photos centred; corners screen for each photo in turn, Skip the rest |
| 76 | ID cards | "Cannot be properly stretched ... selection area wrong direction"; "hope vertical cards (voter ID, driving licence) are handled and auto-detected" | Card-shape warning and Card shape button; face looked for at quarter turns so standing cards print standing |
| 77 | Many photos | "When so many are selected let it get auto adjusted on other pages … 9-10 max on each page" | Use more pages puts at most 9 on a page and comes first when there are more than 9 photos; All on one page stays as a choice |
| 78 | Resize on a hand-placed page | "When resizing why other images don't get adjusted? On first page it's getting adjusted" | The photos it now covers move to the nearest free place (else the next page with room, else a new page) |
| 79 | Card Turn | "Neither turning right and left after clicking turn left or right" | The corners screen's photo turns with the card, as it prints |
