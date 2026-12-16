// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/extend/simple/pseudo/selector/idempotent/where.hrx

export default [
  {
    name: 'simple/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(":where(.c)", ".c", ".d")}\n',
  },
  {
    name: 'simple/output.css',
    data: 'a {\n  b: :where(.c, .d);\n}\n',
  },
  {
    name: 'list/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(":where(.c)", ".c", ".d, .e")}\n',
  },
  {
    name: 'list/output.css',
    data: 'a {\n  b: :where(.c, .d, .e);\n}\n',
  },
  {
    name: 'is_in_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(":where(.c)", ".c", ":is(.d, .e)")}\n',
  },
  {
    name: 'is_in_extender/output.css',
    data: 'a {\n  b: :where(.c, .d, .e);\n}\n',
  },
  {
    name: 'where_in_extender/input.scss',
    data: '@use "sass:selector";\na {b: selector.extend(":where(.c)", ".c", ":where(.d, .e)")}\n',
  },
  {
    name: 'where_in_extender/output.css',
    data: 'a {\n  b: :where(.c, .d, .e);\n}\n',
  },
]
