// https://github.com/sass/sass-spec/blob/HEAD/spec/css/selector/combinator/leading.hrx

export default [
  {
    name: 'nested/input.scss',
    data: 'a {\n  > b {c: d}\n}\n',
  },
  {
    name: 'nested/output.css',
    data: 'a > b {\n  c: d;\n}\n',
  },
]
