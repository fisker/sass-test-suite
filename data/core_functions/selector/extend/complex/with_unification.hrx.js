// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/extend/complex/with_unification.hrx

export default [
  {
    name: 'parent/without_grandparent/simple/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c.x .d", ".c", ".e")}\n',
  },
  {
    name: 'parent/without_grandparent/simple/output.css',
    data: 'a {\n  b: .c.x .d, .x.e .d;\n}\n',
  },
  {
    name: 'parent/without_grandparent/complex/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c.x .d", ".c", ".e .f")}\n',
  },
  {
    name: 'parent/without_grandparent/complex/output.css',
    data: 'a {\n  b: .c.x .d, .e .x.f .d;\n}\n',
  },
  {
    name: 'parent/without_grandparent/list/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c.x .d", ".c", ".e, .f")}\n',
  },
  {
    name: 'parent/without_grandparent/list/output.css',
    data: 'a {\n  b: .c.x .d, .x.e .d, .x.f .d;\n}\n',
  },
  {
    name: 'parent/with_grandparent/simple/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d.x .e", ".d", ".f")}\n',
  },
  {
    name: 'parent/with_grandparent/simple/output.css',
    data: 'a {\n  b: .c .d.x .e, .c .x.f .e;\n}\n',
  },
  {
    name: 'parent/with_grandparent/complex/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d.x .e", ".d", ".f .g")}\n',
  },
  {
    name: 'parent/with_grandparent/complex/output.css',
    data: 'a {\n  b: .c .d.x .e, .c .f .x.g .e, .f .c .x.g .e;\n}\n',
  },
  {
    name: 'parent/with_grandparent/list/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(".c .d.x .e", ".d", ".f, .g")}\n',
  },
  {
    name: 'parent/with_grandparent/list/output.css',
    data: 'a {\n  b: .c .d.x .e, .c .x.f .e, .c .x.g .e;\n}\n',
  },
  {
    name: 'leading_combinator/selector/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend("> .c.x", ".c", ".d")}\n',
  },
  {
    name: 'leading_combinator/selector/output.css',
    data: 'a {\n  b: > .c.x, > .x.d;\n}\n',
  },
]
