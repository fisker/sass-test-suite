// https://github.com/sass/sass-spec/blob/HEAD/spec/css/selector/combinator/selector_pseudo.hrx

export default [
  {
    name: 'middle/single/child/input.scss',
    data: ':is(a > b) {c: d}\n',
  },
  {
    name: 'middle/single/child/output.css',
    data: ':is(a > b) {\n  c: d;\n}\n',
  },
  {
    name: 'middle/single/next_sibling/input.scss',
    data: ':is(a + b) {c: d}\n',
  },
  {
    name: 'middle/single/next_sibling/output.css',
    data: ':is(a + b) {\n  c: d;\n}\n',
  },
  {
    name: 'middle/single/sibling/input.scss',
    data: ':is(a ~ b) {c: d}\n',
  },
  {
    name: 'middle/single/sibling/output.css',
    data: ':is(a ~ b) {\n  c: d;\n}\n',
  },
]
