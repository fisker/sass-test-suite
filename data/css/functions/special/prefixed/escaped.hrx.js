// https://github.com/sass/sass-spec/blob/HEAD/spec/css/functions/special/prefixed/escaped.hrx

export default [
  {
    name: 'input.scss',
    data: '$a: b;\nc {d: -e-\\75 rl($a)}\n',
  },
  {
    name: 'output.css',
    data: 'c {\n  d: -e-url(b);\n}\n',
  },
]
