import assert from "node:assert/strict";
import test from "node:test";
import { getPagePreferences } from "../src/lib/accept.mjs";

const cases = [
  ["missing header", null, true, false],
  ["empty header", "", false, false],
  ["browser", "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", true, false],
  ["wildcard", "*/*", true, false],
  ["text wildcard", "text/*", true, false],
  ["markdown", "text/markdown", false, true],
  ["higher HTML weight", "text/markdown;q=0.4,text/html;q=0.8", true, false],
  ["higher Markdown weight", "text/html;q=0.4,text/markdown;q=0.8", true, true],
  ["equal explicit weights default to HTML", "text/markdown,text/html", true, false],
  ["explicit Markdown beats equally weighted wildcard", "text/markdown,*/*", true, true],
  ["HTML exclusion overrides wildcard", "text/html;q=0,text/*;q=0.8", false, true],
  ["Markdown exclusion overrides wildcard", "text/markdown;q=0,*/*", true, false],
  ["both excluded", "text/html;q=0,text/markdown;q=0,*/*", false, false],
  ["most specific range supplies the weight", "text/markdown;q=0.2,text/*;q=0.9", true, false],
  ["specific parameter exclusion", 'text/markdown;charset="UTF-8";q=0,text/markdown;q=0.9', false, false],
  ["case and quoted parameters", 'TEXT/MARKDOWN;CHARSET="UTF-8";Q=1', false, true],
  ["unknown media parameter", 'text/markdown;variant="unknown; still, one value",text/html;q=0.5', true, false],
  ["unsupported charset", "text/markdown;charset=iso-8859-1", false, false],
  ["unacceptable format", "application/json", false, false],
  ["invalid weights", "text/markdown;q=1.1,text/html;q=0.1234", false, false],
];

for (const [name, accept, htmlAccepted, markdownPreferred] of cases) {
  test(name, () => assert.deepEqual(getPagePreferences(accept), { htmlAccepted, markdownPreferred }));
}
