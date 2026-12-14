import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const chapters = {
  "strategy-creation": "Strategy creation or reuse",
  curation: "Vault curation",
  deposit: "Deposit",
  withdrawal: "Withdrawal through payout",
  "automatic-rebalance": "Automatic rebalancing",
  full: "Full walkthrough",
};
const labels = ["Walkthrough", "Rehearsal", "Recorded execution"];
type Entry = { label: string; sha256: string; bytes: number };
type Catalog = { tag: string | null; videos: Record<string, Entry> };

function readCatalog(path: string): Catalog {
  const data: Catalog = JSON.parse(readFileSync(path, "utf8"));
  assert.deepEqual(Object.keys(data).sort(), ["tag", "videos"]);
  assert(data.videos && typeof data.videos === "object" && !Array.isArray(data.videos));
  const count = Object.keys(data.videos).length;
  if (!count) assert.equal(data.tag, null);
  else assert(typeof data.tag === "string" && /^demo-\d{8}-\d{6}$/.test(data.tag));
  for (const [key, entry] of Object.entries(data.videos)) {
    assert(Object.hasOwn(chapters, key), "Unknown chapter");
    assert.deepEqual(Object.keys(entry).sort(), ["bytes", "label", "sha256"]);
    assert(labels.includes(entry.label));
    assert(typeof entry.sha256 === "string" && /^[0-9a-f]{64}$/.test(entry.sha256));
    assert(Number.isSafeInteger(entry.bytes) && entry.bytes > 0 && entry.bytes < 2 ** 31);
  }
  return data;
}

const catalog = readCatalog("catalog.json");
if (process.argv[2]) {
  const previous = readCatalog(process.argv[2]);
  for (const key of Object.keys(previous.videos)) {
    assert(Object.hasOwn(catalog.videos, key), "Missing existing chapter");
  }
  if (JSON.stringify(catalog.videos) !== JSON.stringify(previous.videos)) {
    assert(catalog.tag !== previous.tag, "Use a new release tag");
  }
}
const repo = "https://github.com/trusslabs/demos";
const rows = Object.entries(chapters).map(([key, title]) => {
  const video = catalog.videos[key];
  if (!video) return `| ${title} | — | No recording yet |`;
  return `| ${title} | ${video.label} | [Download MP4](${repo}/releases/latest/download/${key}.mp4) |`;
});

console.log(`# Truss demos

Product walkthroughs for Truss Partners and Tango Finance.

| Demo | Recording type | Latest video |
| --- | --- | --- |
${rows.join("\n")}

Share a download link above to follow future updates. For a specific recording,
use its version in [release history](${repo}/releases).

Rehearsals show steps without submitting transactions. Recorded executions show
past activity. Amounts and timing can vary.

[File checksums](catalog.json) · [Publishing guide](CONTRIBUTING.md)`);
