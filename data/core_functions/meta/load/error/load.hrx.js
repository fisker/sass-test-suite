// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/error/load.hrx

export default [
  {
    name: 'README.md',
    data: 'This mixin should load modules in the same way as the `@use` rule. To avoid tons\nof duplicated tests, we just test a couple basic error cases.\n',
  },
  {
    name: 'missing/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'missing/error',
    data: 'Error: Can\'t find stylesheet to import.\n  ,\n2 | $_: meta.load("other");\n  |     ^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'loop/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'loop/_other.scss',
    data: '@use "sass:meta";\nc {d: meta.load("input")}\n',
  },
  {
    name: 'loop/error',
    data: 'Error: Module loop: input.scss is already being loaded.\n  ,--> _other.scss\n2 | c {d: meta.load("input")}\n  |       ^^^^^^^^^^^^^^^^^^ \n  \'\n  ,--> input.scss\n2 | $_: meta.load("other");\n  |     ================== invocation\n  \'\n  _other.scss 2:7  load()\n  input.scss 2:5   root stylesheet\n',
  },
]
