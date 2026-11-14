const token = "[!#$%&'*+.^_`|~0-9a-z-]+";
const mediaRange = new RegExp(`^(${token})/(${token})$`, "i");
const parameter = new RegExp(`^(${token})\\s*=\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|(${token}))$`, "i");
const qualityValue = /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/;

// Delimiters inside quoted parameter values are part of the value.
function splitHeader(value, delimiter) {
  const parts = [];
  let start = 0;
  let quoted = false;

  for (let index = 0; index < value.length; index += 1) {
    const character = value[index];
    if (quoted && character === "\\") {
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (!quoted && character === delimiter) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }

  parts.push(value.slice(start));
  return parts;
}

function parseRange(value) {
  const [typePart, ...parameters] = splitHeader(value, ";");
  const match = mediaRange.exec(typePart.trim().toLowerCase());
  if (!match) return null;
  const [, type, subtype] = match;
  if (type === "*" && subtype !== "*") return null;

  let quality = 1;
  const mediaParameters = new Map();
  for (const [index, entry] of parameters.entries()) {
    const parsed = parameter.exec(entry.trim());
    if (!parsed) return null;
    const [, rawName, quoted, unquoted] = parsed;
    const name = rawName.toLowerCase();
    if (name === "q") {
      if (!qualityValue.test(unquoted ?? "") || index !== parameters.length - 1) {
        return null;
      }
      quality = Number(unquoted);
    } else {
      if (mediaParameters.has(name)) return null;
      mediaParameters.set(name, unquoted ?? quoted.replace(/\\(.)/g, "$1"));
    }
  }

  return { type, subtype, quality, mediaParameters };
}

function preferenceFor(ranges, subtype) {
  let best = { quality: 0, specificity: -1 };
  for (const range of ranges) {
    if (range.type !== "*" && range.type !== "text") continue;
    if (range.subtype !== "*" && range.subtype !== subtype) continue;
    if ([...range.mediaParameters].some(([name, value]) =>
      name !== "charset" || value.toLowerCase() !== "utf-8"
    )) continue;

    const specificity = (range.type === "*" ? 0 : range.subtype === "*" ? 2 : 4)
      + range.mediaParameters.size;
    if (specificity > best.specificity ||
        (specificity === best.specificity && range.quality > best.quality)) {
      best = { quality: range.quality, specificity };
    }
  }
  return best;
}

export function getPagePreferences(accept) {
  if (accept === null) return { htmlAccepted: true, markdownPreferred: false };

  const ranges = splitHeader(accept, ",").map(parseRange).filter(Boolean);
  const html = preferenceFor(ranges, "html");
  const markdown = preferenceFor(ranges, "markdown");

  return {
    htmlAccepted: html.quality > 0,
    markdownPreferred: markdown.quality > 0 && (
      markdown.quality > html.quality ||
      (markdown.quality === html.quality && markdown.specificity > html.specificity)
    ),
  };
}
