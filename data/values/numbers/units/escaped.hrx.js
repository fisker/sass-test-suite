// https://github.com/sass/sass-spec/blob/HEAD/spec/values/numbers/units/escaped.hrx

export default [
  {
    name: 'escape/normalized/input.scss',
    data: 'a {b: 1\\65 m == 1em}\n',
  },
  {
    name: 'escape/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'escape/preserved/input.scss',
    data: 'a {b: 1\\% == 1%}\n',
  },
  {
    name: 'escape/preserved/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
]
