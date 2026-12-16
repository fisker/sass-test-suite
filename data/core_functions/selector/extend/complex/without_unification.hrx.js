// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/extend/complex/without_unification.hrx

export default [
  {
    name: 'parent/without_grandparent/simple/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d", ".c", ".e")}\n',
  },
  {
    name: 'parent/without_grandparent/simple/output.css',
    data: 'a {\n  b: .c .d, .e .d;\n}\n',
  },
  {
    name: 'parent/without_grandparent/complex/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d", ".c", ".e .f")}\n',
  },
  {
    name: 'parent/without_grandparent/complex/output.css',
    data: 'a {\n  b: .c .d, .e .f .d;\n}\n',
  },
  {
    name: 'parent/without_grandparent/list/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d", ".c", ".e, .f")}\n',
  },
  {
    name: 'parent/without_grandparent/list/output.css',
    data: 'a {\n  b: .c .d, .e .d, .f .d;\n}\n',
  },
  {
    name: 'parent/with_grandparent/simple/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d .e", ".d", ".f")}\n',
  },
  {
    name: 'parent/with_grandparent/simple/output.css',
    data: 'a {\n  b: .c .d .e, .c .f .e;\n}\n',
  },
  {
    name: 'parent/with_grandparent/complex/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d .e", ".d", ".f .g")}\n',
  },
  {
    name: 'parent/with_grandparent/complex/output.css',
    data: 'a {\n  b: .c .d .e, .c .f .g .e, .f .c .g .e;\n}\n',
  },
  {
    name: 'parent/with_grandparent/list/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d .e", ".d", ".f, .g")}\n',
  },
  {
    name: 'parent/with_grandparent/list/output.css',
    data: 'a {\n  b: .c .d .e, .c .f .e, .c .g .e;\n}\n',
  },
  {
    name: 'leading_combinator/selector/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend("> .c", ".c", ".d")}\n',
  },
  {
    name: 'leading_combinator/selector/output.css',
    data: 'a {\n  b: > .c, > .d;\n}\n',
  },
]
