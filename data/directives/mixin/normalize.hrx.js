// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/mixin/normalize.hrx

export default [
  {
    name: 'definition/direct/input.scss',
    data: '@mixin a_b {c: d}\n\ne {@include a-b}\n',
  },
  {
    name: 'definition/direct/output.css',
    data: 'e {\n  c: d;\n}\n',
  },
  {
    name: 'definition/escape/input.scss',
    data: '@mixin a\\5f b {c: d}\n\ne {@include a-b}\n',
  },
  {
    name: 'definition/escape/output.css',
    data: 'e {\n  c: d;\n}\n',
  },
  {
    name: 'use/direct/input.scss',
    data: '@mixin a-b {c: d}\n\ne {@include a_b}\n',
  },
  {
    name: 'use/direct/output.css',
    data: 'e {\n  c: d;\n}\n',
  },
  {
    name: 'use/escape/input.scss',
    data: '@mixin a-b {c: d}\n\ne {@include a\\5f b}\n',
  },
  {
    name: 'use/escape/output.css',
    data: 'e {\n  c: d;\n}\n',
  },
]
