# Dec 13 stickman batch (Pip #18, #19)

Why these topics: our two breakout reels (gold vault 1,539 views; $2-bill arrest 1,332) were about money itself, a hidden place and a strange rule. The famous-person stories since Dec 8 stalled at 40-150 views. Both reels are 8 lines (about 35-40 s) because average watch sits at 9-12 s.

References: the structure is the "secret of money" story hook (a hidden place or fact, a shock number in the first line, then the twist). It is a common shape in finance-explainer reels right now. Every line was written from scratch, and no creator is named or copied.

## Pip #18: the last penny (16:30 UTC slot)
- Hook overlay: AMERICA'S / LAST PENNY. / 3.69¢ TO MAKE.
- Sets: sunny street (new for the Pip series) for the opening, then the office chalkboard for the facts.
- Question: Would you still bend down to pick up a penny? (yes/no)
- Script: see `last-penny/src/lines.json`.

## Pip #19: the Cold War cash bunker (20:30 UTC slot)
- Hook overlay: $4 BILLION / HIDDEN IN / A HILL.
- Sets: a concrete hall with green cash piles and a dark, hazard-striped board. There's a guard holding a $2 bill, a callback to the $2-bill reel.
- Question: Would you keep emergency cash at home? (yes/no)
- Script: see `cash-bunker/src/lines.json`.

## Gate (Agent review, Dec 12 02:3x UTC): both PASS WITH FIXES, all fixes applied
- Penny: "almost 4 cents" became "In 2024, each one cost 3.69 cents". The cost may have dropped in FY2025, so the figure is dated. "Over ten years ... rose" became "Ten years earlier, it cost about 1.4 cents" (Mint media kit 1.42; Treasury FAQ 1.3). "Stopped making them" became "for everyday use", because collector pennies are still made. Sources trimmed to the ones the gate verified.
- Bunker: the takeaway "a promise / proof" read as a dig at the Fed and hinted that checkable means safe. It now reads "money you can't see, you have to take on trust. Money you can check, you can verify yourself." "Old films" became "films and sound recordings".
- Both: the caption puts the question before "Follow, Pip has more questions."
- Confirmed: Nov 12, 2025 ceremonial final strike by Treasurer Brandon Beach in Philadelphia; 232 years of production; pennies are still legal tender. Mount Pony was dedicated Dec 10, 1969 and was radiation-hardened. It held cash, including many $2 bills, on pallets until 1988, to restock currency after a nuclear attack. It is now the Library of Congress audiovisual conservation centre. "About $4 billion" is fair: Brookings says "several billion", History.com "more than $4 billion".
- Sources: usmint.gov penny media kit and press release; home.treasury.gov penny production cessation FAQ; coinnews.net (Feb 10, 2025); CBS News; brookings.edu (Culpeper center); history.com (doomsday hideouts); Atlas Obscura.

## QA
- Last penny: 47.6 s, 59 MB (crf 23), -14.8 LUFS integrated, speech check 8/8 lines OK (0 flagged; "Pip's takeaway" heard as "Pipstick away" is the known false positive). md5 2291d635928b2cd71ebd07f6d5d56754.
- Cash bunker: 50.2 s, 43 MB (crf 25), -14.8 LUFS, speech check 8/8 OK. md5 be389035fab045d34a1ccff5142e611b.
- Contact sheets checked: board text moved clear of the hook overlay and the word captions; footnote on the penny reel shown only on the "still real money" line so it doesn't sit on the stamps. The street opening's bakery chalkboard was changed from an old "COMMENT FUND" sign to "FRESH BREAD".
- Covers at 1.0 s.
