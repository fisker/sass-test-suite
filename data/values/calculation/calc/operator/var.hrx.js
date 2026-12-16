// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/var.hrx

export default [
  {
    name: 'directly_parenthesized/input.scss',
    data: 'a {b: calc(1 + (var(--c)))}\n',
  },
  {
    name: 'directly_parenthesized/output.css',
    data: 'a {\n  b: calc(1 + (var(--c)));\n}\n',
  },
  {
    name: 'indirectly_parenthesized/input.scss',
    data: 'a {b: calc((1 + var(--c)))}\n',
  },
  {
    name: 'indirectly_parenthesized/output.css',
    data: 'a {\n  b: calc(1 + var(--c));\n}\n',
  },
  {
    name: 'calculation/input.scss',
    data: 'a {b: calc(1 + calc(var(--c)))}\n',
  },
  {
    name: 'calculation/output.css',
    data: 'a {\n  b: calc(1 + (var(--c)));\n}\n',
  },
]
