// https://github.com/sass/sass-spec/blob/HEAD/spec/values/numbers/units/syntax.hrx

export default [
  {
    name: 'exponent_like/positive/input.scss',
    data: 'a {b: 1\\65 1}\n',
  },
  {
    name: 'exponent_like/positive/output.css',
    data: 'a {\n  b: 1\\65 1;\n}\n',
  },
  {
    name: 'exponent_like/after_exponent/input.scss',
    data: 'a {b: 1e1e1}\n',
  },
  {
    name: 'exponent_like/after_exponent/output.css',
    data: 'a {\n  b: 10\\65 1;\n}\n',
  },
]
