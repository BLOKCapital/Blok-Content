# Batch 10 · Dec 4 (Friday) · scripts and gate receipts
Data: see learnings.md "Dec 3 daily review". Distribution falling (Dec 1-2 reels 43-89 views, avg watch ~5 s). Likely template fatigue.
Changes: three new hook families (would-you-rather puzzle, fund origin story, ranked list), new palettes, no BLOK door scene (BLOK line plays over the last story scene), short format 20-30 s, papercraft paused.
Slots Dec 4: 8:30 AM ET R25 "Jay's penny puzzle" (Jay, fictional); 2:30 PM ET R26 "Edward Leffler, 1924" (real, sourced); 7:30 PM ET R27 "POV: Grandma ranks her money rules" (fictional).

BLOK line (fixed): We're building BLOK so anyone can own a fund of their own, from $10.

### r25 · Jay's penny puzzle
0 Jay's niece asked: "A million dollars now, or a penny that doubles daily for 30 days?"
1 He took the million. She laughed.
2 On day thirty, the penny is worth over five million dollars.
3 That's math, not investing. Real investments don't double every day, and they can lose value.
4 The real lesson: big numbers can fool your gut, so always do the math.
5 BLOK line
6 Which would you pick? Tell me below.

### r26 · Edward Leffler, 1924
0 In 1924, a Boston securities salesman's idea changed how regular people invest.
1 His name was Edward Leffler. Back then, owning lots of companies took lots of money.
2 His idea: pool money from many people into one fund, so everyone owns a slice of the whole.
3 And let people put money in or take it out whenever they want.
4 That became the first modern mutual fund in America.
5 BLOK line
6 What's one money idea you wish existed? Tell me below.

### r27 · POV: Grandma ranks her money rules
0 POV: Grandma ranks her top three money rules.
1 Number three: "Never lend money you can't wave goodbye to."
2 Number two: "Don't buy what you can't explain to me."
3 Number one: "Know who's holding your money, and ask to see it."
4 BLOK line
5 What's your grandma's number one rule? Tell me below.

Sources r26: MFS history https://mfs.com/en-us/individual-investor/about-mfs/our-history/first-fund-the-origins-and-legacy-of-massachusetts-investors-trust.html ; https://en.wikipedia.org/wiki/Edward_G._Leffler ; Jason Zweig https://jasonzweig.com/look-back-and-learn-a-history-of-mutual-funds/ ; Motley Fool (Mar 21 2013) https://www.fool.com/investing/general/2013/03/21/the-cornerstone-of-american-investing.aspx . Fund not named in video or caption (still a live fund; competitor rule).

## Gate receipts (Dec 3 ~02:35 UTC)
- r25 grounding PASS (0.01 x 2^29 = $5,368,709.12). Compliance BOUNCE: L4 "time matters more than you think" next to the $10 line implied a return. Fixed L4 to the do-the-math lesson; L3 tightened.
- r26 grounding BOUNCE: idea predates 1924 (fund launched 1924, co-founded with Learoyd and Foster); he was a securities salesman. Fixed L0. Voice PASS; don't name the fund.
- r27 grounding PASS. Voice BOUNCE: "worst to best" called good advice bad. Fixed L0.

## QA (Dec 3)
- Jay's penny puzzle: 31.5 s, -15.1 LUFS, 0 flags. Hook shortened so the caption fits (L0 regenerated). BLOK line heard as "blocks": swapped in verified take, re-rendered. Counter animates $0.01 to $5,368,709 (day 30).
- Edward Leffler 1924: 35.0 s, -14.7 LUFS, 0 flags. Same BLOK-take swap. Hook caption lifted to 1170 px so 6 lines fit.
- Grandma ranks rules: 25.4 s, -15.1 LUFS, 1 flag (transcriber writes "P.O.V." and "3"; audio correct). New BLOK card scene replaces the door in all three.
