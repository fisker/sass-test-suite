// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_712.hrx

export default [
  {
    name: 'input.scss',
    data: ".foo {\n  content: 'foo';\n}\n\n@media print {\n  .bar {\n    @extend .foo;\n  }\n}\n",
  },
  {
    name: 'error',
    data: "Error: You may not @extend selectors across media queries.\n    ,\n1   | .foo {\n    | ==== extended selector\n... |\n5   | @media print {\n    |        ===== extension @media\n... |\n7   |     @extend .foo;\n    |     ^^^^^^^^^^^^ extension\n    '\n  input.scss 7:5  root stylesheet\n",
  },
]
