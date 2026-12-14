# Dec 15 stickman batch (Pip #22, #23)

Why these topics: a named person in conflict, with a number in the first sentence, gets the fastest first push (rogue trader, Madoff, the Treasurer's last penny). Hooks with no single person (the Cold War bunker) or about windfalls (flea market) get skipped. Both reels end on opinion questions that have no right answer, for comments.

References: the structure is a viral "petty revenge" story (an ordinary person gets even with a bureaucracy) and a "heist undone by spending" true-crime beat. Both shapes are common in story reels right now. Every line was written from scratch, and no creator is named or copied.

## Pip #22: the DMV pennies (16:30 UTC slot)
- Hook overlay: $2,987 / PAID IN / PENNIES.
- Set: the hall restyled as a DMV office (grey-blue walls, a PAYMENTS counter, "PLEASE TAKE A NUMBER" sign, copper penny piles on the floor), with a paper board. The man wears a cap and the clerk a uniform.
- Question: Should every store have to accept cash? (yes/no)

## Pip #23: the $17 million van (20:30 UTC slot)
- Hook overlay: $17 MILLION / IN A / COMPANY VAN.
- Set: a slate-grey vault hall with green cash piles and a hazard-striped board. The supervisor wears a uniform.
- Question: Could you sit on $17 million without spending it? (yes/no)

## Gate (Agent review, Dec 14 ~02:30 UTC): both PASS WITH FIXES, all fixes applied
- DMV: "car tax" became "sales tax bill on two new SUVs". "Until 1 AM" had no source, so it became "spent hours counting by hand after the coin machine jammed". The legal line now explains that pennies are legal tender for taxes and debts, so the DMV had to take them, while no federal law makes a store take cash (Federal Reserve FAQ). Confirmed: Jan 2017, Lebanon VA, $2,987.14, 298,745 pennies, five wheelbarrows, 1,600 lb, a dispute over DMV phone numbers, and 11 helpers paid $440 to break the rolls open.
- Van: "work van" became "company van". "Arrested them all" became "within five months, the FBI had arrested the whole crew" (Ghantt on Mar 1, 1998, the Charlotte crew on Mar 2; 24 people were eventually convicted). Added "The bank flagged her to the FBI" right after the teller line, so it can't read as a tip for avoiding reporting.
- Voice and compliance: both pass.
- Sources: foxnews.com (298,745 pennies); globalnews.ca; federalreserve.gov/faqs/currency_12772.htm; en.wikipedia.org/wiki/October_1997_Loomis_Fargo_robbery; cbsnews.com (seven charged in $17M heist); wsoctv.com.

## QA
- DMV pennies: 55.2 s, 37 MB (crf 24), -14.8 LUFS. Speech check 8/8 OK, 0 flagged ("Staff" was heard as "Stabs" and "He'd" as "It", both recognizer noise). md5 570d42590bc2ff071fff40b4a05708c4.
- $17M van: 46.7 s, 66 MB (crf 24), -14.8 LUFS. Speech check 7/8 OK. Line 5 was flagged only for "Pip's takeaway" heard as "Pips take away", the known false positive; every other word matched. md5 11e5cb91d49bea4413dc43197d248544.
- Contact sheets checked. The DMV man's cap read as a police hat, so it became a beanie, and he was moved in front of the counter. The clerk was hidden behind the counter, so she was cut. The cash stacks in the van reel were relabelled from $2 to $100, and the "BANK FLAGGED IT" stamp was moved off the teller window. Covers at 1.0 s.
