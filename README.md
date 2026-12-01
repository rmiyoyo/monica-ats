# monica-ats

Reads a CV the way an applicant tracking system does, then tells you what it got wrong and why, down to the line.

This is the engine behind the free CV checker at [monicahr.com/cv-checker](https://monicahr.com/cv-checker/). It runs entirely in the browser there, so the CV never leaves the visitor's device, and it runs just as well in Node.

```sh
npx github:rmiyoyo/monica-ats cv.pdf
```

```
cv.pdf
89/100  PDF, 1 page(s), 312 words, 40 lines

  Contact details                      13/15
  Readable by recruitment software     13/20
  ...

What to fix, biggest first:
  +4    Standard section headings: We recognised your headings, but they are spaced out
        letter by letter, so most recruitment systems won't: "S U M M A R Y", "E X P E R I E N C E", ...
```

Add `--json` for the full result: every check with its evidence and the lines it refers to.

## Why it exists

A PDF does not contain a CV. It contains glyphs at coordinates. Headings, jobs, dates and bullet points are things a reader reconstructs, and most CV designs make that reconstruction harder than they look: letter-spaced headings come out as `S U M M A R Y`, synthesised small caps split `EXPERIENCE` into `E XPERIENCE`, two-column layouts interleave line by line, and a heading set beside its content fuses with the first job. A human sees a tidy CV. Software sees something else, and quietly ranks it lower.

monica-ats reconstructs the CV as carefully as it can, shows you what it reconstructed, and scores the CV on how much of that survives a less careful reader.

## Use it

```js
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { readPdf, readDocx, analyse } from "monica-ats";

const { pages } = await readPdf(pdfjs, bytes);
const result = analyse(pages, places, todayMonthIndex, "pdf");

result.score;        // 0 to 100
result.categories;   // [{ key, name, earned, max }]
result.checks;       // [{ id, label, earned, max, status, detail, fix, refs }]
result.lines;        // what was read, in reading order; refs point here
result.jobs;         // [{ title, org, place, range, points: [{ text, marks }] }]
```

In the browser, pass the `pdfjs-dist` build and set its worker. `readDocx(arrayBuffer)` returns `{ pages, format, meta }`; pass `format` and `meta` to `analyse`. In Node, `scoreFile(path)` from `monica-ats/node` does all of it.

`places` is a list of town and county names used to spot where someone lives; `data/places.json` has Kenya's counties and county towns. `todayMonthIndex` is `year * 12 + month`, used to resolve "Present" and to find gaps.

## How it reads

1. **Text items.** pdf.js gives each run of text with its transform, width and font. Bold comes from the font name.
2. **Lines.** Items are clustered by baseline, within half a font size. Gaps decide the join: under 0.12 em is the same word, under 1.2 em a space, wider a separator. Adjacent letters that change size by more than 15% with no gap are flagged as synthesised small caps.
3. **Columns.** For each candidate cut across the page, items that cross it mark full-width bands. Each band between them is tested as a column split, weighted by how much of the page's text it covers, and accepted only if the right column has a straight left edge (so a grid of skill chips is not a column). A lone line hanging under one column belongs to the next full-width band.
4. **Sections.** A heading lexicon, including the names Kenyan CVs use (Academic qualifications, Referees, Bio data). Headings are also matched with spaces removed, which catches letter spacing, and split off when they sit in a label column beside their content.
5. **Entries.** Within work and education, entries start at a date range or after a run of bullets. Bullet points are found by glyph, or by indent under a real role heading when the bullet is drawn as a shape, and continue until a line ends in `.`, `;`, `!`, `?` or `)`.
6. **Checks.** 26 checks in 7 categories, each carrying the ids of the lines it is about. Points are judged one by one: does it open with an action verb (with morphology, so `Triaged` and `Coordinating` count), does it contain a number that is not a date or phone number, does it say "responsible for" or "I".

Word files take a different first step. The `.docx` is unzipped with the platform's `DecompressionStream`, the XML is parsed by a small parser that also runs in Node, and paragraphs, list items, table cells, headers and text boxes are laid out on synthetic A4 pages. Deleted tracked text is skipped. From there the pipeline is the same. A Word file also loses 15 points, 20 with tracked changes or comments, because it renders differently on every machine.

## Scoring

| Category | Points |
| --- | --- |
| Contact details | 15 |
| Readable by recruitment software | 20 |
| Profile | 8 |
| Work experience | 35 |
| Education | 10 |
| Skills | 7 |
| Kenyan CV basics | 5 |
| File format | up to -20 |

## Limits

It reads text, not pixels: a scanned CV scores 0. It does not know what a good CV for your field looks like, only what makes a CV hard to read. The lexicon and the "basics" are tuned for Kenya. Unusual layouts still fool it sometimes; when they do, the "What software sees" output shows exactly where.

## Tests

```sh
npm install
npm test
```

The fixtures are made-up CVs covering each layout problem above, rendered by real CV designs and by Word.

## Licence

MIT. See [LICENSE](LICENSE).
