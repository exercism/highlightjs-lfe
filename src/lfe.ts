/*
Language: LFE
Description: Lisp Flavoured Erlang, a Lisp that runs on the Erlang VM
Category: lisp, functional
Author: Exercism
Website: https://lfe.io/
*/

/*!
This grammar was originally forked from the Lisp grammar in highlight.js
(src/languages/lisp.js, by Vasily Polovnyov), which is distributed under the
following licence:

BSD 3-Clause License

Copyright (c) 2006, Ivan Sagalaev.
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

The keyword and built-in lists come from the font-lock rules in
emacs/lfe-mode.el in https://github.com/lfe/lfe (Copyright (c) 2012-2026
Robert Virding, Apache License 2.0).
*/

import { type HLJSApi, type Language, type Mode } from "highlight.js";

// LFE symbols can contain almost any character. These characters end one.
const DELIMITER = "\\s()\\[\\]{}\"';`,|";
const END_OF_SYMBOL = `(?=[${DELIMITER}]|$)`;
// `#` starts reader syntax such as `#(` and `#\a`, so a symbol can't start
// with it, but `a#b` is one symbol.
const SYMBOL = `[^${DELIMITER}#][^${DELIMITER}]*`;

const escape = (w: string): string => w.replace(/[-[\]{}()*+?.\\^$|/]/g, "\\$&");
const anyOf = (words: string[]): string =>
  `(?:${words.map(escape).join("|")})${END_OF_SYMBOL}`;

// Forms whose second element is the name of the function they define.
const FUNCTION_DEFINERS = [
  "defun", "defmacro", "defmethod", "define", "defsyntax",
  "define-function", "define-macro", "define-syntax",
];

// ltest's macros, whose second element names a test. No argument list follows.
const TEST_DEFINERS = [
  "deftest", "deftestgen", "deftestskip", "deftestcase", "deftestcases",
  "defsetup", "defteardown",
];

// Forms whose second element is the name of a module, record or type.
const TYPE_DEFINERS = [
  "defmodule", "defrecord", "defstruct", "deftype", "defopaque", "defspec",
  "define-module", "define-type", "define-opaque-type",
  "define-function-spec", "define-record", "define-struct",
  "defflavor", "endflavor", "make-instance",
];

const KEYWORDS = [
  // Module attributes.
  "export", "import", "rename", "moduledoc", "compile", "vsn", "on_load",
  "nifs", "behaviour", "behavior", "opaque", "spec", "doc", "export-macro",
  "module-alias", "extend-module", "include-lib", "include-file",
  // Core forms.
  "after", "call", "case", "catch", "else", "eval-when-compile", "funcall",
  "if", "lambda", "let", "let-function", "letrec-function", "let-macro",
  "match-lambda", "maybe", "progn", "receive", "try", "when",
  // Core macros.
  "andalso", "bc", "binary-comp", "cond", "do", "dbg-ms", "ets-ms",
  "table-ms", "trace-ms", "flet", "flet*", "fletrec", "fun", "lc",
  "list-comp", "let*", "match-spec", "macrolet", "orelse", "prog1", "prog2",
  "qlc", "syntaxlet", "send", ":", "?",
  // List and binary comprehension generators, as in (lc ((<- x xs)) x).
  "<-", "<=",
];

const BUILT_INS = [
  // Type tests.
  "is_atom", "is_binary", "is_bitstring", "is_boolean", "is_float",
  "is_function", "is_integer", "is_list", "is_map", "is_number", "is_pid",
  "is_port", "is_record", "is_reference", "is_tuple", "is_struct",
  // Type forms.
  "abs", "float", "round", "trunc", "+", "-", "*", "/",
  "==", "/=", "=:=", "=/=", ">", ">=", "<", "=<", "?=", "++", "--",
  "iolist_size", "length", "make_ref", "binary", "bit_size", "byte_size",
  "tuple", "tuple_size", "tref", "tset", "element", "setelement", "hd", "tl",
  "cons", "car", "cdr", "caar", "cadr", "cdar", "cddr",
  "caaar", "caadr", "cadar", "caddr", "cdaar", "cddar", "cdadr", "cdddr",
  "function", "list", "list*", "map", "mref", "mset", "mupd",
  "map-get", "map-set", "map-update",
  "record", "make-record", "record-index", "record-field", "record-update",
  "struct", "struct-field", "struct-update",
  // Erlang's operators, which LFE calls like functions.
  "and", "or", "xor", "not", "div", "rem",
  "band", "bor", "bxor", "bnot", "bsl", "bsr", "!", "=",
  // Erlang's auto-imported functions that are most often called from LFE.
  "self", "spawn", "spawn_link", "link", "unlink", "register", "whereis",
  "error", "throw", "exit", "apply", "max", "min",
  "atom_to_list", "list_to_atom", "integer_to_list", "list_to_integer",
  "float_to_list", "list_to_float", "binary_to_list", "list_to_binary",
  "tuple_to_list", "list_to_tuple", "atom_to_binary", "binary_to_atom",
  "integer_to_binary", "binary_to_integer",
];

