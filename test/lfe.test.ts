import { describe, expect, test } from "bun:test";
import { Glob } from "bun";
import Path from "path";
import hljs from "highlight.js";
import hljsDefineLfe from "../src/lfe";

hljs.registerLanguage("lfe", hljsDefineLfe);

// Across all of highlight.js's grammars, leaf scores 7 for every `#(` and dns
// scores highly on any Lisp, so this checks that LFE wins against the
// grammars closest to it.
test("detect", async () => {
  const code = await Bun.file(
    Path.join(__dirname, "detect", "default.txt")
  ).text();
  const actual = hljs.highlightAuto(code, [
    "lfe", "lisp", "scheme", "clojure", "erlang",
  ]).language;
  expect(actual).toBe("lfe");
});

test("no regex lookbehind, so browsers without it can load the grammar", async () => {
  const source = await Bun.file(Path.join(__dirname, "..", "src", "lfe.ts")).text();
  expect(source).not.toMatch(/\(\?<[=!]/);
});

describe("markup", async () => {
  const markupFilePaths = new Glob("test/markup/*.txt").scan(".");
  const toExpectedPath = (path: Path.ParsedPath) =>
    Path.format({ ...path, base: "", ext: ".expected" });

  for await (const filePath of markupFilePaths) {
    const path = Path.parse(filePath);

    test(path.name, async () => {
      const actual = hljs.highlight(await Bun.file(filePath).text(), {
        language: "lfe",
      });
      const expected = await Bun.file(toExpectedPath(path)).text();
      expect(actual.value.trim()).toBe(expected.trim());
    });
  }
});
