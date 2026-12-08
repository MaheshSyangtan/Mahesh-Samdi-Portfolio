// Drops CSS rules for Glisse components this app never renders.
//
// The app uses Button, Glass, Input, Modal, SegmentedControl, Select,
// TabBar, Toolbar and the Spinner Button pulls in internally. Glisse's
// stylesheet also carries Sidebar, Sheet-style menus, Slider, Switch,
// Checkbox, RadioGroup, Stepper, ScrollArea, SearchField, Combobox,
// ContextMenu and Progress rules. Those components are already
// tree-shaken out of the JS; their CSS is not, because it arrives as
// one linked file.
//
// Selector-level filtering, conservative by construction: a selector
// is dropped only when every lg-* class in it belongs to a dropped
// component. Anything mixed, unclassed (theme variables, element
// selectors) or unknown stays. lg-sheet is deliberately NOT dropped:
// Modal reuses lg-sheet-bar/title/action/close classes internally.
//
// Runs on the built stylesheet in dist/assets. The file keeps its
// hashed name; filtering is deterministic, so the name stays stable
// across builds with the same inputs.

import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DROP_PREFIXES = [
  "lg-sidebar",
  "lg-menu",
  "lg-context-menu",
  "lg-combobox",
  "lg-slider",
  "lg-switch",
  "lg-checkbox",
  "lg-radio-group",
  "lg-stepper",
  "lg-scroll-area",
  "lg-search-field",
  "lg-progress",
];

const assetsDir = path.join("dist", "assets");
const cssFiles = (await readdir(assetsDir)).filter((file) => file.endsWith(".css"));
if (cssFiles.length === 0) {
  throw new Error("purge-glisse-css: no built CSS files found in dist/assets");
}

// --- CSS scanner: string/comment aware, recurses into group rules. ---

function scanPrelude(text, start) {
  let i = start;
  let parens = 0;
  let brackets = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      i = end === -1 ? text.length : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      i = skipString(text, i);
      continue;
    }
    if (ch === "(") parens++;
    else if (ch === ")") parens--;
    else if (ch === "[") brackets++;
    else if (ch === "]") brackets--;
    else if (parens === 0 && brackets === 0 && (ch === "{" || ch === ";")) {
      return { end: i, terminator: ch };
    }
    i++;
  }
  return { end: text.length, terminator: "" };
}

function skipString(text, start) {
  const quote = text[start];
  let i = start + 1;
  while (i < text.length) {
    if (text[i] === "\\") {
      i += 2;
      continue;
    }
    if (text[i] === quote) return i + 1;
    i++;
  }
  return text.length;
}

function findBlockEnd(text, openBrace) {
  let depth = 1;
  let i = openBrace + 1;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      i = end === -1 ? text.length : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      i = skipString(text, i);
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  throw new Error("purge-glisse-css: unbalanced braces in built CSS");
}

function splitSelectorList(prelude) {
  const selectors = [];
  let depth = 0;
  let start = 0;
  let i = 0;
  while (i < prelude.length) {
    const ch = prelude[i];
    if (ch === '"' || ch === "'") {
      i = skipString(prelude, i);
      continue;
    }
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    else if (ch === "," && depth === 0) {
      selectors.push(prelude.slice(start, i));
      start = i + 1;
    }
    i++;
  }
  selectors.push(prelude.slice(start));
  return selectors;
}

function isDroppedSelector(selector) {
  const classes = [...selector.matchAll(/\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)/g)].map((m) => m[1]);
  const lgClasses = classes.filter((name) => name.startsWith("lg-"));
  if (lgClasses.length === 0) return false;
  return lgClasses.every((name) =>
    DROP_PREFIXES.some((prefix) => name === prefix || name.startsWith(`${prefix}-`)),
  );
}

const GROUP_RULES = new Set(["@media", "@supports", "@layer", "@container", "@scope"]);

function filterCss(text, stats) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    const { end, terminator } = scanPrelude(text, i);
    const prelude = text.slice(i, end);
    if (terminator === ";") {
      out += prelude + ";";
      i = end + 1;
      continue;
    }
    if (terminator !== "{") {
      out += prelude;
      break;
    }
    const blockEnd = findBlockEnd(text, end);
    const block = text.slice(end + 1, blockEnd);
    const head = prelude.trim();
    const atRule = head.split(/[\s(]/, 1)[0].toLowerCase();
    if (GROUP_RULES.has(atRule)) {
      out += `${prelude}{${filterCss(block, stats)}}`;
    } else if (head.startsWith("@")) {
      out += text.slice(i, blockEnd + 1);
    } else {
      const selectors = splitSelectorList(prelude);
      const kept = selectors.filter((selector) => !isDroppedSelector(selector));
      stats.dropped += selectors.length - kept.length;
      if (kept.length > 0) {
        out += `${kept.join(",")}{${block}}`;
      }
    }
    i = blockEnd + 1;
  }
  return out;
}

const stats = { dropped: 0 };
let purgedAll = "";
let totalBefore = 0;
let totalAfter = 0;
for (const file of cssFiles) {
  const cssPath = path.join(assetsDir, file);
  const original = await readFile(cssPath, "utf8");
  const purged = filterCss(original, stats);
  totalBefore += original.length;
  totalAfter += purged.length;
  purgedAll += purged;
  await writeFile(cssPath, purged);
  console.log(`purge-glisse-css: ${file} ${original.length} -> ${purged.length} bytes`);
}

// Safety net: used-component anchors must survive. If a future Glisse
// renames these, fail the build instead of shipping unstyled UI.
for (const anchor of [
  ".lg-glass",
  ".lg-button",
  ".lg-modal",
  ".lg-tab-bar",
  ".lg-toolbar",
  ".lg-input",
]) {
  if (!purgedAll.includes(anchor)) {
    throw new Error(`purge-glisse-css: required selector ${anchor} missing after purge. Aborting.`);
  }
}

console.log(
  `purge-glisse-css: dropped ${stats.dropped} unused-component selectors, ` +
    `${totalBefore} -> ${totalAfter} bytes total`,
);
