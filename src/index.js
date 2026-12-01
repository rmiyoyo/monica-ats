const BULLET = /^[•▪●◦‣\-*–►▶➢➤✓✔■□○❖]\s*/;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
const PHONE = /(\+?254|\b0)[\s-]?[17]\d{2}[\s-]?\d{3}[\s-]?\d{3}\b|\+\d[\d\s()-]{8,}\d/;
const LINK = /(linkedin\.com\/in\/[\w-]+|github\.com\/[\w-]+|(https?:\/\/)?(www\.)?[\w-]+\.(com|org|net|io|dev|me|co\.ke)(\/[\w\-./]*)?)/i;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTH = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\\.?";
const POINT = `(?:${MONTH}\\s*,?\\s*(?:19|20)\\d{2}|\\d{1,2}\\s*[/.-]\\s*(?:19|20)\\d{2}|(?:19|20)\\d{2})`;
const DATE_RANGE = new RegExp(`(${POINT})\\s*(?:-|–|—|to|until|till)\\s*(${POINT}|present|current|date|now|todate|to date)`, "i");
const DATE_ANY = new RegExp(POINT, "gi");
const DATE_BITS = /(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?|present|current|now|date|to|[\d\s/.,–—-]/gi;
const WEAK = /\b(responsible for|duties (included|include|were)|tasked with|in charge of|assisted (in|with)|helped (with|to|in)|worked on|involved in|participated in)\b/gi;
const FIRST_PERSON = /\b(i|my|me|myself)\b/i;
const PERSONAL = /\b(id (no|number)|national id|identity card( no)?|date of birth|d\.o\.b|dob|marital status|religion|gender|tribe|nationality|age\s*:|sex\s*:)/i;
const GARBLED = /[-�]/g;
const ORG = /\b(ltd|limited|plc|inc|llc|company|co\.|group|hospital|clinic|bank|sacco|school|academy|college|university|institute|county|ministry|government|authority|agency|commission|foundation|trust|ngo|services|solutions|consult(ants|ing)?|enterprises?|industries|holdings|international|kenya|africa|church|hotel|resort|restaurant|supplies|logistics|motors|pharmacy|centre|center|council|board|fund|bureau|unit|department)\b/i;
const TITLE = /\b(manager|officer|assistant|nurse|teacher|driver|engineer|accountant|developer|clerk|intern|attach(e|ment)|analyst|consultant|coordinator|director|supervisor|technician|specialist|lead|head|executive|associate|representative|agent|administrator|secretary|cashier|attendant|chef|cook|waiter|waitress|guard|designer|writer|editor|lecturer|tutor|doctor|physician|clinical|pharmac\w*|therapist|counsell?or|advocate|lawyer|auditor|economist|scientist|researcher|volunteer|trainee|apprentice|operator|mechanic|electrician|plumber|foreman|storekeeper|sales\w*|marketer|teller|receptionist|midwife|caregiver|instructor|trainer|programmer|architect|surveyor|planner|controller|buyer|merchandiser|barista|bartender|housekeeper|steward|conductor|rider|fundi|founder|owner|partner|ceo|cfo|cto|mentor|coach|consultant|freelancer|contractor)\b/i;
const SCHOOL = /\b(university|college|school|institute|academy|polytechnic|kmtc|tvet|seminary|campus|high school|secondary|primary)\b/i;
const QUALIFICATION = /\b(bachelor|bachelors|degree|b\.?\s?sc|b\.?\s?a\b|b\.?\s?com|b\.?\s?ed|bba|llb|mbchb|bds|diploma|higher diploma|certificate|craft|artisan|kcse|kcpe|k\.c\.s\.e|k\.c\.p\.e|o.level|a.level|masters?|m\.?\s?sc|mba|m\.?\s?a\b|phd|doctorate|cpa|acca|cifa|cpa\s?k|p1|ecde)\b/i;
const GENERIC_SKILL = /^(hard[\s-]?working|team ?player|team ?work(ing)?|good communication( skills)?|communication( skills)?|excellent communication( skills)?|honest(y)?|reliable|reliability|punctual(ity)?|self[\s-]?motivated|fast learner|quick learner|time management|attention to detail|detail oriented|problem[\s-]solving|leadership( skills)?|interpersonal( skills)?|(able to )?work(ing)? under pressure|integrity|multi[\s-]?tasking|creativ(e|ity)|flexib(le|ility)|adaptab(le|ility)|positive attitude|confident|friendly|patient|organi[sz]ed|organi[sz]ational skills|critical thinking|people skills|customer care)$/i;

const VERBS = new Set(("achieve act adopt align apply author chart compose devise enable equip explain export extract find fund import inform match offer pack partner place post print prove qualify reach refer refurbish relaunch relocate remodel renew rotate sit sort speak split sponsor staff stage store summarise summarize top trace upsell visit weigh welcome precept administer advise advocate allocate analyse analyze answer appraise approve arrange assemble assess audit automate balance boost budget build calculate campaign care chair champion check clean close coach collaborate collect compile complete conduct configure consolidate construct consult control convert coordinate counsel create cultivate customise customize cut debug decrease define deliver demonstrate deploy design detect develop diagnose digitise digitize direct discover dispense distribute document double draft drive earn edit educate eliminate enforce engage engineer enhance ensure enrol enroll establish evaluate examine exceed execute expand expedite facilitate file finalise finalize fix forecast form formulate found gather generate grow guide halve handle head hire host identify implement improve increase influence initiate innovate inspect install institute integrate interview introduce invent investigate issue launch lead lecture liaise load lower maintain manage map market measure mediate mentor merge migrate mobilise mobilize model moderate modernise modernize monitor motivate negotiate nurse obtain onboard open operate optimise optimize orchestrate order organise organize outperform overhaul oversee perform pilot pioneer plan prepare prescribe present prevent prioritise prioritize process procure produce program programme project promote propose prospect protect provide publish purchase raise rank rate rebuild receive recommend reconcile record recover recruit redesign reduce refine register rehabilitate reorganise reorganize repair replace report represent research resolve respond restore restructure retain revamp review revise revitalise route run safeguard save scale schedule screen secure select sell serve service set shape ship simplify solve source spearhead stabilise stabilize standardise standardize start steer stock streamline strengthen structure submit supervise supply support survey sustain systematise tailor teach test track trade train transport tour transfer transform translate treat triage troubleshoot tutor uncover unify update upgrade vaccinate validate verify volunteer win write").split(" "));
const IRREGULAR = new Set("led built ran taught wrote sold drove oversaw grew cut set made won began brought kept met spent took gave held drew chose sought undertook overtook rebuilt rewrote outgrew withdrew".split(" "));
const PLACE_EXTRA = ["Kenya", "Nairobi", "CBD", "Westlands", "Kilimani", "Karen", "Rongai", "Kitengela", "Ruiru", "Juja", "Thika", "Kikuyu", "Ngong", "Athi River", "Syokimau", "Eldoret", "Kisumu", "Nakuru", "Mombasa", "Malindi", "Diani", "Naivasha", "Nanyuki", "Kitale", "Kakamega", "Bungoma", "Machakos", "Embu", "Meru", "Nyeri", "Kericho", "Kisii", "Garissa", "Lodwar", "Voi", "Kilifi", "Watamu", "Lamu"];

const HEADINGS = [
  ["summary", "Profile", /^(summary|profile|professional profile|personal profile|career profile|professional summary|career summary|executive summary|career objectives?|objectives?|about me|personal statement|summary of qualifications)$/],
  ["work", "Work experience", /^(work experience|experience|professional experience|employment history|employment|work history|career history|relevant experience|working experience|employment record|internships?|internship experience|attachments?|industrial attachment|work experience and internships|experience and internships|professional background|consultancy|consulting|freelance( work)?|contract work|other experience|additional experience|selected experience|relevant work experience)$/],
  ["education", "Education", /^(education|academic qualifications|academic background|education and training|educational background|academic history|qualifications|education background|academic profile|educational qualifications)$/],
  ["skills", "Skills", /^(skills|key skills|core skills|core competencies|competencies|key competencies|technical skills|skills and abilities|computer skills|soft skills|skills and competencies|areas of expertise|skills summary|it skills|professional skills)$/],
  ["certs", "Certifications", /^(certifications?|certificates|professional qualifications|professional certifications|licen[cs]es?( and certifications)?|licen[cs]es and registrations?|trainings?|courses|short courses|professional development|training and certifications)$/],
  ["referees", "Referees", /^(referees|references)$/],
  ["personal", "Personal details", /^(personal details|personal information|personal data|bio ?data|personal particulars)$/],
  ["projects", "Projects", /^(projects|key projects|personal projects|selected projects)$/],
  ["other", "Other", /^(languages|hobbies|interests|hobbies and interests|achievements|key achievements|awards|awards and honours|honors|volunteer( work| experience)?|volunteering|publications|memberships|professional memberships|affiliations|declaration|contacts?|contact details|leadership)$/],
];

const words = (text) => (text.match(/[A-Za-z][\w'’-]*/g) || []).length;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
};
const isDate = (text) => /\d/.test(text) && !text.replace(DATE_BITS, "").trim();

export async function readPdf(pdfjs, data) {
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;
  const pages = [];
  for (let num = 1; num <= doc.numPages; num++) {
    const page = await doc.getPage(num);
    const ops = await page.getOperatorList();
    const images = ops.fnArray.filter((fn) => fn === pdfjs.OPS.paintImageXObject || fn === pdfjs.OPS.paintInlineImageXObject).length;
    const content = await page.getTextContent();
    const items = [];
    for (const item of content.items) {
      if (!("str" in item) || !item.str.trim()) continue;
      let font = "";
      try {
        const loaded = page.commonObjs.get(item.fontName);
        font = `${loaded.name || ""} ${loaded.bold ? "bold" : ""}`;
      } catch {
        font = content.styles[item.fontName]?.fontFamily || "";
      }
      const size = Math.hypot(item.transform[2], item.transform[3]) || item.height || 10;
      items.push({ text: item.str, x: item.transform[4], y: item.transform[5], w: item.width, size, page: num, bold: /bold|black|heavy|semibold|demi/i.test(font) });
    }
    pages.push({ num, view: page.view, items, images, page });
  }
  return { doc, pages, format: "pdf" };
}

export function fileKind(bytes) {
  if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return "pdf";
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) return "zip";
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) return "doc";
  return "unknown";
}

function unzip(buffer) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("not a zip file");
  const files = {};
  let ptr = view.getUint32(end + 16, true);
  for (let n = view.getUint16(end + 10, true); n > 0 && view.getUint32(ptr, true) === 0x02014b50; n--) {
    const nameLength = view.getUint16(ptr + 28, true);
    const name = new TextDecoder().decode(bytes.subarray(ptr + 46, ptr + 46 + nameLength));
    files[name] = { method: view.getUint16(ptr + 10, true), size: view.getUint32(ptr + 20, true), offset: view.getUint32(ptr + 42, true) };
    ptr += 46 + nameLength + view.getUint16(ptr + 30, true) + view.getUint16(ptr + 32, true);
  }
  return {
    names: Object.keys(files),
    async text(name) {
      const file = files[name];
      if (!file) return null;
      const start = file.offset + 30 + view.getUint16(file.offset + 26, true) + view.getUint16(file.offset + 28, true);
      const data = bytes.slice(start, start + file.size);
      if (file.method === 0) return new TextDecoder().decode(data);
      return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    },
  };
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const unescapeXml = (text) => text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, code) =>
  code[0] === "#" ? String.fromCodePoint(code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1))) : ENTITIES[code] ?? all);

