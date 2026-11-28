# highlightjs-lfe &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/exercism/highlightjs-lfe/blob/main/LICENSE) [![npm version](https://img.shields.io/npm/v/@exercism/highlightjs-lfe.svg?style=flat)](https://www.npmjs.com/package/@exercism/highlightjs-lfe)

This repository contains a highlight.js plugin for [Lisp Flavoured Erlang (LFE)](https://lfe.io/).

## Installation

To install the package, run:

```shell
npm install @exercism/highlightjs-lfe
```

Then register the language under the name `lfe`:

```javascript
import hljs from "highlight.js";
import hljsDefineLfe from "@exercism/highlightjs-lfe";

hljs.registerLanguage("lfe", hljsDefineLfe);
```

The grammar uses no regex lookbehind, so it loads in every browser that highlight.js supports.

## What it highlights

- LFE's special forms and macros (`defun`, `defmodule`, `let`, `case`, `receive`, `lc` and the rest) are keywords.
- Built-in functions and operators (`cons`, `tuple`, `+`, `=:=`, `!`, `self` and others) are built-ins.
- In `(defun name ...)` and `(defmodule name ...)`, the name is highlighted as a definition.
- In `(lists:map f xs)`, the module and the function are highlighted separately.
- Quoted atoms (`'ok`), function references (`#'square/1`), and the atoms in quoted lists, tuples (`#(ok 1)`) and maps (`#M(a 1)`) are symbols. `,x` and `,@x` switch back to code inside a backquote.
- Strings, binary strings (`#"abc"`), triple-quoted strings, characters (`#\a`), numbers in any base (`#b1010`, `#xFF`, `#36rZZ`) and both kinds of comment are covered.

## Tests

To run the tests, run:

```shell
bun test
```

Each file in `test/markup` is some LFE code, and the `.expected` file next to it is the HTML that highlight.js should produce from it.
The `solution-*` files are example solutions from the [Exercism LFE track](https://github.com/exercism/lfe).

To check the grammar against every example solution in a checkout of the LFE track, run:

```shell
bun bin/render-solutions path/to/lfe path/to/output-dir
```

It lists the words given each highlight.js scope, so a word with the wrong colour stands out, and writes each solution's HTML to the output directory.

## Publish on NPM

To publish the package, run:

```shell
bun publish
```

## Local development

First, install the dependencies:

```shell
bun install
```

Then run:

```shell
bun dev
```

This will start a [Vite dev server](https://vite.dev/) that shows some highlighted LFE code.

## Credits

This grammar was originally forked from the [Lisp grammar in highlight.js](https://github.com/highlightjs/highlight.js/blob/main/src/languages/lisp.js), written by Vasily Polovnyov.
highlight.js is Copyright (c) 2006 Ivan Sagalaev and is distributed under the BSD 3-Clause License.
That licence's notice is kept at the top of `src/lfe.ts` and at the end of `LICENSE`.

The keywords and built-ins come from the font-lock rules in [`emacs/lfe-mode.el`](https://github.com/lfe/lfe/blob/develop/emacs/lfe-mode.el) in the LFE repository, by Robert Virding, which is distributed under the Apache License 2.0.
