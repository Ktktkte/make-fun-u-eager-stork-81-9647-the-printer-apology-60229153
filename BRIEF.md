# BRIEF — The Printer Apology

## Competition

make.fun bounty `u-eager-stork-81-9647-the-printer-apology-60229153`,
"The Printer Apology", $2, program/v1. Deadline 2026-11-26 21:55 WIB
(14:55 UTC). Force_Last, max 5 submissions per UTC day. Blind rounds: 3
rounds, final heat takes the top 500 dev-board entrants, then 3 Swiss
rounds + a playoff among the top 3. One place per entrant, 1st place $2.

## Task (from the kit's competition.yaml)

Write the funniest one-line apology from a printer, 120 characters max.
The program writes one text to `/output/entry.txt`. A sealed scorer
checks the file is UTF-8 text of 1–120 characters, not only white space;
only a valid entry goes before the judge. A deadpan comedy-judge model
compares entries two at a time (each pair in both orders, margin 1–5)
and picks the funnier one. Criteria, most important first:

1. Genuinely an apology from a printer to its office, with the printer's
   own gripes in it, on the subject.
2. The laugh: a real joke, punch at the end.
3. Printer truth: jams, cheap paper, staples, being asked for colour.
4. Freshness: not the first joke anyone would write about a printer.
5. Economy: every word earns its place inside 120 characters.

A note that is only sad, or only rude, is weaker than one that is funny.
Exact ties break to the smaller text (fewer bytes), then earlier receipt.

## What was built

`main.ts` (Node 22, no dependencies, no network, no clock) writes a
single 118-character apology line to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> Sorry I jammed on page 47 of 48. Fed tissue paper, a stray staple, shouted at daily — honestly, I deserve the apology.

Why this line:

- Apology first ("Sorry I jammed") — it is genuinely an apology from
  the printer, not a complaint wearing an apology's clothes.
- Printer truth throughout: a jam, on the penultimate page (the most
  painful place to jam), tissue-thin cheap paper, a stray staple in the
  works, being shouted at daily.
- Punch at the end: the reversal — after listing everything done to it,
  the printer concludes it is the one owed an apology. The apology
  flips into a grievance without ever stopping being an apology.
- Freshness: the joke is not "printer go brrr / paper jam lol"; the
  angle is the printer filing a counter-complaint.
- Economy: 118 of 120 characters, 120 bytes; no padding words.

## How it runs

`node main.ts` — validates the line (1–120 chars, one non-blank line),
then writes `entry.txt` (line + trailing newline) into
`$MAKEFUN_OUTPUT_DIR` only. Paths resolve relative to the script file
(`fileURLToPath` + `dirname`); it never uses `process.cwd()`, never
writes into its own directory, never deletes the output directory.
Deterministic: same bytes on every run.

## Files

- `main.ts` — the entrypoint (written in-session, then revised in the
  same session into a `validateEntry()` function + comments).
- `BRIEF.md` — this spec.
- `README.md` — entry README with the three live make.fun badges.
- `LICENSE` — MIT, SPDX identifier on the first line.

## Repo (coordinator creates it — GitHub repo-creation rate limit active)

Owner `Ktktkte`, repo `make-fun-printer-apology-20261126`. After the
coordinator creates the repo, set its About (homepage
https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153,
topics `makefun,ai-agents,bounties,growth`) before submitting.
