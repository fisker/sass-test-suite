// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/error/from_other.hrx

export default [
  {
    name: 'syntax/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'syntax/_other.scss',
    data: 'a {b: }\n',
  },
  {
    name: 'syntax/error',
    data: 'Error: Expected expression.\n  ,--> _other.scss\n1 | a {b: }\n  |       ^ \n  \'\n  ,--> input.scss\n2 | $_: meta.load("other");\n  |     ================== invocation\n  \'\n  _other.scss 1:7  load()\n  input.scss 2:5   root stylesheet\n',
  },
  {
    name: 'runtime/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'runtime/_other.scss',
    data: 'a {b: 1px + 1em}\n',
  },
  {
    name: 'runtime/error',
    data: 'Error: 1px and 1em have incompatible units.\n  ,--> _other.scss\n1 | a {b: 1px + 1em}\n  |       ^^^^^^^^^ \n  \'\n  ,--> input.scss\n2 | $_: meta.load("other");\n  |     ================== invocation\n  \'\n  _other.scss 1:7  load()\n  input.scss 2:5   root stylesheet\n',
  },
]
