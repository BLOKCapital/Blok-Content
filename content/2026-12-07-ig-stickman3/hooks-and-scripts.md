# Stickman batch 3 · Dec 7 · scripts, references and gate receipts

## What the numbers said (Dec 6 02:13 UTC)
| Reel | Hook type | Age | Views | Avg watch | Skip |
|---|---|---|---|---|---|
| Vault | hidden place / spectacle | 37 h | 1,533 | 19.6 s | 26.9% |
| Pip #1 Cede & Co. | hidden fact about your shares | 30 h | 469 | 16.0 s | 34.4% |
| Pip #3 Bogle's Folly | underdog story | 6 h | 157 | 12.0 s | 41.3% |
| Pip #2 10 AM order | mechanism (fund pricing) | 10 h | 143 | 8.7 s | 47.3% |
Followers 440, comments 0 everywhere. Hidden-place / hidden-fact hooks win; fund plumbing loses.
Changes: three "secret of money" stories (a strange place, a famous person's first mistake, a bill nobody could spend), each with a one-word comment answer.

## Formats adapted (structure only)
1. "The island that used giant stones as money" (classic economics story, widely retold in explainer reels). -> R7.
2. "A billionaire's first investment went wrong" (famous-person origin story). -> R8.
3. "The biggest bill ever printed — guess whose face" (guess-the-answer reveal). -> R9.

## R7 · The stone at the bottom of the sea (Yap) · FINAL (after gate)
0 A family on the island of Yap was rich because of a giant stone at the bottom of the sea.
1 Yap used huge carved stones as money. Some are taller than a person.
2 The big ones were too heavy to move, so they rarely were.
3 When a stone changed hands, everyone just remembered who owned it now.
4 Long ago, the story goes, one huge stone sank in a storm on its way to the island.
5 Nobody saw it again. It still counted as money.
6 Because everyone agreed whose it was.
7 Pip thinks money has always been about trust: everyone agreeing on who owns what.
8 We think you should be able to check what you own yourself, any time. That's what we're building at BLOK. No minimum.
9 Would you accept a stone you can't see as payment? Comment yes or no. Follow, Pip has more questions.

Gate (FIX, applied): hook now opens on the family; "a record people trust / see that record yourself" read like a ledger pitch, reframed to trust and agreement and checking what you own; "the story goes" hedge added because the sunken stone comes from one writer's account; vague "on its way to the island" kept (source doesn't name Palau).
Sources: W. H. Furness III, *The Island of Stone Money* (1910), sunken-fei passage checked in full text (Project Gutenberg #72830); Wikipedia "Rai stones" (sizes up to 3.6 m, Palau quarries, oral ownership); NPR Planet Money, "The Island of Stone Money" (2011).

## R8 · Buffett's first stock, at eleven · FINAL (after gate)
0 At eleven years old, Warren Buffett bought his first stock. Then he watched it drop.
1 He bought three shares at $38 each.
2 Soon, the price fell to about $27.
3 He held on, nervous. When it got back to $40, he sold for a small profit.
4 Then the stock climbed to about $200 a share.
5 He took two lessons: don't fixate on what you paid, and don't rush to grab a small profit.
6 He later called it one of the most important lessons of his life.
7 Pip's takeaway: prices move around, and nobody learns to live with that without starting.
8 BLOK has no minimum, so anyone can start and see every holding while they learn. Investing has risks, and you can lose money.
9 How old were you when you bought your first investment? Comment your age. Follow, Pip has more questions.

Gate (FIX, applied): draft line 6 ("wished he had started younger") had no primary source and was replaced with the Snowball framing; line 5 now uses the two sourced lessons instead of a paraphrase; draft line 7 ("patience is a skill") right after the $200 line implied patience equals profit, rewritten with no outcome attached. Risk line kept.
Sources: Alice Schroeder, *The Snowball* (2008), via summaries (rbcpa.com notes; MarketBeat 2024) for the lessons and "one of the most important" framing; Motley Fool (2013) for $38 / $27 / $40 / ~$200 and June 1942; Entrepreneur for the purchase details (with his sister Doris, about $114.75).

## R9 · The $100,000 bill · FINAL (after gate)
0 Pip found out the biggest American bill ever printed was worth $100,000.
1 Guess whose face is on it before he tells you.
2 It's Woodrow Wilson.
3 But nobody could spend one in a shop. It was only used between Federal Reserve banks.
4 Printed in the mid-1930s, it settled huge gold transactions between those banks.
5 Regular people were never allowed to own one. They still can't.
6 Today you can only see a few, on display in places like the Smithsonian.
7 Some of the biggest payments in America happened between banks, out of public view.
8 Pip prefers money he can see. That's why we're building BLOK: every holding visible any time, no minimum.
9 Did you guess Wilson? Comment your guess. Follow, Pip has more questions.

Gate (FIX, applied): draft line 7 ("moved where almost nobody could see it") read as a hint of a Fed conspiracy, made neutral; "mostly sit in museums" was overstated, now "a few, on display"; "U.S." and "1930s" changed for clean TTS; hook leads with Pip.
Sources: BEP, $100,000 Gold Certificate (official transactions between Federal Reserve Banks only; cannot be legally held by collectors); Smithsonian NMAH object record (illegal for private individuals to own); Wikipedia "United States one-hundred-thousand-dollar bill" (Wilson, Dec 1934 to Jan 1935, about 42,000 printed, specimens on display); Atlanta Fed "Battle of the Bills".

## Checks across all three
No crypto words. BLOK never called a fund. "No minimum" only, never "$10". No return claims. Every reel ends on a one-word comment question, spoken and on screen.

## QA (Dec 6, ~03:30 UTC)
| Reel | Length | Speech check (sherpa) | Loudness | Size |
|---|---|---|---|---|
| R7 stone-money | 48.3 s | 10/10 lines OK | -14.9 LUFS | 82 MB |
| R8 buffett-first-stock | 49.6 s | 9/10 OK; line 7 flagged only for "Pip's takeaway" heard as "Pips take away" (audio correct) | -14.9 LUFS | 76 MB |
| R9 hundred-thousand-bill | 46.2 s | 10/10 OK | -14.8 LUFS | 80 MB |
Frames checked on contact sheets; R8 chart labels moved so SOLD, $40 and $200 don't overlap; R8 footnote shortened to fit. char.js here adds a $100,000 gold-certificate prop (globalThis.BILL_DEN = '100K').
