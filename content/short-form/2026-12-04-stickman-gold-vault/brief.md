# The vault that won't take your money (stickman 3D story reel, Instagram 9:16, 42 s)

Style: "flat ink stickmen in a painted 3D world" (ANTIGRAVITY_PROMPT.md + Stickman-3D-Style-Bible.pdf). Copied the craft only:
original cast (Pip, a vault guard, an auditor, two vault staff), original sets (vault corridor, Manhattan cross-section,
vault aisle with cages, sunny street), no reference characters or logos. Built in code with three.js (engine/), rendered
headless at 1080x1920, 30 fps. Brooks Chatterbox voice, original numpy music and SFX.

## Angles considered
1. **NY Fed gold vault (picked).** Sounds fake, is true and checkable on one primary page: the biggest gold vault on Earth
   won't hold an individual's gold, three people must be present even to change a light bulb, and countries "pay" each other
   by moving bars between cages in the same room. Ties straight to the brand line: big pools of money are built for big
   players; BLOK = everyone can have their own fund, no minimum. Perfect for the style's vault/cross-section/insert grammar.
2. Yap's sunken stone money (a stone on the sea floor still changes owners). Great, but ledger story leans toward crypto talk.
3. The 1693 tontine (the last survivor gets everything). Macabre, weak link to owning your own fund.
4. Edward Leffler 1924 first open-end fund: already scheduled Dec 4.

## Story beats (style bible section 9, compressed to 42 s per our Dec 3 learnings: shorter reels hold better)
Hook paradox (bill slides under the door, shoots back out) -> rule (80 ft, bedrock, ~half a million bars, 122 cages) ->
guard + NO INDIVIDUALS -> absurd detail (three people for a light bulb) -> who gets a cage (board) -> mechanism
(transfer order on a monitor, SHIPPING: NONE, cart moves bars cage 12 -> 31, owner tag flips) -> button (Pip starts his
own fund, no minimum) -> comment FUND CTA (standing Instagram rule), ink iris close.

## Source
Federal Reserve Bank of New York, "Gold Vault" page (newyorkfed.org/aboutthefed/goldvault), figures as of 2024.

## QA
- Hook gates: grounding BOUNCED once (fixed "a few global institutions" -> "official global institutions"; "it takes three
  people to change a light bulb" -> "three people have to be there just to change a light bulb"), voice FLAGGED (removed the
  rhetorical question, "Yet"), both lines re-voiced. Voice lint 0 flags.
- Speech check on the final mp4 (build/qa-speech.txt): 8 lines exact; 3 notes: "122" written as digits, "lightbulb" as one
  word, line 7 heard "moved the bars" (the take scored "move" in isolation; "move the" / "moved the" are near-homophones).
- Loudness -14.9 LUFS, peak -4.0 dBFS. Contact sheet checked. Caption copy check 0 issues.
- Open: the FUND comment-to-DM flow may not be live (the scheduling thread says FUND has drawn 0 comments over ~20 reels).

## Re-render
cd engine && npm i three@0.170.0 && python3 -m http.server 8765 & node render.js out.mp4  (needs build/timeline.js copied to engine/timeline.js and lines.js)


## Dec 3 update (Sheetal)
BLOK has no minimum at all, so every $10 mention is gone. Line 0 is now "won't take your money. Not even $10." (the vault's rule, not BLOK's), the button line is "starts his own fund. No minimum.", the jar holds coins, the street board reads FREE FUND KIT, and the caption says no minimum.
