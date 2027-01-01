// https://github.com/sass/sass-spec/blob/HEAD/spec/css/selector/combinator/error.hrx

export default [
  {
    name: 'leading/single/direct/input.scss',
    data: '+ a {b: c}\n',
  },
  {
    name: 'leading/single/direct/error',
    data: "Error: This selector is invalid CSS.\n  ,\n1 | + a {b: c}\n  | ^^^\n  '\n  input.scss 1:1  root stylesheet\n",
  },
  {
    name: 'leading/single/nested/input.scss',
    data: '+ {\n  a {b: c}\n}\n',
  },
  {
    name: 'leading/single/nested/error',
    data: "Error: This selector is invalid CSS.\n  ,\n2 |   a {b: c}\n  |   ^\n  '\n  input.scss 2:3  root stylesheet\n",
  },
  {
    name: 'leading/multiple/direct/input.scss',
    data: '+ ~ a {b: c}\n',
  },
  {
    name: 'leading/multiple/direct/error',
    data: "Error: expected selector.\n  ,\n1 | + ~ a {b: c}\n  |   ^\n  '\n  input.scss 1:3  root stylesheet\n",
  },
  {
    name: 'leading/multiple/nested/input.scss',
    data: '+ {\n  ~ a {b: c}\n}\n',
  },
  {
    name: 'leading/multiple/nested/error',
    data: 'Error: The selector "+ ~ a" is invalid CSS.\n  ,\n1 | + {\n  | = outer selector\n2 |   ~ a {b: c}\n  |   ^^^ inner selector\n  \'\n  input.scss 2:3  root stylesheet\n',
  },
  {
    name: 'trailing/single/direct/input.scss',
    data: 'a + {b: c}\n',
  },
  {
    name: 'trailing/single/direct/error',
    data: "Error: This selector is only valid for nesting and shouldn't have children other than\nstyle rules.\n  ,\n1 | a + {b: c}\n  | ^^^ invalid selector\n  |      ==== this is not a style rule\n  '\n  input.scss 1:1  root stylesheet\n",
  },
  {
    name: 'trailing/single/nested/input.scss',
    data: 'a {\n  + {b: c}\n}\n',
  },
  {
    name: 'trailing/single/nested/error',
    data: "Error: This selector is only valid for nesting and shouldn't have children other than\nstyle rules.\n  ,\n2 |   + {b: c}\n  |   ^ invalid selector\n  |      ==== this is not a style rule\n  '\n  input.scss 2:3  root stylesheet\n",
  },
  {
    name: 'trailing/multiple/direct/input.scss',
    data: 'a > + {b: c}\n',
  },
  {
    name: 'trailing/multiple/direct/error',
    data: "Error: expected selector.\n  ,\n1 | a > + {b: c}\n  |     ^\n  '\n  input.scss 1:5  root stylesheet\n",
  },
  {
    name: 'trailing/multiple/nested/input.scss',
    data: 'a > {\n  + {b: c}\n}\n',
  },
  {
    name: 'trailing/multiple/nested/error',
    data: 'Error: The selector "a > +" is invalid CSS.\n  ,\n1 | a > {\n  | === outer selector\n2 |   + {b: c}\n  |   ^ inner selector\n  \'\n  input.scss 2:3  root stylesheet\n',
  },
  {
    name: 'middle/multiple/direct/input.scss',
    data: 'a > + b {c: d}\n',
  },
  {
    name: 'middle/multiple/direct/error',
    data: "Error: expected selector.\n  ,\n1 | a > + b {c: d}\n  |     ^\n  '\n  input.scss 1:5  root stylesheet\n",
  },
  {
    name: 'middle/multiple/nested/input.scss',
    data: 'a > {\n  + b {c: d}\n}\n',
  },
  {
    name: 'middle/multiple/nested/error',
    data: 'Error: The selector "a > + b" is invalid CSS.\n  ,\n1 | a > {\n  | === outer selector\n2 |   + b {c: d}\n  |   ^^^ inner selector\n  \'\n  input.scss 2:3  root stylesheet\n',
  },
  {
    name: 'selector_pseudo/leading/input.scss',
    data: ':is(+ a) {b: c}\n',
  },
  {
    name: 'selector_pseudo/leading/error',
    data: "Error: expected selector.\n  ,\n1 | :is(+ a) {b: c}\n  |     ^\n  '\n  input.scss 1:5  root stylesheet\n",
  },
  {
    name: 'selector_pseudo/trailing/input.scss',
    data: ':is(a +) {b: c}\n',
  },
  {
    name: 'selector_pseudo/trailing/error',
    data: "Error: expected selector.\n  ,\n1 | :is(a +) {b: c}\n  |        ^\n  '\n  input.scss 1:8  root stylesheet\n",
  },
  {
    name: 'selector_pseudo/has/multiple/input.scss',
    data: '~ a {\n  :has(+ &) {b: c}\n}\n',
  },
  {
    name: 'selector_pseudo/has/multiple/error',
    data: 'Error: The selector "+ ~ a" is invalid CSS.\n  ,\n1 | ~ a {\n  | === outer selector\n2 |   :has(+ &) {b: c}\n  |        ^^^ inner selector\n  \'\n  input.scss 2:8  root stylesheet\n',
  },
  {
    name: 'selector_pseudo/has/trailing/input.scss',
    data: ':has(a +) {b: c}\n',
  },
  {
    name: 'selector_pseudo/has/trailing/error',
    data: "Error: expected selector.\n  ,\n1 | :has(a +) {b: c}\n  |         ^\n  '\n  input.scss 1:9  root stylesheet\n",
  },
  {
    name: 'only_one_bogus/input.scss',
    data: 'a, + b {c: d}\n',
  },
  {
    name: 'only_one_bogus/error',
    data: "Error: This selector is invalid CSS.\n  ,\n1 | a, + b {c: d}\n  |    ^^^\n  '\n  input.scss 1:4  root stylesheet\n",
  },
  {
    name: 'adjacent/stylesheet/input.scss',
    data: '[a]b {c: d}\n',
  },
  {
    name: 'adjacent/stylesheet/error',
    data: "Error: Adjacent compound selectors must be separated by whitespace.\n\n[a] b\n\nMore info: https://sass-lang.com/d/adjacent-compounds\n  ,\n1 | [a]b {c: d}\n  | ^^^^\n  '\n  input.scss 1:1  root stylesheet\n",
  },
  {
    name: 'adjacent/function/input.scss',
    data: '@use \'sass:selector\';\n\na {\n  b: selector.parse("[c]d");\n}\n',
  },
  {
    name: 'adjacent/function/error',
    data: 'Error: $selector: Adjacent compound selectors must be separated by whitespace.\n\n[c] d\n\nMore info: https://sass-lang.com/d/adjacent-compounds\n  ,\n1 | [c]d\n  | ^^^^ \n  \'\n  ,--> input.scss\n4 |   b: selector.parse("[c]d");\n  |      ====================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'newline/child/before/input.sass',
    data: 'a \n> b\n  c: d\n',
  },
  {
    name: 'newline/child/before/error',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a \n  | ^^\n  '\n    input.sass 1:1  root stylesheet\n\nError: This selector is invalid CSS.\n  ,\n2 | > b\n  | ^^^\n  '\n  input.sass 2:1  root stylesheet\n",
  },
  {
    name: 'newline/child/after/input.sass',
    data: 'a >\nb\n  c: d\n',
  },
  {
    name: 'newline/child/after/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'newline/child/after/warning',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a >\n  | ^^^\n  '\n    input.sass 1:1  root stylesheet\n",
  },
  {
    name: 'newline/next_sibling/before/input.sass',
    data: 'a \n+ b\n  c: d\n',
  },
  {
    name: 'newline/next_sibling/before/error',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a \n  | ^^\n  '\n    input.sass 1:1  root stylesheet\n\nError: This selector is invalid CSS.\n  ,\n2 | + b\n  | ^^^\n  '\n  input.sass 2:1  root stylesheet\n",
  },
  {
    name: 'newline/next_sibling/after/input.sass',
    data: 'a +\nb\n  c: d\n',
  },
  {
    name: 'newline/next_sibling/after/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'newline/next_sibling/after/warning',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a +\n  | ^^^\n  '\n    input.sass 1:1  root stylesheet\n",
  },
  {
    name: 'newline/subsequent_sibling/before/input.sass',
    data: 'a \n~ b\n  c: d\n',
  },
  {
    name: 'newline/subsequent_sibling/before/error',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a \n  | ^^\n  '\n    input.sass 1:1  root stylesheet\n\nError: This selector is invalid CSS.\n  ,\n2 | ~ b\n  | ^^^\n  '\n  input.sass 2:1  root stylesheet\n",
  },
  {
    name: 'newline/subsequent_sibling/after/input.sass',
    data: 'a ~\nb\n  c: d\n',
  },
  {
    name: 'newline/subsequent_sibling/after/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'newline/subsequent_sibling/after/warning',
    data: "WARNING: This selector doesn't have any properties and won't be rendered.\n\n  ,\n1 | a ~\n  | ^^^\n  '\n    input.sass 1:1  root stylesheet\n",
  },
]
