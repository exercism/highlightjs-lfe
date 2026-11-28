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
*/var l=(b)=>b.replace(/[-[\]{}()*+?.\\^$|/]/g,"\\$&"),g=(b)=>`(?:${b.map(l).join("|")})(?=[\\s()\\[\\]{}"';\`,|]|$)`,u=["defun","defmacro","defmethod","define","defsyntax","define-function","define-macro","define-syntax"],P=["deftest","deftestgen","deftestskip","deftestcase","deftestcases","defsetup","defteardown"],f=["defmodule","defrecord","defstruct","deftype","defopaque","defspec","define-module","define-type","define-opaque-type","define-function-spec","define-record","define-struct","defflavor","endflavor","make-instance"],n=["export","import","rename","moduledoc","compile","vsn","on_load","nifs","behaviour","behavior","opaque","spec","doc","export-macro","module-alias","extend-module","include-lib","include-file","after","call","case","catch","else","eval-when-compile","funcall","if","lambda","let","let-function","letrec-function","let-macro","match-lambda","maybe","progn","receive","try","when","andalso","bc","binary-comp","cond","do","dbg-ms","ets-ms","table-ms","trace-ms","flet","flet*","fletrec","fun","lc","list-comp","let*","match-spec","macrolet","orelse","prog1","prog2","qlc","syntaxlet","send",":","?","<-","<="],h=["is_atom","is_binary","is_bitstring","is_boolean","is_float","is_function","is_integer","is_list","is_map","is_number","is_pid","is_port","is_record","is_reference","is_tuple","is_struct","abs","float","round","trunc","+","-","*","/","==","/=","=:=","=/=",">",">=","<","=<","?=","++","--","iolist_size","length","make_ref","binary","bit_size","byte_size","tuple","tuple_size","tref","tset","element","setelement","hd","tl","cons","car","cdr","caar","cadr","cdar","cddr","caaar","caadr","cadar","caddr","cdaar","cddar","cdadr","cdddr","function","list","list*","map","mref","mset","mupd","map-get","map-set","map-update","record","make-record","record-index","record-field","record-update","struct","struct-field","struct-update","and","or","xor","not","div","rem","band","bor","bxor","bnot","bsl","bsr","!","=","self","spawn","spawn_link","link","unlink","register","whereis","error","throw","exit","apply","max","min","atom_to_list","list_to_atom","integer_to_list","list_to_integer","float_to_list","list_to_float","binary_to_list","list_to_binary","tuple_to_list","list_to_tuple","atom_to_binary","binary_to_atom","integer_to_binary","binary_to_integer"];function Q(b){let v=b.COMMENT(";","$",{relevance:0}),J=b.COMMENT("#\\|","\\|#"),x={scope:"string",variants:[{begin:/#?"""/,end:/"""/},{begin:/#?"/,end:/"/,contains:[b.BACKSLASH_ESCAPE]}]},z={scope:"string",match:/#\\(?:x[0-9a-fA-F]+;|.)/},V={scope:"number",relevance:0,variants:[{match:new RegExp("#[bB][01]+(?=[\\s()\\[\\]{}\"';`,|]|$)")},{match:new RegExp("#[oO][0-7]+(?=[\\s()\\[\\]{}\"';`,|]|$)")},{match:new RegExp("#[dD]\\d+(?=[\\s()\\[\\]{}\"';`,|]|$)")},{match:new RegExp("#[xX][0-9a-fA-F]+(?=[\\s()\\[\\]{}\"';`,|]|$)")},{match:new RegExp("#\\d+[rR][0-9a-zA-Z]+(?=[\\s()\\[\\]{}\"';`,|]|$)")},{match:new RegExp("[-+]?\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?(?=[\\s()\\[\\]{}\"';`,|]|$)")}]},m=/\|(?:\\.|[^|\\])*\|/,d={variants:[{scope:"literal",match:new RegExp("'(?:true|false|undefined)(?=[\\s()\\[\\]{}\"';`,|]|$)")},{scope:"symbol",match:new RegExp(`'(?:[^\\s()\\[\\]{}"';\`,|#][^\\s()\\[\\]{}"';\`,|]*|${m.source})`)}]},p={scope:"symbol",match:new RegExp("#'[^\\s()\\[\\]{}\"';`,|#][^\\s()\\[\\]{}\"';`,|]*")},c={match:new RegExp(`[^\\s()\\[\\]{}"';\`,|#][^\\s()\\[\\]{}"';\`,|]*|${m.source}`),relevance:0},X={begin:/\(\s*/,end:/\)/},Z={begin:/\[/,end:/\]/,relevance:0},$={begin:/#[mMbB]?\(/,end:/\)/,relevance:2},W={variants:[{begin:/['`]#[mMbB]?\(/,end:/\)/,relevance:3},{begin:/['`][(\[]/,end:/[)\]]/}]},o={begin:/#?[mMbB]?[(\[]/,end:/[)\]]/,relevance:0},t={begin:/,@?/,contains:[X,Z,$,c],end:/(?=[\s)\]])/},y={variants:[{scope:"literal",match:new RegExp("(?:true|false|undefined)(?=[\\s()\\[\\]{}\"';`,|]|$)")},{scope:"symbol",match:new RegExp(`[^\\s()\\[\\]{}"';\`,|#][^\\s()\\[\\]{}"';\`,|]*|${m.source}`)}],relevance:0},i=[v,J,x,z,V,t,d,p,o,y];W.contains=i,o.contains=i;let q=`[^\\s()\\[\\]{}"';\`,|#][^\\s()\\[\\]{}"';\`,|]*|${m.source}`,w={begin:[g(u),"\\s+",q,"\\s+","\\("],beginScope:{1:"keyword",3:"title.function"},relevance:2,end:/\)/},r={begin:[g(["lambda"]),"\\s*","\\("],beginScope:{1:"keyword"},end:/\)/},G={begin:/[(\[]/,end:/[)\]]/,relevance:0},K={begin:[g(["let","let*","flet","flet*","fletrec","let-function","letrec-function","let-macro","macrolet","syntaxlet"]),"\\s*","[(\\[]"],beginScope:{1:"keyword"},end:/[)\]]/,contains:[v,J,G]},e={relevance:0,variants:[{begin:["(?:defmodule|define-module)(?=[\\s()\\[\\]{}\"';`,|]|$)","\\s+",q],beginScope:{1:"keyword",3:"title.class"},relevance:10},{begin:[g(f),"\\s+",q],beginScope:{1:"keyword",3:"title.class"}},w,{begin:[g([...u,...P]),"\\s+",q],beginScope:{1:"keyword",3:"title.function"},relevance:2},r,K,{scope:"keyword",match:g([...f,...u,...P,...n]),relevance:1},{scope:"built_in",match:g(h),relevance:1},{begin:["[^\\s()\\[\\]{}\"';`,|#:][^\\s()\\[\\]{}\"';`,|:]*",":","[^\\s()\\[\\]{}\"';`,|#][^\\s()\\[\\]{}\"';`,|]*"],beginScope:{1:"title.class",3:"name"},relevance:2},{scope:"name",match:new RegExp(`[^\\s()\\[\\]{}"';\`,|#][^\\s()\\[\\]{}"';\`,|]*|${m.source}`)}]},H={endsWithParent:!0,relevance:0},j={match:new RegExp("_[^\\s()\\[\\]{}\"';`,|]*"),relevance:0};X.contains=[V,j,e,H];let k=[v,J,x,z,V,W,d,p,$,X,Z,c];return H.contains=k,$.contains=i,Z.contains=k,w.contains=k,r.contains=k,G.contains=k,{name:"LFE",contains:[b.SHEBANG(),...k]}}export{Q as default};
