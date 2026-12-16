// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_759.hrx

export default [
  {
    name: 'input.scss',
    data: '$a: 10px !global !default;\n$b: 20px !default !global;\n$c: 30px !default !default !default !global !global !global;\n$d: 40px !global !global !global !default !default !default;\n$e: 50px !global !default !global !default !global !default;\n\nfoo {\n  a: $a;\n  b: $b;\n  c: $c;\n  d: $d;\n  e: $e;\n}\n',
  },
  {
    name: 'error',
    data: "Error: Only one !default is allowed per declaration.\n  ,\n3 | $c: 30px !default !default !default !global !global !global;\n  |                   ^^^^^^^^\n  '\n  input.scss 3:19  root stylesheet\n",
  },
]
