// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/global_variable_exists/same_module.hrx

export default [
  {
    name: 'global/input.scss',
    data: '@use "sass:meta";\n$global-variable: null;\n\na {b: meta.global-variable-exists(global-variable)}\n',
  },
  {
    name: 'global/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'local/input.scss',
    data: '@use "sass:meta";\na {\n  $local-variable: null;\n  b: meta.global-variable-exists(local-variable);\n}\n',
  },
  {
    name: 'local/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'through_import/input.scss',
    data: '@use "sass:meta";\n@import "other";\na {b: meta.global-variable-exists(global-variable)}\n',
  },
  {
    name: 'through_import/other.scss',
    data: '$global-variable: null;\n',
  },
  {
    name: 'through_import/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'through_import/warning',
    data: 'DEPRECATION WARNING [import]: Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n2 | @import "other";\n  |         ^^^^^^^\n  \'\n    input.scss 2:9  root stylesheet\n',
  },
  {
    name: 'non_existent/input.scss',
    data: '@use "sass:meta";\na {\n  b: meta.global-variable-exists(non-existent);\n}\n',
  },
  {
    name: 'non_existent/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
]