export default function (hljs: HLJSApi): Language {
  const COMMENT = hljs.COMMENT(";", "$", { relevance: 0 });
  const BLOCK_COMMENT = hljs.COMMENT("#\\|", "\\|#");

  const STRING: Mode = {
    scope: "string",
    variants: [
      { begin: /#?"""/, end: /"""/ },
      { begin: /#?"/, end: /"/, contains: [hljs.BACKSLASH_ESCAPE] },
    ],
  };

  // `#\a` is the character a, and `#\x41;` is the character with code 41 (hex).
  const CHARACTER: Mode = {
    scope: "string",
    match: /#\\(?:x[0-9a-fA-F]+;|.)/,
  };

  const NUMBER: Mode = {
    scope: "number",
    relevance: 0,
    variants: [
      { match: new RegExp(`#[bB][01]+${END_OF_SYMBOL}`) },
      { match: new RegExp(`#[oO][0-7]+${END_OF_SYMBOL}`) },
      { match: new RegExp(`#[dD]\\d+${END_OF_SYMBOL}`) },
      { match: new RegExp(`#[xX][0-9a-fA-F]+${END_OF_SYMBOL}`) },
      // Any base from 2 to 36, such as #36rZZ.
      { match: new RegExp(`#\\d+[rR][0-9a-zA-Z]+${END_OF_SYMBOL}`) },
      { match: new RegExp(`[-+]?\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?${END_OF_SYMBOL}`) },
    ],
  };

  // `|...|` quotes a symbol that contains delimiters, such as '|hello world|.
  const BAR_SYMBOL = /\|(?:\\.|[^|\\])*\|/;

  // 'ok and '|an atom| are atoms. 'true and 'false are Erlang's booleans.
  const QUOTED_ATOM: Mode = {
    variants: [
      { scope: "literal", match: new RegExp(`'(?:true|false|undefined)${END_OF_SYMBOL}`) },
      { scope: "symbol", match: new RegExp(`'(?:${SYMBOL}|${BAR_SYMBOL.source})`) },
    ],
  };

  // #'name/2 and #'module:name/2 refer to a function.
  const FUNCTION_REFERENCE: Mode = {
    scope: "symbol",
    match: new RegExp(`#'${SYMBOL}`),
  };

  const SYMBOL_MODE: Mode = {
    match: new RegExp(`${SYMBOL}|${BAR_SYMBOL.source}`),
    relevance: 0,
  };

  const LIST: Mode = { begin: /\(\s*/, end: /\)/ };

  // [ ] means the same as ( ), but LFE code uses it for patterns and
  // bindings, as in (defun f ([0] 1) ([n] n)), so its first element is data.
  const BRACKET_LIST: Mode = { begin: /\[/, end: /\]/, relevance: 0 };

  // #(ok 1) is a literal tuple, #M(a 1) a literal map and #B(1 2) a literal
  // binary, so the symbols inside them are atoms.
  const TUPLE: Mode = {
    begin: /#[mMbB]?\(/,
    end: /\)/,
    relevance: 2,
  };

  // Inside '(...) and `(...) everything is data: symbols are atoms, and no
  // list starts with a function name. `,x` and `,@x` switch back to code.
  const QUOTED: Mode = {
    variants: [
      // `#(ok ,x) is how LFE code most often builds a tuple.
      { begin: /['`]#[mMbB]?\(/, end: /\)/, relevance: 3 },
      { begin: /['`][(\[]/, end: /[)\]]/ },
    ],
  };
  const QUOTED_LIST: Mode = {
    begin: /#?[mMbB]?[(\[]/,
    end: /[)\]]/,
    relevance: 0,
  };
  const UNQUOTE: Mode = {
    begin: /,@?/,
    contains: [LIST, BRACKET_LIST, TUPLE, SYMBOL_MODE],
    // The unquoted form is the next symbol or list, and nothing after it.
    end: /(?=[\s)\]])/,
  };
  const QUOTED_SYMBOL: Mode = {
    variants: [
      { scope: "literal", match: new RegExp(`(?:true|false|undefined)${END_OF_SYMBOL}`) },
      { scope: "symbol", match: new RegExp(`${SYMBOL}|${BAR_SYMBOL.source}`) },
    ],
    relevance: 0,
  };
  const QUOTED_CONTENTS = [
    COMMENT, BLOCK_COMMENT, STRING, CHARACTER, NUMBER, UNQUOTE,
    QUOTED_ATOM, FUNCTION_REFERENCE, QUOTED_LIST, QUOTED_SYMBOL,
  ];
  QUOTED.contains = QUOTED_CONTENTS;
  QUOTED_LIST.contains = QUOTED_CONTENTS;

  const NAME = `${SYMBOL}|${BAR_SYMBOL.source}`;

  // (defun name (args) ...) and (lambda (args) ...): the argument list holds
  // patterns, so its first element isn't a function name. In a multi-clause
  // (defun name ([0] 1) ([n] n)), this treats the first clause the same way.
  const FUNCTION_WITH_ARGS: Mode = {
    begin: [anyOf(FUNCTION_DEFINERS), "\\s+", NAME, "\\s+", "\\("],
    beginScope: { 1: "keyword", 3: "title.function" },
    relevance: 2,
    end: /\)/,
  };
  const LAMBDA: Mode = {
    begin: [anyOf(["lambda"]), "\\s*", "\\("],
    beginScope: { 1: "keyword" },
    end: /\)/,
  };
  // (let ((x 1) (y 2)) ...): each binding starts with a pattern.
  const BINDING: Mode = { begin: /[(\[]/, end: /[)\]]/, relevance: 0 };
  const LET: Mode = {
    begin: [anyOf(["let", "let*", "flet", "flet*", "fletrec", "let-function", "letrec-function", "let-macro", "macrolet", "syntaxlet"]), "\\s*", "[(\\[]"],
    beginScope: { 1: "keyword" },
    end: /[)\]]/,
    contains: [COMMENT, BLOCK_COMMENT, BINDING],
  };

  // The first element of a list says what the list does.
  const HEAD: Mode = {
    relevance: 0,
    variants: [
      {
        begin: [`(?:defmodule|define-module)${END_OF_SYMBOL}`, "\\s+", NAME],
        beginScope: { 1: "keyword", 3: "title.class" },
        relevance: 10,
      },
      {
        begin: [anyOf(TYPE_DEFINERS), "\\s+", NAME],
        beginScope: { 1: "keyword", 3: "title.class" },
      },
      FUNCTION_WITH_ARGS,
      {
        begin: [anyOf([...FUNCTION_DEFINERS, ...TEST_DEFINERS]), "\\s+", NAME],
        beginScope: { 1: "keyword", 3: "title.function" },
        relevance: 2,
      },
      LAMBDA,
      LET,
      { scope: "keyword", match: anyOf([...TYPE_DEFINERS, ...FUNCTION_DEFINERS, ...TEST_DEFINERS, ...KEYWORDS]), relevance: 1 },
      { scope: "built_in", match: anyOf(BUILT_INS), relevance: 1 },
      // (lists:map f xs) calls the function map in the module lists.
      {
        begin: [`[^${DELIMITER}#:][^${DELIMITER}:]*`, ":", `${SYMBOL}`],
        beginScope: { 1: "title.class", 3: "name" },
        relevance: 2,
      },
      { scope: "name", match: new RegExp(`${SYMBOL}|${BAR_SYMBOL.source}`) },
    ],
  };

  const BODY: Mode = { endsWithParent: true, relevance: 0 };
  // In (case x (0 'zero) (_ 'other)) the clauses start with a pattern.
  const PATTERN_HEAD: Mode = { match: new RegExp(`_[^${DELIMITER}]*`), relevance: 0 };
  LIST.contains = [NUMBER, PATTERN_HEAD, HEAD, BODY];

  const CODE = [
    COMMENT, BLOCK_COMMENT, STRING, CHARACTER, NUMBER, QUOTED, QUOTED_ATOM,
    FUNCTION_REFERENCE, TUPLE, LIST, BRACKET_LIST, SYMBOL_MODE,
  ];
  BODY.contains = CODE;
  TUPLE.contains = QUOTED_CONTENTS;
  BRACKET_LIST.contains = CODE;
  FUNCTION_WITH_ARGS.contains = CODE;
  LAMBDA.contains = CODE;
  BINDING.contains = CODE;

  return {
    name: "LFE",
    contains: [hljs.SHEBANG(), ...CODE],
  };
}
