# Money Machines #1: what happens when you tap BUY? (pixel slow-mo explainer)

Format: "Slow-Mo Pixel Machine" spec (PIXEL_EXPLAINER_PROMPT.md, refs 01-28), adapted to money. 1080x1920, 60 fps, 34 s (17 bars at 120 BPM),
rendered at 270x480 with a palette and 1px outlines, upscaled 4x nearest. Original 5x7 pixel font, original chiptune (numpy synth), BLOK palette and logo.
Music only, except the comment-to-get line in the Brooks (Chatterbox) voice at 28.1 s.

## Angles considered
1. **Tap BUY: the stock exchange matching engine** (picked). Everyone who owns funds/ETFs has tapped BUY; almost nobody knows what happens. Truly "too fast to see" (Nasdaq: sub-40 µs), clear parts (order book, priority queue, match, tape, settlement), a history payoff (1792, 24 brokers) and a built-in cliffhanger for Part 2 (matched in microseconds, settled next business day).
2. Card tap: approved in ~2 s, merchant paid days later. Strong, but not investing.
3. Index fund rebalance. Not fast, so the slow-mo device doesn't fit.
4. Compound interest as "too slow to see, let's speed it up". Clever inversion, but needs return assumptions (compliance risk).
5. ATM withdrawal. Generic.

## Beat sheet (bar.beat, 120 BPM)
1 hook real speed (title from frame 0, stat plate + footnote at 1.4) · 2 dive 4x/64x/1024x/65536x · 3-4 ① order book · 5-6 x2 ② priority · 7-8 x2 ③ match (MATCH! on 8.1) · 9 x2 ④ tape + settlement · 10 x2 all together · 11 x2 payoff 1792 + buttonwood tree · 12-13 x8 every 2 beats, FLOOR IT, flash + REAL SPEED on 13.3 · 14 stat line · 15-16 COMMENT FUND sign + voice · 17 loop back to the opening frame.
HUD LCD = "MATCH UP TO" 40 µs × slow factor (65536x = 2,621,440 µs ≈ 2.6 s on screen).

## Sources
- Nasdaq: platform handles 1M+ messages/s at sub-40 µs: https://www.nasdaqtrader.com/snippets/inet2.html ; https://a-teaminsight.com/blog/with-six-rollout-nasdaq-omx-pushes-matching-latency-below-40-microseconds/
- US T+1 settlement from May 28, 2024 (SEC).
- Buttonwood Agreement, May 17, 1792, 24 brokers: https://en.wikipedia.org/wiki/Buttonwood_Agreement ; tree is legend (Cambridge, "How the Buttonwood Tree Grew"), shown only as an illustration.

## Gates and QA (Dec 3)
- Grounding gate BOUNCE, fixed: "DONE IN UNDER 40 MICROSECONDS" overstated a phone tap → "THE EXCHANGE PART: UNDER 40 µs" + footnote "NASDAQ'S STATED EXCHANGE ROUND TRIP. BROKERS ADD TIME. PRICES ILLUSTRATIVE."; LCD "TRIP TIME" → "MATCH UP TO"; "DID THIS BY HAND" → "TRADED BY HAND"; frame 0 shows only title + tap (stat staged at 1.4 s); AI + not-advice line added to end sign.
- Voice gate FLAGGED, fixed: "SETTLED? NEXT BUSINESS DAY." → "SETTLED NEXT BUSINESS DAY."; caption last paragraph rewritten. Lint 0 flags.
- Speech QA on final mp4: 1 line, match 1.00, 0 to check (build/qa-speech.txt). Loudness -15.0 LUFS, peak -1.1 dBFS.
- Contact sheet (build/contact-sheet.jpg) checked: no overlaps outside safe zone, hook on screen from frame 0, last frame matches opening framing.
- Note: the comment-to-get DM needs the ManyChat flow from growth/lead-magnets/2026-11-03-ten-dollar-fund-kit/delivery-plan.md to be live.
