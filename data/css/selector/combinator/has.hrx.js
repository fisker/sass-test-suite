// https://github.com/sass/sass-spec/blob/HEAD/spec/css/selector/combinator/has.hrx

export default [
  {
    name: 'leading/single/child/input.scss',
    data: ':has(> a) {b: c}\n',
  },
  {
    name: 'leading/single/child/output.css',
    data: ':has(> a) {\n  b: c;\n}\n',
  },
  {
    name: 'leading/single/next_sibling/input.scss',
    data: ':has(+ a) {b: c}\n',
  },
  {
    name: 'leading/single/next_sibling/output.css',
    data: ':has(+ a) {\n  b: c;\n}\n',
  },
  {
    name: 'leading/single/sibling/input.scss',
    data: ':has(~ a) {b: c}\n',
  },
  {
    name: 'leading/single/sibling/output.css',
    data: ':has(~ a) {\n  b: c;\n}\n',
  },
  {
    name: 'leading/single/parent/input.scss',
    data: '// Regression test for sass/sass#3546\na {\n  :has(~ &) {b: c}\n}\n',
  },
  {
    name: 'leading/single/parent/output.css',
    data: ':has(~ a) {\n  b: c;\n}\n',
  },
]