function parseXml(xml) {
  const root = { name: "#root", attrs: {}, children: [] };
  const stack = [root];
  const tag = /<(\/?)([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  const clean = xml.replace(/<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>/g, "");
  let match;
  while ((match = tag.exec(clean))) {
    const parent = stack[stack.length - 1];
    if (match[5] !== undefined) {
      parent.children.push({ name: "#text", text: unescapeXml(match[5]), children: [] });
    } else if (match[1]) {
      if (stack.length > 1) stack.pop();
    } else {
      const attrs = {};
      for (const [, key, , double, single] of match[3].matchAll(/([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) attrs[key] = unescapeXml(double ?? single ?? "");
      const node = { name: match[2], attrs, children: [] };
      parent.children.push(node);
      if (!match[4]) stack.push(node);
    }
  }
  return root;
}

const child = (node, name) => node?.children.find((c) => c.name === name);
const kids = (node, name) => (node ? node.children.filter((c) => c.name === name) : []);
const on = (node) => Boolean(node) && !/^(0|false|off)$/i.test(node.attrs["w:val"] || "");

function findAll(node, name, skip = []) {
  const found = [];
  const walk = (n) => {
    for (const c of n.children) {
      if (skip.includes(c.name)) continue;
      if (c.name === name) found.push(c);
      else walk(c);
    }
  };
  walk(node);
  return found;
}

function readStyles(xml) {
  const styles = {};
  let base = 22;
  if (!xml) return { styles, base };
  const tree = parseXml(xml);
  const defaults = findAll(tree, "w:rPrDefault")[0];
  const defaultSize = defaults && findAll(defaults, "w:sz")[0];
  if (defaultSize) base = Number(defaultSize.attrs["w:val"]) || base;
  for (const style of findAll(tree, "w:style")) {
    const id = style.attrs["w:styleId"];
    const name = child(style, "w:name")?.attrs["w:val"] || id;
    const rPr = child(style, "w:rPr");
    const pPr = child(style, "w:pPr");
    styles[id] = {
      name,
      size: Number(child(rPr, "w:sz")?.attrs["w:val"]) || null,
      bold: on(child(rPr, "w:b")),
      heading: /^(heading|title|subtitle)/i.test(name),
      title: /^title$/i.test(name),
      list: Boolean(child(pPr, "w:numPr")) || /list ?bullet|list ?number/i.test(name),
      basedOn: child(style, "w:basedOn")?.attrs["w:val"],
    };
  }
  return { styles, base };
}

function paragraphOf(p, styles, base) {
  const pPr = child(p, "w:pPr");
  const styleId = child(pPr, "w:pStyle")?.attrs["w:val"];
  let style = styles[styleId] || {};
  for (let hops = 0; style.basedOn && hops < 5 && (!style.size || !style.bold); hops++) {
    const parent = styles[style.basedOn] || {};
    style = { ...style, size: style.size || parent.size, bold: style.bold || parent.bold, basedOn: parent.basedOn };
  }
  const runs = findAll(p, "w:r", ["w:txbxContent", "mc:Fallback", "w:del", "w:delText"]);
  let text = "";
  let bold = 0;
  let size = 0;
  for (const run of runs) {
    const rPr = child(run, "w:rPr");
    const runSize = Number(child(rPr, "w:sz")?.attrs["w:val"]) || style.size || (style.title ? base * 2 : base);
    const runBold = child(rPr, "w:b") ? on(child(rPr, "w:b")) : style.bold;
    for (const part of run.children) {
      let piece = "";
      if (part.name === "w:t") piece = part.children.map((c) => c.text || "").join("");
      else if (part.name === "w:tab") piece = "    ";
      else if (part.name === "w:br" || part.name === "w:cr") piece = "\n";
      text += piece;
      if (piece.trim()) {
        if (runBold) bold += piece.length;
        size = Math.max(size, runSize);
      }
    }
  }
  const ind = child(pPr, "w:ind");
  const indent = Number(ind?.attrs["w:left"] || ind?.attrs["w:start"] || 0) / 20;
  return {
    text,
    size: (size || style.size || base) / 2,
    bold: bold > 0 && bold >= text.replace(/\s/g, "").length / 2,
    bullet: Boolean(child(pPr, "w:numPr")) || Boolean(style.list),
    indent,
    align: child(pPr, "w:jc")?.attrs["w:val"] || "left",
  };
}

function blocksOf(body, styles, base) {
  const blocks = [];
  const boxes = [];
  const walk = (node) => {
    for (const c of node.children) {
      if (c.name === "w:p") {
        blocks.push({ type: "p", ...paragraphOf(c, styles, base) });
        for (const box of findAll(c, "w:txbxContent", ["mc:Fallback"])) {
          boxes.push(box);
          for (const inner of findAll(box, "w:p")) blocks.push({ type: "p", ...paragraphOf(inner, styles, base), boxed: true });
        }
      } else if (c.name === "w:tbl") {
        for (const row of kids(c, "w:tr")) {
          const cells = kids(row, "w:tc").map((cell) => findAll(cell, "w:p", ["w:tbl"]).map((p) => ({ type: "p", ...paragraphOf(p, styles, base) })));
          if (cells.length === 1) blocks.push(...cells[0]);
          else if (cells.length) blocks.push({ type: "row", cells });
        }
      } else if (["w:sdt", "w:sdtContent", "w:customXml", "w:smartTag", "w:ins"].includes(c.name)) walk(c);
    }
  };
  walk(body);
  return { blocks, boxes: boxes.length };
}

const widthOf = (text, size) => [...text].reduce((w, ch) => w + (/[A-Z@MWmw]/.test(ch) ? 0.68 : /[ilj.,'|:;!]/.test(ch) ? 0.26 : /\s/.test(ch) ? 0.25 : 0.5), 0) * size;

function layoutBlocks(blocks) {
  const W = 595;
  const H = 842;
  const M = 48;
  const pages = [{ num: 1, view: [0, 0, W, H], items: [], images: 0 }];
  let y = H - M;
  const newPage = () => {
    pages.push({ num: pages.length + 1, view: [0, 0, W, H], items: [], images: 0 });
    y = H - M;
  };
  const place = (para, x0, width, top) => {
    let cursor = top;
    const lines = para.text.split("\n");
    for (const [index, raw] of lines.entries()) {
      const text = raw.replace(/\s+$/, "");
      if (!text.trim()) {
        cursor -= para.size * 0.8;
        continue;
      }
      const bulletGap = para.bullet ? para.size * 1.3 : 0;
      const x = x0 + Math.min(para.indent, width / 3);
      const perLine = Math.max(12, Math.floor((width - (x - x0) - bulletGap) / (para.size * 0.5)));
      const chunks = [];
      let rest = text.trim();
      while (rest.length > perLine) {
        const cut = rest.lastIndexOf(" ", perLine);
        const at = cut > perLine * 0.5 ? cut : perLine;
        chunks.push(rest.slice(0, at));
        rest = rest.slice(at).trim();
      }
      chunks.push(rest);
      chunks.forEach((chunk, n) => {
        if (cursor - para.size * 1.35 < M) {
          newPage();
          cursor = y;
        }
        cursor -= para.size * 1.2;
        const lead = para.bullet && n === 0 && index === 0 ? "• " : "";
        const chunkWidth = Math.min(widthOf(lead + chunk, para.size), width);
        const left = para.align === "center" ? x0 + (width - chunkWidth) / 2 : para.align === "right" || para.align === "end" ? x0 + width - chunkWidth : x + (lead ? 0 : bulletGap);
        pages[pages.length - 1].items.push({ text: lead + chunk, x: left, y: cursor, w: chunkWidth, size: para.size, bold: para.bold, page: pages.length });
        cursor -= para.size * 0.2;
      });
    }
    return cursor - para.size * 0.35;
  };
  for (const block of blocks) {
    if (block.type === "p") {
      y = place(block, M, W - 2 * M, y);
    } else {
      const width = (W - 2 * M) / block.cells.length;
      const startPage = pages.length;
      let lowest = y;
      block.cells.forEach((cell, n) => {
        let top = y;
        for (const para of cell) top = place(para, M + n * width + (n ? 6 : 0), width - 12, top);
        if (pages.length === startPage) lowest = Math.min(lowest, top);
        else lowest = top;
      });
      y = lowest;
    }
  }
  return pages.filter((p) => p.items.length);
}

export async function readDocx(data) {
  const zip = unzip(data);
  const documentXml = await zip.text("word/document.xml");
  if (!documentXml) throw new Error("not a Word document");
  const { styles, base } = readStyles(await zip.text("word/styles.xml"));
  const body = findAll(parseXml(documentXml), "w:body")[0];
  const headerNames = zip.names.filter((n) => /^word\/header\d*\.xml$/.test(n)).sort();
  const header = [];
  for (const name of headerNames) header.push(...blocksOf(findAll(parseXml(await zip.text(name)), "w:hdr")[0] || { children: [] }, styles, base).blocks);
  const { blocks, boxes } = blocksOf(body, styles, base);
  const headerText = header.map((b) => (b.type === "p" ? b.text : b.cells.flat().map((p) => p.text).join(" "))).join(" ").trim();
  const pages = layoutBlocks([...header.filter((b) => b.type !== "p" || b.text.trim()), ...blocks]);
  const app = await zip.text("docProps/app.xml");
  const statedPages = Number((app || "").match(/<Pages>(\d+)<\/Pages>/)?.[1]) || 0;
  const comments = await zip.text("word/comments.xml");
  return {
    pages,
    format: "docx",
    meta: {
      statedPages,
      headerText,
      textBoxes: boxes,
      tracked: /<w:(ins|del)\b/.test(documentXml),
      comments: comments ? (comments.match(/<w:comment\b/g) || []).length : 0,
      pictures: zip.names.filter((n) => /^word\/media\//.test(n)).length,
    },
  };
}

function gutterOf(items) {
  if (items.length < 20) return null;
  const left = Math.min(...items.map((i) => i.x));
  const right = Math.max(...items.map((i) => i.x + (i.w || 0)));
  const width = right - left;
  const total = items.reduce((sum, i) => sum + i.text.length, 0);
  let best = null;
  for (let step = 1; step < 40; step++) {
    const cut = left + width * (0.15 + (0.7 * step) / 40);
    const crossing = items.filter((i) => i.x < cut && i.x + (i.w || 0) > cut);
    const bounds = [Infinity, ...[...new Set(crossing.map((i) => i.y))].sort((a, b) => b - a), -Infinity];
    const regions = bounds.slice(0, -1).map((top, k) => ({ hi: top - 0.5, lo: bounds[k + 1] + 0.5 }));
    for (const region of regions) {
      const inside = items.filter((i) => i.y > region.lo && i.y < region.hi);
      if (inside.length < 6) continue;
      const leftRows = new Set(inside.filter((i) => i.x < cut).map((i) => Math.round(i.y))).size;
      const rightRows = new Set(inside.filter((i) => i.x >= cut).map((i) => Math.round(i.y))).size;
      if (leftRows < 2 || rightRows < 2) continue;
      const starts = {};
      for (const i of inside.filter((i) => i.x >= cut)) starts[Math.round(i.y)] = Math.min(starts[Math.round(i.y)] ?? Infinity, i.x);
      const edges = Object.values(starts);
      const edge = Math.min(...edges);
      if (edges.filter((x) => x - edge < 18).length / edges.length < 0.6) continue;
      const chars = inside.reduce((sum, i) => sum + i.text.length, 0);
      const before = inside.filter((i) => i.x < cut).reduce((sum, i) => sum + i.text.length, 0);
      const share = Math.min(before, chars - before) / chars;
      const coverage = chars / total;
      const weight = share * coverage;
      if (share >= 0.2 && coverage >= 0.08 && (!best || weight > best.weight)) best = { cut, lo: region.lo, hi: region.hi, weight, coverage };
    }
  }
  return best;
}

function smallCapsOf(parts) {
  for (let n = 1; n < parts.length; n++) {
    const prev = parts[n - 1];
    const part = parts[n];
    const gap = part.x - (prev.x + (prev.w || 0));
    const ratio = Math.max(prev.size, part.size) / Math.min(prev.size, part.size);
    if (gap < Math.min(prev.size, part.size) * 0.12 && ratio > 1.15 && /[A-Za-z]$/.test(prev.text) && /^[A-Za-z]/.test(part.text)) return true;
  }
  return false;
}

function joinParts(parts) {
  let text = "";
  let prev = null;
  for (const part of parts) {
    const piece = part.text.trim();
    if (!piece) continue;
    if (prev) {
      const gap = part.x - (prev.x + (prev.w || 0));
      const size = Math.min(prev.size, part.size);
      text += gap > size * 1.2 ? "  " : gap > size * 0.12 || /\s$/.test(prev.text) || /^\s/.test(part.text) ? " " : "";
    }
    text += piece;
    prev = part;
  }
  return text.replace(/ {3,}/g, "  ").trim();
}

export function buildLines(pages) {
  const lines = [];
  const columns = [];
  for (const { num, items } of pages) {
    const text = items.filter((i) => !isDate(i.text));
    const gutter = gutterOf(text);
    if (gutter && gutter.coverage >= 0.35) columns.push(num);
    const bandOf = (item) => (!gutter ? 0 : item.y >= gutter.hi ? 0 : item.y <= gutter.lo ? 2 : 1);
    const colOf = (item) => (gutter && bandOf(item) === 1 && item.x >= gutter.cut ? 1 : 0);
    const placed = text.map((item) => ({ ...item, band: bandOf(item), col: colOf(item) }));
    for (const item of items.filter((i) => isDate(i.text))) {
      const left = placed
        .filter((p) => p.x < item.x && Math.abs(p.y - item.y) < Math.max(p.size, item.size) * 0.5)
        .sort((a, b) => b.x - a.x)[0];
      placed.push({ ...item, band: left ? left.band : bandOf(item), col: left ? left.col : colOf(item) });
    }
    const inBand = placed.filter((i) => i.band === 1);
    const bottoms = [0, 1].map((col) => Math.min(...inBand.filter((i) => i.col === col).map((i) => i.y)));
    for (const col of [0, 1]) {
      const tail = inBand.filter((i) => i.col === col && i.y < bottoms[1 - col] - i.size);
      if (tail.length && new Set(tail.map((i) => Math.round(i.y))).size === 1) tail.forEach((i) => { i.band = 2; i.col = 0; });
    }
    placed.sort((a, b) => a.band - b.band || a.col - b.col || b.y - a.y || a.x - b.x);
    const pageLines = [];
    for (const item of placed) {
      const last = pageLines[pageLines.length - 1];
      if (last && last.band === item.band && last.col === item.col && Math.abs(last.y - item.y) < Math.max(item.size, last.size) * 0.5) {
        last.parts.push(item);
        last.size = Math.max(last.size, item.size);
      } else pageLines.push({ band: item.band, col: item.col, y: item.y, size: item.size, parts: [item] });
    }
    const segments = [];
    for (const line of pageLines) {
      const parts = line.parts.sort((a, b) => a.x - b.x);
      let current = [parts[0]];
      for (const part of parts.slice(1)) {
        const prev = current[current.length - 1];
        const gap = part.x - (prev.x + (prev.w || 0));
        const big = Math.max(prev.size, part.size);
        const small = Math.min(prev.size, part.size);
        const label = joinParts(current);
        const inline = gap > small * 1.2 && label === label.toUpperCase() && headingOf(label);
        if ((gap > small * 2 && big / small > 1.4) || inline) {
          if (inline) current.inline = true;
          segments.push(current);
          current = [part];
        } else current.push(part);
      }
      segments.push(current);
    }
    for (const parts of segments) {
      const text = joinParts(parts);
      if (!text) continue;
      lines.push({
        id: lines.length,
        page: num,
        col: parts[0].col + parts[0].band * 2,
        text,
        inline: Boolean(parts.inline),
        smallCaps: smallCapsOf(parts),
        size: Math.max(...parts.map((p) => p.size)),
        bold: parts.filter((p) => p.bold).reduce((n, p) => n + p.text.length, 0) >= parts.reduce((n, p) => n + p.text.length, 0) / 2,
        box: {
          x0: Math.min(...parts.map((p) => p.x)),
          x1: Math.max(...parts.map((p) => p.x + (p.w || 0))),
          y0: Math.min(...parts.map((p) => p.y - p.size * 0.25)),
          y1: Math.max(...parts.map((p) => p.y + p.size * 0.85)),
        },
      });
    }
  }
  return { lines, columns };
}

const COMPACT = HEADINGS.map(([key, label, pattern]) => [key, label, new RegExp(pattern.source.replace(/ /g, ""))]);

function exactHeading(clean, compact = false) {
  for (const [key, label, pattern] of compact ? COMPACT : HEADINGS) if (pattern.test(clean)) return { key, label };
  return null;
}

export function headingOf(text) {
  const clean = text.replace(/[:|•_]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  const parts = clean.split(" ");
  if (!clean) return null;
  if (parts.length >= 4 && parts.every((p) => p.length <= 2)) {
    const squeezed = parts.join("");
    const whole = exactHeading(squeezed, true);
    if (whole) return { ...whole, spaced: true };
    for (let k = 3; k < squeezed.length - 2; k++) {
      const first = exactHeading(squeezed.slice(0, k), true);
      if (first && exactHeading(squeezed.slice(k), true)) return { ...first, spaced: true };
    }
    return null;
  }
  if (parts.length > 6) return null;
  const whole = exactHeading(clean);
  if (whole) return whole;
  for (let k = 1; k < parts.length; k++) {
    const first = exactHeading(parts.slice(0, k).join(" "));
    if (first && exactHeading(parts.slice(k).join(" "))) return first;
  }
  return null;
}

export function findSections(lines) {
  const body = median(lines.map((l) => l.size));
  const sections = [{ key: "top", label: "Top of the CV", heading: null, lines: [] }];
  const unknown = [];
  let seenHeading = false;
  for (const line of lines) {
    const heading = headingOf(line.text);
    if (heading) {
      seenHeading = true;
      sections.push({ ...heading, heading: line, lines: [] });
      continue;
    }
    const letters = line.text.replace(/[^A-Za-z]/g, "");
    if (seenHeading && letters.length >= 4 && letters === letters.toUpperCase() && words(line.text) <= 3 && !/\d|@/.test(line.text) && line.size > body * 1.08) {
      unknown.push(line);
      sections.push({ key: "unknown", label: line.text, heading: line, lines: [] });
      continue;
    }
    sections[sections.length - 1].lines.push(line);
  }
  const byKey = {};
  for (const section of sections) {
    if (!byKey[section.key]) byKey[section.key] = { ...section, lines: [...section.lines], parts: [section] };
    else {
      byKey[section.key].lines.push(...section.lines);
      byKey[section.key].parts.push(section);
    }
  }
  return { sections, byKey, unknown, body };
}

function nameCandidates(top, body) {
  const largest = Math.max(...top.map((l) => l.size));
  return top.slice(0, 8).filter((line) => /[A-Za-z]{2}/.test(line.text)).map((line, index) => {
    const reasons = [];
    let score = 0;
    const n = words(line.text);
    const add = (points, why) => {
      score += points;
      reasons.push({ points, why });
    };
    if (line.size === largest) add(4, "biggest text at the top");
    else if (line.size > body * 1.2) add(2, "larger than the body text");
    if (line.bold) add(2, "bold");
    if (n >= 2 && n <= 4) add(2, `${n} words, like a name`);
    if (/^[A-Za-z][A-Za-z.'’\s-]+$/.test(line.text)) add(2, "letters only");
    if (index === 0) add(1, "first line");
    if (/[@\d]/.test(line.text)) add(-6, "has digits or @");
    if (TITLE.test(line.text) || ORG.test(line.text)) add(-3, "reads like a job title or organisation");
    if (n > 5) add(-3, "too many words");
    return { line, score, reasons };
  }).sort((a, b) => b.score - a.score);
}

export function readProfile(sections, lines, places) {
  const top = sections.byKey.top?.lines.length ? sections.byKey.top.lines : lines.slice(0, 10);
  const firstPage = lines.filter((l) => l.page === 1);
  const contactPool = [...top, ...(sections.byKey.personal?.lines || []), ...(sections.byKey.other?.lines || []), ...firstPage];
  const find = (pattern) => contactPool.find((l) => pattern.test(l.text));
  const candidates = nameCandidates(top.length ? top : firstPage, sections.body);
  const name = candidates[0] && candidates[0].score >= 4 ? candidates[0] : null;
  const emailLine = find(EMAIL);
  const phoneLine = find(PHONE);
  const linkLine = contactPool.find((l) => LINK.test(l.text.replace(EMAIL, "")));
  const placeRe = new RegExp(`\\b(${[...places, ...PLACE_EXTRA].map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b|p\\.?\\s?o\\.?\\s?box`, "i");
  const townRe = new RegExp(placeRe.source.replace(/\|p\\.\?.*$/, ""), "i");
  const placeLine = [...top, ...(sections.byKey.personal?.lines || [])].find((l) => placeRe.test(l.text)) || firstPage.slice(0, 12).find((l) => placeRe.test(l.text));
  const phone = phoneLine && phoneLine.text.match(PHONE)[0].trim();
  const digits = phone ? phone.replace(/[^\d+]/g, "") : "";
  const summarySection = sections.byKey.summary;
  const prose = (l) => l !== name?.line && words(l.text) >= 12 && !EMAIL.test(l.text) && !PHONE.test(l.text);
  const headless = !summarySection && top.filter(prose).map((l) => l.text).join(" ");
  const summaryText = summarySection ? summarySection.lines.map((l) => l.text).join(" ") : headless || "";
  return {
    name: name && { text: name.line.text, line: name.line, candidates: candidates.slice(0, 3) },
    email: emailLine && { text: emailLine.text.match(EMAIL)[0], line: emailLine },
    phone: phoneLine && { text: phone, line: phoneLine, kenyan: /^(\+?254|0)(7\d{8}|1\d{8})$/.test(digits), valid: digits.replace("+", "").length >= 9 },
    link: linkLine && { text: linkLine.text.replace(EMAIL, "").match(LINK)[0], line: linkLine },
    place: placeLine && { text: (placeLine.text.match(townRe) || placeLine.text.match(placeRe))[0], line: placeLine },
    summary: summaryText ? { text: summaryText, words: words(summaryText), headed: Boolean(summarySection), lines: summarySection ? summarySection.lines : top.filter(prose) } : null,
  };
}

function monthOf(text, end) {
  const t = text.toLowerCase().trim();
  if (/present|current|now|date/.test(t)) return { open: true, index: null };
  const year = Number((t.match(/(19|20)\d{2}/) || [])[0]);
  if (!year) return null;
  const named = MONTHS.findIndex((m) => t.includes(m));
  const numeric = t.match(/^(\d{1,2})\s*[/.-]/);
  const month = named >= 0 ? named : numeric ? clamp(Number(numeric[1]) - 1, 0, 11) : end ? 11 : 0;
  return { open: false, index: year * 12 + month, precise: named >= 0 || Boolean(numeric), format: named >= 0 ? "month" : numeric ? "numeric" : "year" };
}

export function parseRange(text, today) {
  const match = text.match(DATE_RANGE);
  if (!match) {
    const single = text.match(new RegExp(POINT, "i"));
    const start = single && monthOf(single[0], false);
    const end = single && monthOf(single[0], true);
    return start ? { text: single[0], start: start.index, end: end.index, open: false, single: true, format: start.format } : null;
  }
  const start = monthOf(match[1], false);
  const end = monthOf(match[2], true);
  if (!start || !end) return null;
  const endIndex = end.open ? today : end.index;
  return { text: match[0], start: start.index, end: endIndex, open: end.open, format: start.format };
}

const label = (index) => `${MONTHS[index % 12][0].toUpperCase()}${MONTHS[index % 12].slice(1)} ${Math.floor(index / 12)}`;

export function isActionVerb(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return false;
  if (IRREGULAR.has(w) || VERBS.has(w)) return true;
  const stems = [];
  if (w.endsWith("ied")) stems.push(`${w.slice(0, -3)}y`);
  if (w.endsWith("ies")) stems.push(`${w.slice(0, -3)}y`);
  if (w.endsWith("ed")) stems.push(w.slice(0, -2), w.slice(0, -1), w.slice(0, -3));
  if (w.endsWith("es")) stems.push(w.slice(0, -2));
  if (w.endsWith("s")) stems.push(w.slice(0, -1));
  if (w.endsWith("ing")) stems.push(w.slice(0, -3), `${w.slice(0, -3)}e`, w.slice(0, -4));
  return stems.some((s) => VERBS.has(s));
}

export function judgePoint(text) {
  const clean = text.replace(BULLET, "").trim();
  const first = clean.split(/\s+/)[0] || "";
  const n = words(clean);
  const numeric = clean.replace(DATE_ANY, "").replace(PHONE, "");
  const weak = clean.match(WEAK);
  const marks = {
    verb: isActionVerb(first),
    number: /\d/.test(numeric) || /\b(dozens?|hundreds?|thousands?|millions?|doubled?|tripled?|halved?)\b/i.test(clean),
    weak: weak ? weak[0] : null,
    firstPerson: FIRST_PERSON.test(clean),
    long: n > 35,
    short: n < 4,
  };
  return { text: clean, words: n, firstWord: first, marks, strong: marks.verb && marks.number && !marks.weak && !marks.firstPerson };
}

function entriesOf(lines) {
  const entries = [];
  let current = null;
  const open = () => {
    current = { head: [], points: [], paragraph: [] };
    entries.push(current);
  };
  for (const line of lines) {
    const bullet = BULLET.test(line.text);
    const last = current && current.points[current.points.length - 1];
    if (bullet) {
      if (!current) open();
      current.points.push({ text: line.text.replace(BULLET, "").trim(), lines: [line] });
    } else if (last && !DATE_RANGE.test(line.text) && (/^[a-z(]/.test(line.text) || (line.box.x0 > last.lines[0].box.x0 + 2 && !/[.!]$/.test(last.text)))) {
      last.text = `${last.text} ${line.text}`;
      last.lines.push(line);
    } else if (current && current.head.some((l) => !isDate(l.text)) && !DATE_RANGE.test(line.text) && words(line.text) >= 3 && (words(line.text) >= 8 || !(TITLE.test(line.text) || ORG.test(line.text))) && line.box.x0 > Math.min(...current.head.filter((l) => !isDate(l.text)).map((l) => l.box.x0)) + 2.5) {
      if (last && last.indented && !/[.;!?)]$/.test(last.text)) {
        last.text = `${last.text} ${line.text}`;
        last.lines.push(line);
      } else current.points.push({ text: line.text, lines: [line], indented: true });
    } else if (current && current.head.length && !DATE_RANGE.test(line.text) && (words(line.text) >= 12 || (words(line.text) >= 5 && /\.$/.test(line.text) && current.head.some((l) => DATE_RANGE.test(l.text))))) {
      current.paragraph.push(line);
    } else {
      const dated = DATE_RANGE.test(line.text) && current && current.head.some((l) => DATE_RANGE.test(l.text));
      if (!current || current.points.length || current.paragraph.length || dated) open();
      current.head.push(line);
    }
  }
  for (const entry of entries) {
    if (!entry.points.length && entry.paragraph.length) {
      const text = entry.paragraph.map((l) => l.text).join(" ");
      entry.points = text.split(/(?<=[.;])\s+(?=[A-Z])/).filter((s) => words(s) >= 3).map((s) => ({ text: s.trim(), lines: entry.paragraph }));
      entry.paragraphStyle = true;
    }
  }
  return entries;
}

export function readJobs(section, today, places) {
  if (!section) return [];
  const placeRe = new RegExp(`^(${[...places, ...PLACE_EXTRA].join("|")})(,\\s*\\w+)?$`, "i");
  return entriesOf(section.lines).filter((e) => e.head.length || e.points.length).map((entry) => {
    const headText = entry.head.map((l) => l.text).join(" | ");
    const range = parseRange(headText, today);
    const pieces = entry.head
      .flatMap((l) => l.text.split(/\s+[|·•,–—-]\s+|\s{2,}|\s+at\s+(?=[A-Z])/).map((t) => ({ t: t.replace(DATE_RANGE, "").replace(/[|,–—-]\s*$/, "").trim(), line: l })))
      .filter((p) => p.t && !isDate(p.t));
    const place = pieces.find((p) => placeRe.test(p.t));
    const rest = pieces.filter((p) => p !== place);
    const title = rest.find((p) => TITLE.test(p.t) && !ORG.test(p.t)) || rest.find((p) => TITLE.test(p.t));
    const org = rest.find((p) => p !== title && ORG.test(p.t)) || rest.find((p) => p !== title);
    return {
      title: title ? title.t : rest[0] && rest[0] !== org ? rest[0].t : "",
      org: org ? org.t : "",
      place: place ? place.t : "",
      range,
      head: entry.head,
      paragraphStyle: Boolean(entry.paragraphStyle),
      points: entry.points.map((p) => ({ ...judgePoint(p.text), lines: p.lines })),
    };
  });
}

export function readEducation(section) {
  if (!section) return [];
  return entriesOf(section.lines).map((entry) => {
    const all = [...entry.head, ...entry.points.flatMap((p) => p.lines)];
    const text = all.map((l) => l.text).join(" | ");
    const pieces = all.flatMap((l) => l.text.replace(DATE_RANGE, "").split(/\s+[|·•–—-]\s+|\s{2,}/)).map((t) => t.replace(/^[,\s]+|[,\s]+$/g, "")).filter((t) => t && !isDate(t));
    const school = pieces.find((t) => SCHOOL.test(t) && !QUALIFICATION.test(t)) || pieces.find((t) => SCHOOL.test(t));
    const qualification = pieces.find((t) => t !== school && QUALIFICATION.test(t)) || pieces.find((t) => QUALIFICATION.test(t));
    const years = text.match(DATE_ANY) || [];
    return { school: school || "", qualification: qualification || "", date: years.slice(0, 2).join(" to "), lines: all };
  }).filter((e) => e.school || e.qualification);
}

export function readSkills(section) {
  if (!section) return [];
  return section.lines
    .flatMap((line) => line.text.replace(BULLET, "").split(/\s*[,•|;·]\s*|\s{2,}/).map((text) => ({ text: text.trim(), line })))
    .filter((s) => s.text.length > 1 && words(s.text) <= 6);
}

function check(category, id, label, max, earned, detail, fix, refs = []) {
  const got = Math.round(clamp(earned, 0, max) * 2) / 2;
  return { category, id, label, max, earned: got, status: got >= max ? "pass" : got > 0 ? "part" : "fail", detail, fix, refs };
}

const quote = (text, limit = 90) => (text.length > limit ? `${text.slice(0, limit - 1)}…` : text);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const CATEGORIES = [
  ["contact", "Contact details"],
  ["read", "Readable by recruitment software"],
  ["profile", "Profile"],
  ["work", "Work experience"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["tidy", "Kenyan CV basics"],
  ["format", "File format"],
];

export function analyse(pages, places = [], today = 0, format = "pdf", meta = {}) {
  const { lines, columns } = buildLines(pages);
  const allText = lines.map((l) => l.text).join("\n");
  const total = words(allText);
  const stats = { format, pages: meta.statedPages || pages.length, words: total, lines: lines.length, columns: columns.length, images: pages.reduce((n, p) => n + p.images, 0) };
  if (total < (format === "pdf" ? 60 : 15)) return { readable: false, score: 0, stats, lines, checks: [], categories: [], sections: { sections: [], byKey: {}, unknown: [] } };

  const sections = findSections(lines);
  const profile = readProfile(sections, lines, places);
  const jobs = (sections.byKey.work?.parts || []).flatMap((part, n) => readJobs(part, today, places).map((job) => ({ ...job, part: n })));
  const education = readEducation(sections.byKey.education);
  const skills = readSkills(sections.byKey.skills);
  const points = jobs.flatMap((j) => j.points);
  const checks = [];
  const add = (...args) => checks.push(check(...args));

  add("contact", "name", "Your name stands out", 3, profile.name ? 3 : 0,
    profile.name ? `We read "${profile.name.text}" as your name: ${profile.name.candidates[0].reasons.filter((r) => r.points > 0).map((r) => r.why).join(", ")}.` : "We couldn't pick out your name at the top.",
    "Put your full name on the first line, in the biggest text on the page.", profile.name ? [profile.name.line.id] : []);
  add("contact", "email", "Email address", 4, profile.email ? 4 : 0,
    profile.email ? `Found ${profile.email.text}.` : "No email address found.",
    "Add your email address at the top. Recruiters can't reply without it.", profile.email ? [profile.email.line.id] : []);
  add("contact", "phone", "Phone number", 4, profile.phone ? (profile.phone.valid ? 4 : 2) : 0,
    profile.phone ? `Found ${profile.phone.text}${profile.phone.kenyan ? ", a Kenyan mobile number" : ""}.` : "No phone number found.",
    profile.phone ? `"${profile.phone.text}" looks incomplete. Write it in full, for example +254 712 345 678.` : "Add a phone number, for example +254 712 345 678. Most Kenyan employers call first.",
    profile.phone ? [profile.phone.line.id] : []);
  add("contact", "place", "Where you live", 2, profile.place ? 2 : 0,
    profile.place ? `Found "${profile.place.text}".` : "We couldn't find your town or county.",
    "Say which town or county you live in. Employers shortlist people who can reach the workplace.", profile.place ? [profile.place.line.id] : []);
  add("contact", "link", "LinkedIn or portfolio link", 2, profile.link ? 2 : 0,
    profile.link ? `Found ${profile.link.text}.` : "No LinkedIn profile or portfolio link.",
    "Add your LinkedIn profile link. Recruiters often look you up before they call.", profile.link ? [profile.link.line.id] : []);

  add("read", "text", "Real text, not a scan", 3, 3, `We read ${plural(total, "word")} on ${plural(stats.pages, "page")}.`, "", []);
  const known = sections.sections.filter((s) => s.heading);
  const spaced = known.filter((s) => s.spaced);
  const inline = known.filter((s) => s.heading.inline);
  const caps = lines.filter((l) => l.smallCaps);
  const problems = [
    spaced.length ? `headings spaced out letter by letter (${spaced.slice(0, 3).map((s) => `"${s.heading.text}"`).join(", ")}), which other systems read as single letters and so can't find your sections` : "",
    inline.length ? `headings on the same line as your content (${inline.slice(0, 3).map((s) => `"${s.heading.text}"`).join(", ")}), which other systems read as part of the first entry` : "",
    caps.length ? `words in small capitals that other systems split apart, as in "${quote(caps[0].text, 40)}"` : "",
  ].filter(Boolean);
  add("read", "clean", "Readable by other recruitment systems too", 3, spaced.length || inline.length ? 0 : caps.length ? 1.5 : 3,
    problems.length ? `We could read your CV, but many recruitment systems can't. We found ${problems.join("; and ")}.` : "Your headings and words come through cleanly for other recruitment systems too.",
    [spaced.length ? "Type headings in normal capitals with no extra spacing between the letters." : "", inline.length ? "Put each heading on its own line above its section." : "", caps.length ? "Use real capital letters instead of small caps." : ""].filter(Boolean).join(" "),
    [...spaced, ...inline].map((s) => s.heading.id).concat(caps.map((l) => l.id)));
  add("read", "headings", "Standard section headings", 4, spaced.length ? 0 : sections.unknown.length ? 2 : known.length >= 3 ? 4 : known.length ? 2 : 0,
    spaced.length ? `We recognised your headings, but they are spaced out letter by letter, so most recruitment systems won't: ${spaced.map((s) => `"${s.heading.text}"`).join(", ")}.` : sections.unknown.length ? `We found ${plural(sections.unknown.length, "heading")} we couldn't place: ${sections.unknown.map((l) => `"${l.text}"`).join(", ")}.` : `We recognised ${plural(known.length, "heading")}: ${known.map((s) => s.heading.text).join(", ")}.`,
    spaced.length ? "Type each heading in normal capitals, for example EXPERIENCE, with no character spacing." : sections.unknown.length ? `Rename ${sections.unknown.map((l) => `"${l.text}"`).join(", ")} to standard headings such as Work experience, Education or Skills. Recruitment software only knows the usual names.` : "Use standard headings: Profile, Work experience, Education, Skills, Referees.",
    spaced.length ? spaced.map((s) => s.heading.id) : sections.unknown.length ? sections.unknown.map((l) => l.id) : known.map((s) => s.heading.id));
  const garbled = lines.filter((l) => (l.text.replace(BULLET, "").match(GARBLED) || []).length);
  add("read", "chars", "Every character readable", 3, garbled.length ? (garbled.length <= 2 ? 1.5 : 0) : 3,
    garbled.length ? `${plural(garbled.length, "line")} contain symbols we couldn't read, often icons or a decorative font: "${quote(garbled[0].text, 60)}".` : "Every character came through cleanly.",
    "Replace icons and special fonts with plain words such as Email: and Phone:. Recruitment software can't read icons.", garbled.map((l) => l.id));
  add("read", "columns", "One column", 3, columns.length ? 1 : 3,
    columns.length ? `Your CV has two columns on ${plural(columns.length, "page")}. We read each column in turn, but many recruitment systems read straight across and mix them up.` : "Your CV reads top to bottom in one column.",
    "Use a single column for online applications. Keep the two-column design for printed copies.", []);
  const lengthOk = stats.pages <= 2 && total >= 180 && total <= 1100;
  add("read", "length", "Length", 4, lengthOk ? 4 : stats.pages <= 3 && total >= 150 ? 2 : 0,
    `${plural(stats.pages, "page")}, ${plural(total, "word")}.`,
    stats.pages > 2 || total > 1100 ? `Cut it to two pages. Drop duties that don't help with the job you want and summarise jobs older than ten years in a line each.` : "Your CV is thin. Add what you achieved in each role, your skills and your training.", []);

  const summary = profile.summary;
  add("profile", "summary", "A short profile at the top", 8, !summary ? 0 : (summary.words >= 25 && summary.words <= 120 ? 6 : 3) + (summary.headed ? 2 : 0),
    !summary ? "No profile found." : `${summary.headed ? "Your profile" : "Your opening paragraph (no heading)"} is ${plural(summary.words, "word")}.`,
    !summary ? "Start with a short profile under the heading Profile: two or three lines on who you are, your experience and what you are best at."
      : summary.words > 120 ? "Cut your profile to three or four lines. Recruiters skim it in seconds."
      : summary.words < 25 ? "Give your profile two or three full sentences about your experience and strengths."
      : "Put your profile under a heading such as Profile, so recruitment software files it correctly.",
    summary ? summary.lines.map((l) => l.id) : []);

  const work = sections.byKey.work;
  add("work", "found", "Work experience section", 5, work && jobs.length ? 5 : work ? 2 : 0,
    work ? `Under "${work.heading.text}" we found ${plural(jobs.length, "role")}${jobs.length ? `: ${jobs.map((j) => j.title || j.org || "untitled").join("; ")}` : ""}.` : "No work experience section found.",
    work ? "Start each role with a line for the job title and employer, then the dates." : "Add a section headed Work experience. Attachments, internships and volunteering count.",
    work ? [work.heading.id, ...jobs.flatMap((j) => j.head.map((l) => l.id))] : []);
  if (jobs.length) {
    const dated = jobs.filter((j) => j.range);
    add("work", "dates", "Dates on every role", 5, (5 * dated.length) / jobs.length,
      dated.length === jobs.length ? `All ${plural(jobs.length, "role")} have start and end dates.` : `${plural(jobs.length - dated.length, "role")} without dates: ${jobs.filter((j) => !j.range).map((j) => j.title || j.org || "untitled").join("; ")}.`,
      "Give every role a start and end date with the month, for example Jan 2022 to Present.",
      jobs.filter((j) => !j.range).flatMap((j) => j.head.map((l) => l.id)));
    let ordered = true;
    for (let i = 1; i < dated.length; i++) if (dated[i].part === dated[i - 1].part && dated[i].range.start > dated[i - 1].range.start) ordered = false;
    add("work", "order", "Most recent role first", 3, dated.length < 2 || ordered ? 3 : 0,
      dated.length < 2 ? "Only one dated role, so order doesn't matter." : ordered ? "Your roles run from newest to oldest." : "Your roles aren't in date order.",
      "List roles newest first. Recruiters read the top one as your current job.", dated.map((j) => j.head[0].id));
    const gaps = [];
    const sorted = [...dated].sort((a, b) => b.range.start - a.range.start);
    for (let i = 1; i < sorted.length; i++) {
      const gap = sorted[i - 1].range.start - sorted[i].range.end - 1;
      if (gap > 6) gaps.push({ from: sorted[i].range.end + 1, to: sorted[i - 1].range.start - 1, months: gap, job: sorted[i - 1] });
    }
    add("work", "gaps", "No unexplained gaps", 3, gaps.length ? (gaps.length === 1 ? 1.5 : 0) : 3,
      gaps.length ? gaps.map((g) => `${g.months} months between ${label(g.from)} and ${label(g.to)}`).join("; ") + "." : dated.length >= 2 ? "No gaps longer than six months between roles." : "Not enough dated roles to check for gaps.",
      "Explain gaps longer than six months in a line, for example study, family care or freelance work. An unexplained gap makes recruiters guess.",
      gaps.map((g) => g.job.head[0].id));
    const listed = jobs.filter((j) => j.points.length && !j.paragraphStyle).length;
    add("work", "bullets", "Achievements as bullet points", 4, (4 * listed) / jobs.length,
      `${listed} of ${plural(jobs.length, "role")} list achievements as bullet points.${jobs.some((j) => j.paragraphStyle) ? " The rest are written as paragraphs." : ""}`,
      "Under each role, list 3 to 5 short bullet points instead of a paragraph. They are faster to read and easier for software to parse.",
      jobs.filter((j) => !j.points.length || j.paragraphStyle).flatMap((j) => j.head.map((l) => l.id)));
  }
  if (points.length) {
    const verbs = points.filter((p) => p.marks.verb);
    const numbers = points.filter((p) => p.marks.number);
    const weak = points.filter((p) => p.marks.weak || p.marks.firstPerson);
    const verbShare = verbs.length / points.length;
    const numberShare = numbers.length / points.length;
    add("work", "verbs", "Points start with an action verb", 6, 6 * clamp(verbShare / 0.7, 0, 1),
      `${verbs.length} of ${plural(points.length, "point")} start with an action verb${verbs.length ? `, such as "${verbs[0].firstWord}"` : ""}.`,
      `Start each point with a strong verb: led, built, cut, trained, sold, improved. ${points.length - verbs.length} of yours don't, for example "${quote(points.find((p) => !p.marks.verb)?.text || "", 60)}".`,
      points.filter((p) => !p.marks.verb).flatMap((p) => p.lines.map((l) => l.id)));
    add("work", "numbers", "Results backed by numbers", 6, 6 * clamp(numberShare / 0.4, 0, 1),
      `${numbers.length} of ${plural(points.length, "point")} include a number.`,
      "Add numbers that prove your results: patients a shift, customers a day, sales in KES, targets hit, people trained. \"Served 40 customers a day\" beats \"served customers\".",
      points.filter((p) => !p.marks.number).flatMap((p) => p.lines.map((l) => l.id)));
    add("work", "weak", "No weak or first-person phrasing", 3, weak.length === 0 ? 3 : weak.length <= 2 ? 1.5 : 0,
      weak.length ? `${plural(weak.length, "point")} use weak phrasing: ${[...new Set(weak.map((p) => p.marks.weak ? `"${p.marks.weak.toLowerCase()}"` : '"I" or "my"'))].join(", ")}.` : "No \"responsible for\", \"duties included\" or \"I\" in your points.",
      "Replace \"responsible for\" and \"duties included\" with what you did and what changed, and drop \"I\" and \"my\".",
      weak.flatMap((p) => p.lines.map((l) => l.id)));
  } else if (jobs.length) {
    add("work", "verbs", "Points start with an action verb", 6, 0, "We found no achievement points under your roles.", "Under each role, add 3 to 5 points that start with an action verb.", []);
    add("work", "numbers", "Results backed by numbers", 6, 0, "No points to check for numbers.", "Add points with numbers that prove your results.", []);
    add("work", "weak", "No weak or first-person phrasing", 3, 0, "No points to check.", "Add achievement points under each role.", []);
  }
  for (const id of ["dates", "order", "gaps", "bullets", "verbs", "numbers", "weak"]) {
    if (!checks.find((c) => c.id === id)) {
      const max = { dates: 5, order: 3, gaps: 3, bullets: 4, verbs: 6, numbers: 6, weak: 3 }[id];
      add("work", id, { dates: "Dates on every role", order: "Most recent role first", gaps: "No unexplained gaps", bullets: "Achievements as bullet points", verbs: "Points start with an action verb", numbers: "Results backed by numbers", weak: "No weak or first-person phrasing" }[id], max, 0, "No roles to check.", "Add your work experience, including attachments, internships and volunteering.", []);
    }
  }

  const edu = sections.byKey.education;
  add("education", "section", "Education section", 4, edu ? 4 : 0,
    edu ? `Under "${edu.heading.text}" we found ${plural(education.length, "entry", "entries")}.` : "No education section found.",
    "Add a section headed Education with your highest qualifications first.", edu ? [edu.heading.id] : []);
  const qualified = education.filter((e) => e.qualification);
  add("education", "qualification", "Qualifications named", 3, education.length ? (3 * qualified.length) / education.length : 0,
    qualified.length ? `Qualifications: ${qualified.map((e) => quote(e.qualification, 50)).join("; ")}.` : "We couldn't find a named qualification, such as a degree, diploma, certificate or KCSE.",
    "Name each qualification in full, for example Diploma in Clinical Medicine, or KCSE, mean grade B.", education.flatMap((e) => e.lines.map((l) => l.id)));
  const complete = education.filter((e) => e.school && e.date);
  add("education", "where", "Where and when you studied", 3, education.length ? (3 * complete.length) / education.length : 0,
    education.length ? `${complete.length} of ${plural(education.length, "entry", "entries")} name the institution and the years.` : "No education entries to check.",
    "Give the institution and the years for each qualification, for example Kenya Medical Training College, 2017 to 2020.", education.filter((e) => !(e.school && e.date)).flatMap((e) => e.lines.map((l) => l.id)));

  const generic = skills.filter((s) => GENERIC_SKILL.test(s.text));
  const specific = skills.length - generic.length;
  add("skills", "count", "At least five skills", 5, sections.byKey.skills ? clamp(skills.length, 0, 5) : 0,
    sections.byKey.skills ? `We found ${plural(skills.length, "skill")}${skills.length ? `: ${skills.slice(0, 8).map((s) => s.text).join(", ")}${skills.length > 8 ? ", …" : ""}` : ""}.` : "No skills section found.",
    sections.byKey.skills ? "List at least five skills, using the words job adverts in your field use." : "Add a section headed Skills with at least five skills from adverts in your field. Recruitment software matches on these words.",
    sections.byKey.skills ? [sections.byKey.skills.heading.id] : []);
  add("skills", "specific", "Specific, not generic", 2, !skills.length ? 0 : generic.length / skills.length > 0.5 ? 0 : generic.length / skills.length > 0.25 ? 1 : 2,
    skills.length ? `${specific} specific and ${generic.length} generic${generic.length ? ` (${generic.slice(0, 4).map((s) => s.text).join(", ")})` : ""}.` : "No skills to check.",
    "Swap generic skills like \"hardworking\" and \"team player\" for real ones: tools, systems, procedures, licences and languages. Show the soft skills in your achievements instead.",
    generic.map((s) => s.line.id));

  const personal = lines.filter((l) => PERSONAL.test(l.text));
  add("tidy", "personal", "No personal details employers don't need", 3, personal.length ? 0 : 3,
    personal.length ? `Found ${personal.map((l) => `"${quote(l.text, 40)}"`).join(", ")}.` : "No ID number, date of birth, marital status or religion.",
    "Remove your ID number, date of birth, marital status and religion. Employers don't need them before an offer, and they invite bias.",
    personal.map((l) => l.id));
  const refs = sections.byKey.referees;
  const refContacts = refs ? refs.lines.filter((l) => EMAIL.test(l.text) || PHONE.test(l.text)).length : 0;
  const onRequest = refs && refs.lines.some((l) => /on request|upon request/i.test(l.text));
  add("tidy", "referees", "Referees", 2, refs ? (refContacts || onRequest ? 2 : 1) : 0,
    refs ? (refContacts ? `${plural(refContacts, "referee contact")} given.` : onRequest ? "Referees available on request." : "Referees listed without a phone number or email.") : "No referees section.",
    refs ? "Give each referee's phone number or email, so the employer can reach them quickly." : "Add two or three referees with their title, phone number and email. Most Kenyan employers ask for them.",
    refs ? [refs.heading.id] : []);

  if (format === "docx") {
    const leftovers = [meta.tracked ? "tracked changes" : "", meta.comments ? `${plural(meta.comments, "comment")}` : ""].filter(Boolean);
    const hidden = [meta.textBoxes ? `${plural(meta.textBoxes, "text box", "text boxes")}` : "", meta.headerText ? "details in the page header" : ""].filter(Boolean);
    const penalty = 15 + (leftovers.length ? 5 : 0);
    checks.push({
      category: "format", id: "word", label: "Sent as a Word file, not a PDF", max: 0, earned: -penalty, status: "fail", refs: [],
      detail: `This is a .docx file. Word files look different on the recruiter's computer: fonts swap, lines move and pages break in new places. Anyone who opens it can edit it, and many employers ask for PDF.${leftovers.length ? ` It also still has ${leftovers.join(" and ")} that the recruiter can see.` : ""}${hidden.length ? ` We found ${hidden.join(" and ")}, which many recruitment systems skip.` : ""} The preview on the left is our layout of your file, so the page breaks may differ from yours.`,
      fix: `In Word, use File, Save as, PDF, and send the PDF.${leftovers.length ? " Accept or reject all tracked changes and delete comments first." : ""}${meta.headerText ? " Move your contact details from the page header into the body." : ""}`,
    });
  }
  const categories = CATEGORIES.map(([key, name]) => {
    const own = checks.filter((c) => c.category === key);
    return { key, name, earned: own.reduce((n, c) => n + c.earned, 0), max: own.reduce((n, c) => n + c.max, 0), count: own.length };
  }).filter((c) => c.count);
  const score = Math.max(0, Math.round(checks.reduce((n, c) => n + c.earned, 0)));
  return { readable: true, score, stats, lines, sections, profile, jobs, education, skills, checks, categories };
}
