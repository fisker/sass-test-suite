// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/selector_pseudo.hrx

export default [
  {
    name: 'is/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(c)", "c", "d")}\n',
  },
  {
    name: 'is/output.css',
    data: 'a {\n  b: d;\n}\n',
  },
  {
    name: 'where/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":where(c)", "c", "d")}\n',
  },
  {
    name: 'where/output.css',
    data: 'a {\n  b: :where(d);\n}\n',
  },
  {
    name: 'matches/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":matches(c)", "c", "d")}\n',
  },
  {
    name: 'matches/output.css',
    data: 'a {\n  b: :matches(d);\n}\n',
  },
  {
    name: 'not/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":not(c)", "c", "d")}\n',
  },
  {
    name: 'not/output.css',
    data: 'a {\n  b: :not(d);\n}\n',
  },
]
