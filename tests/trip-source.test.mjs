// Compile the shared TypeScript resolver into a temporary folder to exercise the
// same catalog logic with Node's built-in test runner. No database is contacted.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { test, after } from "node:test";
const out = mkdtempSync(join(tmpdir(), "ydt-trip-source-"));
after(() => rmSync(out, { recursive: true, force: true }));
execFileSync(process.execPath, [
  fileURLToPath(import.meta.resolve("typescript/bin/tsc")), "--module", "commonjs", "--target", "es2020",
  "--strict", "--skipLibCheck", "--outDir", out, "src/lib/content.ts", "src/lib/trip-source.ts",
]);
const { resolveTripSource, tripSourceFromQuery, tripSourceHref, tripSourceColumns, tripSourceLabel } = (await import(pathToFileURL(join(out, "trip-source.js")).href)).default;

test("destination CTA preselects the catalog state and city", () => {
  const url = new URL(tripSourceHref("destination", "udaipur"), "https://example.test");
  const source = tripSourceFromQuery(url.searchParams);
  assert.deepEqual(source.defaults, { state: "Rajasthan", city: "Udaipur", destination: "", style: "Heritage" });
  assert.deepEqual(tripSourceColumns(source), { source_kind: "destination", source_slug: "udaipur", source_title: "Udaipur" });
});

test("multi-stop itineraries retain the title and don't choose a city", () => {
  const source = tripSourceFromQuery(new URLSearchParams("itinerary=rajasthan-palaces"));
  assert.equal(source.defaults.state, "Rajasthan");
  assert.equal(source.defaults.city, undefined);
  assert.deepEqual(tripSourceColumns(source), { source_kind: "itinerary", source_slug: "rajasthan-palaces", source_title: "Palaces of Rajasthan" });
  assert.equal(tripSourceLabel(source.kind, source.title), "Itinerary: Palaces of Rajasthan");
  assert.equal(resolveTripSource("itinerary", "golden-triangle").defaults.state, "");
});

test("catalog places outside city options use the editable place field", () => {
  const source = resolveTripSource("destination", "leh-ladakh");
  assert.equal(source.defaults.state, "Ladakh");
  assert.equal(source.defaults.city, "");
  assert.equal(source.defaults.destination, "Leh & Ladakh");
});

test("direct, unknown or ambiguous links don't invent a source", () => {
  for (const query of ["", "destination=unknown", "itinerary=unknown", "destination=udaipur&itinerary=rajasthan-palaces", "destination=udaipur&destination=jaipur"]) {
    assert.equal(tripSourceFromQuery(new URLSearchParams(query)), null);
  }
  assert.equal(resolveTripSource("destination", "rajasthan-palaces"), null);
  assert.deepEqual(tripSourceColumns(null), {});
  assert.equal(tripSourceLabel(null, null), "");
});
