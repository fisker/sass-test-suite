// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/css.hrx

export default [
  {
    name: 'README.md',
    data: "Most of the details of this function are tested as part of `meta.load-css()` and\nfor brevity, aren't repeated here.\n",
  },
  {
    name: 'direct/load/input.scss',
    data: '@use "sass:meta";\n@include meta.css(meta.load("other"));\n',
  },
  {
    name: 'direct/load/_other.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'direct/load/output.css',
    data: 'a {\n  b: c;\n}\n',
  },
  {
    name: 'direct/get_module/input.scss',
    data: '@use "sass:meta";\n@use "other";\n@include meta.css(meta.get-module("other"));\n',
  },
  {
    name: 'direct/get_module/_other.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'direct/get_module/output.css',
    data: 'a {\n  b: c;\n}\n\na {\n  b: c;\n}\n',
  },
  {
    name: 'indirect/load/input.scss',
    data: '@use "sass:meta";\n@use "midstream";\n@include meta.css(midstream.$module);\n',
  },
  {
    name: 'indirect/load/_midstream.scss',
    data: '@use "sass:meta";\n$module: meta.load("upstream");\n',
  },
  {
    name: 'indirect/load/_upstream.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'indirect/load/output.css',
    data: 'a {\n  b: c;\n}\n',
  },
  {
    name: 'indirect/get_module/input.scss',
    data: '@use "sass:meta";\n@use "midstream";\n@include meta.css(midstream.$module);\n',
  },
  {
    name: 'indirect/get_module/_midstream.scss',
    data: '@use "sass:meta";\n@use "upstream";\n$module: meta.get-module("upstream");\n',
  },
  {
    name: 'indirect/get_module/_upstream.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'indirect/get_module/output.css',
    data: 'a {\n  b: c;\n}\n\na {\n  b: c;\n}\n',
  },
  {
    name: 'string/input.scss',
    data: '@use "sass:meta";\n@use "other";\n@include meta.css("other");\n',
  },
  {
    name: 'string/_other.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'string/output.css',
    data: 'a {\n  b: c;\n}\n\na {\n  b: c;\n}\n',
  },
  {
    name: 'nested/input.scss',
    data: '@use "sass:meta";\na {@include meta.css(meta.load("other"))}\n',
  },
  {
    name: 'nested/_other.scss',
    data: 'b {c: d}\n',
  },
  {
    name: 'nested/output.css',
    data: 'a b {\n  c: d;\n}\n',
  },
  {
    name: 'named/input.scss',
    data: '@use "sass:meta";\n@include meta.css($module: meta.load("other"));\n',
  },
  {
    name: 'named/_other.scss',
    data: 'a {b: c}\n',
  },
  {
    name: 'named/output.css',
    data: 'a {\n  b: c;\n}\n',
  },
  {
    name: 'error/argument/type/input.scss',
    data: '@use "sass:meta";\n@include meta.css(1);\n',
  },
  {
    name: 'error/argument/type/error',
    data: "Error: $module: 1 is neither a string nor a module reference.\n  ,\n2 | @include meta.css(1);\n  | ^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:1  root stylesheet\n",
  },
  {
    name: 'error/argument/too_few/input.scss',
    data: '@use "sass:meta";\n@include meta.css();\n',
  },
  {
    name: 'error/argument/too_few/error',
    data: "Error: Missing argument $module.\n  ,--> input.scss\n2 | @include meta.css();\n  | ^^^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @mixin css($module) {\n  |        ============ declaration\n  '\n  input.scss 2:1  root stylesheet\n",
  },
  {
    name: 'error/argument/too_many/input.scss',
    data: '@use "sass:meta";\n@include meta.css(meta.get-module("meta"), a);\n',
  },
  {
    name: 'error/argument/too_many/error',
    data: 'Error: Only 1 argument allowed, but 2 were passed.\n  ,--> input.scss\n2 | @include meta.css(meta.get-module("meta"), a);\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  ,--> sass:meta\n1 | @mixin css($module) {\n  |        ============ declaration\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
