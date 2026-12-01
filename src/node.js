import { readFile } from "node:fs/promises";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { analyse, fileKind, readDocx, readPdf } from "./index.js";

const places = JSON.parse(await readFile(new URL("../data/places.json", import.meta.url), "utf8"));

export async function scoreBuffer(bytes, { today = new Date() } = {}) {
  const kind = fileKind(bytes);
  if (kind === "doc") throw new Error("This is an old .doc file. Save it as PDF or .docx first.");
  if (kind !== "pdf" && kind !== "zip") throw new Error("Not a PDF or .docx file.");
  const month = today.getFullYear() * 12 + today.getMonth();
  if (kind === "pdf") {
    const { pages } = await readPdf(pdfjs, new Uint8Array(bytes));
    return analyse(pages, places, month, "pdf", {});
  }
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const { pages, format, meta } = await readDocx(buffer);
  return analyse(pages, places, month, format, meta);
}

export async function scoreFile(path, options) {
  return scoreBuffer(await readFile(path), options);
}
