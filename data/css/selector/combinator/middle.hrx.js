// https://github.com/sass/sass-spec/blob/HEAD/spec/css/selector/combinator/middle.hrx

export default [
  {
    name: 'single/child/input.scss',
    data: 'a > b {c: d}\n',
  },
  {
    name: 'single/child/output.css',
    data: 'a > b {\n  c: d;\n}\n',
  },
  {
    name: 'single/next_sibling/input.scss',
    data: 'a + b {c: d}\n',
  },
  {
    name: 'single/next_sibling/output.css',
    data: 'a + b {\n  c: d;\n}\n',
  },
  {
    name: 'single/sibling/input.scss',
    data: 'a ~ b {c: d}\n',
  },
  {
    name: 'single/sibling/output.css',
    data: 'a ~ b {\n  c: d;\n}\n',
  },
]
