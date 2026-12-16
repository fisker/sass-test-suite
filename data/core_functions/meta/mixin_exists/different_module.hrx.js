// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/mixin_exists/different_module.hrx

export default [
  {
    name: 'undefined/string/input.scss',
    data: '@use "sass:meta";\n@use "sass:color";\na {b: meta.mixin-exists("c", "color")}\n',
  },
  {
    name: 'undefined/string/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'undefined/module_value/input.scss',
    data: '@use "sass:meta";\n@use "sass:color";\na {b: meta.mixin-exists("c", meta.get-module("color"))}\n',
  },
  {
    name: 'undefined/module_value/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'defined/string/input.scss',
    data: '@use "sass:meta";\n@use "other";\na {b: meta.mixin-exists("c", "other")}\n',
  },
  {
    name: 'defined/string/_other.scss',
    data: '@mixin c() {}\n',
  },
  {
    name: 'defined/string/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'defined/module_value/input.scss',
    data: '@use "sass:meta";\n@use "other";\na {b: meta.mixin-exists("c", meta.get-module("other"))}\n',
  },
  {
    name: 'defined/module_value/_other.scss',
    data: '@mixin c() {}\n',
  },
  {
    name: 'defined/module_value/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'chosen_prefix/input.scss',
    data: '@use "sass:meta";\n@use "other" as a;\nb {c: meta.mixin-exists("d", "a")}\n',
  },
  {
    name: 'chosen_prefix/_other.scss',
    data: '@mixin d() {}\n',
  },
  {
    name: 'chosen_prefix/output.css',
    data: 'b {\n  c: true;\n}\n',
  },
  {
    name: 'through_use/input.scss',
    data: '@use "sass:meta";\n@use "other" as *;\na {b: meta.mixin-exists(global-mixin)}\n',
  },
  {
    name: 'through_use/other.scss',
    data: '@mixin global-mixin() {}\n',
  },
  {
    name: 'through_use/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'through_forward/bare/input.scss',
    data: '@use "sass:meta";\n@use "midstream" as *;\na {b: meta.mixin-exists(c)}\n',
  },
  {
    name: 'through_forward/bare/_midstream.scss',
    data: '@forward "upstream";\n',
  },
  {
    name: 'through_forward/bare/_upstream.scss',
    data: '@mixin c() {}\n',
  },
  {
    name: 'through_forward/bare/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'through_forward/as/input.scss',
    data: '@use "sass:meta";\n@use "midstream" as *;\na {\n  with-prefix: meta.mixin-exists(b-c);\n  without-prefix: meta.mixin-exists(c);\n}\n',
  },
  {
    name: 'through_forward/as/_midstream.scss',
    data: '@forward "upstream" as b-*;\n',
  },
  {
    name: 'through_forward/as/_upstream.scss',
    data: '@mixin c() {}\n',
  },
  {
    name: 'through_forward/as/output.css',
    data: 'a {\n  with-prefix: true;\n  without-prefix: false;\n}\n',
  },
  {
    name: 'through_forward/show/input.scss',
    data: '@use "sass:meta";\n@use "midstream" as *;\na {\n  shown: meta.mixin-exists(b);\n  not-shown: meta.mixin-exists(c);\n}\n',
  },
  {
    name: 'through_forward/show/_midstream.scss',
    data: '@forward "upstream" show b;\n',
  },
  {
    name: 'through_forward/show/_upstream.scss',
    data: '@mixin b() {}\n@mixin c() {}\n',
  },
  {
    name: 'through_forward/show/output.css',
    data: 'a {\n  shown: true;\n  not-shown: false;\n}\n',
  },
  {
    name: 'through_forward/hide/input.scss',
    data: '@use "sass:meta";\n@use "midstream" as *;\na {\n  hidden: meta.mixin-exists(b);\n  not-hidden: meta.mixin-exists(c);\n}\n',
  },
  {
    name: 'through_forward/hide/_midstream.scss',
    data: '@forward "upstream" hide b;\n',
  },
  {
    name: 'through_forward/hide/_upstream.scss',
    data: '@mixin b() {}\n@mixin c() {}\n',
  },
  {
    name: 'through_forward/hide/output.css',
    data: 'a {\n  hidden: false;\n  not-hidden: true;\n}\n',
  },
]
