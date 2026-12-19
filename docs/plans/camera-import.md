# Plan: import a deal with the camera (Tools › Hand Analyzer)

**Status:** proposed, not started (2026-12-19). The user asked to save the idea and come back to it later.

## Goal

In **Tools › Hand Analyzer**, take a photo and have the four hands filled in, instead of typing them. Two kinds of photo:

1. **A printed deal diagram:** a bridge book, a magazine or newspaper column, a club's hand-record sheet.
2. **Real cards at the table:** each hand fanned out so the card corners show, one photo per hand.

Whatever is read goes into the analyzer's input boxes for the user to check and correct **before** analyzing. The photo never goes straight to the table of results.

## Where things stand

- The analyzer ([`js/analyzer.js`](../../js/analyzer.js)) already takes typed hands, a pasted PBN deal, or a random deal, and fills the fourth hand when three are complete.
- The Hand Dealer ([`js/dealer.js`](../../js/dealer.js)) sends deals to it with `Analyzer.load(hands)`. A camera import would use the same entry point, or write into the boxes without analyzing.
- The site is static on Vercel and sends cross-origin isolation headers ([`vercel.json`](../../vercel.json)) for DDS. Under `Cross-Origin-Embedder-Policy: require-corp`, anything loaded from another site must be self-hosted. A call to our own `/api/...` is fine.

## Options considered

| Approach | Printed diagrams | Real cards | Cost | Notes |
|---|---|---|---|---|
| **AI vision service** (e.g. Claude, through a small Vercel function) | Very good: understands the layout, suit symbols, "10" | Fair to good: misreads overlapping cards or glare | A fraction of a cent per photo | **Recommended.** Needs an API key kept on the server, and an internet connection. |
| Text recognition (OCR) in the page, e.g. Tesseract.js | Weak: suit symbols, "10" and the four-hand layout confuse it | Not usable | Free | Several MB to self-host; works offline; lots of manual fixing. |
| Card-recognition model in the page (e.g. a YOLO card detector in ONNX) | Not usable | Fair | Free | Big project: model of ~10–25 MB, training or finding a good model, tuning. |
| **Open a .pbn file** (no camera) | — | — | Free | Clubs with dealing machines publish each session's deals as .pbn. Small, reliable, worth doing first. |

## Recommended approach

### Step 0 (cheap, independent): open a .pbn file

- An **Open .pbn file** button in the analyzer. Read the file in the browser, list its boards (Board 1, 2, …) and load the chosen one into the boxes.
- The existing PBN paste parser (`pastePbn`) already handles one `[Deal "..."]` line.

### Camera import with an AI vision service

1. **Taking the photo:** an `<input type="file" accept="image/*" capture="environment">` button ("Photo" / "צילום"). On phones it opens the camera directly; on a computer it picks an image file. No camera permission prompts or video stream are needed.
2. **Shrinking it first:** in the page, scale the photo to about 1500 px on the long side and re-encode it as JPEG. That keeps the upload small (about 200–400 KB) and the cost low.
3. **Server function:** `api/read-deal.js`, a Vercel serverless function in the same project. It:
   - takes the image;
   - sends it to the Claude API with the key from a Vercel environment variable (`ANTHROPIC_API_KEY`, never in the page's code);
   - asks for structured JSON output: the four hands N/E/S/W as suit strings, or for a single fanned hand, just that hand, plus anything it wasn't sure of;
   - returns the JSON.
   A mid-size model (Sonnet class) should be enough. Try a smaller one (Haiku class) first if it reads diagrams well, since it's cheaper.
4. **Filling the boxes:** write the result into the analyzer's boxes and mark anything uncertain. The existing checks then catch missing cards, cards used twice and 14-card hands. The user corrects any mistakes and presses Analyze.
5. **Real cards, one hand at a time:** after a photo of one hand, ask which seat it is (N/E/S/W) and fill only that hand. After three hands, the fourth fills itself, as it does now.
6. **Abuse and cost limits:** the function is public, so limit the image size, and add a simple per-visitor rate limit and a monthly spending cap in the Anthropic console.

## Risks and trade-offs

- **Cost and key:** needs an Anthropic API key and a small running cost per photo. The site stops being purely static: it gains one server function, which Vercel runs automatically from the `api/` folder.
- **Privacy:** the photo is sent to the AI service. It's only a bridge diagram or cards, but say so in a short note next to the button.
- **Offline:** the camera import needs the internet. Typing, pasting and .pbn files keep working offline.
- **Accuracy with real cards:** overlapping cards, glare and angles cause misreads. That's why the result always goes into the boxes for checking first.

## Open questions

- Which matters more: photos of printed diagrams, real cards at the table, or both?
- Who provides and pays for the API key, and what monthly cap is acceptable?
- Should step 0 (.pbn files) be done first on its own?
