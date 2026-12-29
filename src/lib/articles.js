import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "articles");

// Each article is one Markdown file: "key: value" lines between --- marks, then the text
function parse(file) {
  const [, head, body] = readFileSync(path.join(dir, file), "utf8")
    .replace(/\r\n/g, "\n")
    .match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fields = Object.fromEntries(head.split("\n").map((line) => {
    const at = line.indexOf(":");
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  return { ...fields, slug: file.replace(/\.md$/, ""), body: body.trim() };
}

// Newest first
export const articles = readdirSync(dir)
  .filter((file) => file.endsWith(".md"))
  .map(parse)
  .sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
