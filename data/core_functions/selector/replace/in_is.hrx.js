// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/in_is.hrx

export default [
  {
    name: 'simple_target/single_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c)", ".c", ".d")}\n',
  },
  {
    name: 'simple_target/single_extender/output.css',
    data: 'a {\n  b: .d;\n}\n',
  },
  {
    name: 'simple_target/compound_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c)", ".c", ".d.e")}\n',
  },
  {
    name: 'simple_target/compound_extender/output.css',
    data: 'a {\n  b: .d.e;\n}\n',
  },
  {
    name: 'simple_target/complex_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c)", ".c", ".d .e")}\n',
  },
  {
    name: 'simple_target/complex_extender/output.css',
    data: 'a {\n  b: :is(.d .e);\n}\n',
  },
  {
    name: 'simple_target/list_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c)", ".c", ".d, .e")}\n',
  },
  {
    name: 'simple_target/list_extender/output.css',
    data: 'a {\n  b: :is(.d, .e);\n}\n',
  },
  {
    name: 'compound_target/single_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c.d)", ".c", ".e")}\n',
  },
  {
    name: 'compound_target/single_extender/output.css',
    data: 'a {\n  b: .e.d;\n}\n',
  },
  {
    name: 'compound_target/compound_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c.d)", ".c", ".e.f")}\n',
  },
  {
    name: 'compound_target/compound_extender/output.css',
    data: 'a {\n  b: .e.f.d;\n}\n',
  },
  {
    name: 'compound_target/complex_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c.d)", ".c", ".e .f")}\n',
  },
  {
    name: 'compound_target/complex_extender/output.css',
    data: 'a {\n  b: .d:is(.e .f);\n}\n',
  },
  {
    name: 'compound_target/list_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c.d)", ".c", ".e, .f")}\n',
  },
  {
    name: 'compound_target/list_extender/output.css',
    data: 'a {\n  b: .d:is(.e, .f);\n}\n',
  },
  {
    name: 'complex_target/single_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c .d)", ".d", ".e")}\n',
  },
  {
    name: 'complex_target/single_extender/output.css',
    data: 'a {\n  b: :is(.c .e);\n}\n',
  },
  {
    name: 'complex_target/compound_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c .d)", ".d", ".e.f")}\n',
  },
  {
    name: 'complex_target/compound_extender/output.css',
    data: 'a {\n  b: :is(.c .e.f);\n}\n',
  },
  {
    name: 'complex_target/complex_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c .d)", ".d", ".e .f")}\n',
  },
  {
    name: 'complex_target/complex_extender/output.css',
    data: 'a {\n  b: :is(.c :is(.e .f));\n}\n',
  },
  {
    name: 'complex_target/list_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c .d)", ".d", ".e, .f")}\n',
  },
  {
    name: 'complex_target/list_extender/output.css',
    data: 'a {\n  b: :is(.c :is(.e, .f));\n}\n',
  },
  {
    name: 'list_target/single_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c, .d)", ".d", ".e")}\n',
  },
  {
    name: 'list_target/single_extender/output.css',
    data: 'a {\n  b: :is(.c, .e);\n}\n',
  },
  {
    name: 'list_target/compound_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c, .d)", ".d", ".e.f")}\n',
  },
  {
    name: 'list_target/compound_extender/output.css',
    data: 'a {\n  b: :is(.c, .e.f);\n}\n',
  },
  {
    name: 'list_target/complex_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c, .d)", ".d", ".e .f")}\n',
  },
  {
    name: 'list_target/complex_extender/output.css',
    data: 'a {\n  b: :is(.c, .e .f);\n}\n',
  },
  {
    name: 'list_target/list_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.replace(":is(.c, .d)", ".d", ".e, .f")}\n',
  },
  {
    name: 'list_target/list_extender/output.css',
    data: 'a {\n  b: :is(.c, .e, .f);\n}\n',
  },
]
