// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/divide.hrx

export default [
  {
    name: 'simplified/input.scss',
    data: 'a {b: calc(1px / 2)}\n',
  },
  {
    name: 'simplified/output.css',
    data: 'a {\n  b: 0.5px;\n}\n',
  },
  {
    name: 'preserved/input.scss',
    data: 'a {b: calc(1px / var(--c))}\n',
  },
  {
    name: 'preserved/output.css',
    data: 'a {\n  b: calc(1px / var(--c));\n}\n',
  },
  {
    name: 'no_whitespace/input.scss',
    data: 'a {b: calc(1px/2)}\n',
  },
  {
    name: 'no_whitespace/output.css',
    data: 'a {\n  b: 0.5px;\n}\n',
  },
]
