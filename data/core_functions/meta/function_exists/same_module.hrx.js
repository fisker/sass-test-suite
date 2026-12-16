// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/function_exists/same_module.hrx

export default [
  {
    name: 'global/input.scss',
    data: '@use "sass:meta";\n@function global-function() {@return null}\n\na {b: meta.function-exists(global-function)}\n',
  },
  {
    name: 'global/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'local/input.scss',
    data: '@use "sass:meta";\na {\n  @function local-function() {@return null}\n  b: meta.function-exists(local-function);\n}\n',
  },
  {
    name: 'local/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'through_import/input.scss',
    data: '@use "sass:meta";\n@import "other";\na {b: meta.function-exists(global-function)}\n',
  },
  {
    name: 'through_import/other.scss',
    data: '@function global-function() {@return null}\n',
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
    name: 'dash_insensitive/dash_to_underscore/input.scss',
    data: '@use "sass:meta";\n@function a_b() {@return null}\n\nc {d: meta.function-exists(a-b)}\n',
  },
  {
    name: 'dash_insensitive/dash_to_underscore/output.css',
    data: 'c {\n  d: true;\n}\n',
  },
  {
    name: 'dash_insensitive/underscore_to_dash/input.scss',
    data: '@use "sass:meta";\n@function a-b() {@return null}\n\nc {d: meta.function-exists(a_b)}\n',
  },
  {
    name: 'dash_insensitive/underscore_to_dash/output.css',
    data: 'c {\n  d: true;\n}\n',
  },
  {
    name: 'escape/unquoted/normalized/input.scss',
    data: '@use "sass:meta";\n@function \\$() {@return null}\na {b: meta.function-exists(\\$)}\n',
  },
  {
    name: 'escape/unquoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'escape/unquoted/non_normalized/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@function \\$() {@return null}\na {b: meta.function-exists(unquoted("\\\\24"))}\n',
  },
  {
    name: 'escape/unquoted/non_normalized/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'escape/unquoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will throw an error or\nthe unquoted string `unquoted("\\\\24")` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.function-exists(unquoted("\\\\24"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'escape/unquoted/dash_insensitive/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@function a-b() {@return null}\nc {d: meta.function-exists(unquoted("a\\\\5f b"))}\n',
  },
  {
    name: 'escape/unquoted/dash_insensitive/output.css',
    data: 'c {\n  d: false;\n}\n',
  },
  {
    name: 'escape/unquoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will throw an error or\nthe unquoted string `unquoted("a\\\\5f b")` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | c {d: meta.function-exists(unquoted("a\\\\5f b"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'escape/unquoted/semantic/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@function \\$() {@return null}\na {b: meta.function-exists(string.unquote("$"))}\n',
  },
  {
    name: 'escape/unquoted/semantic/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'escape/unquoted/semantic/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will throw an error or\nthe unquoted string `$` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.function-exists(string.unquote("$"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'escape/quoted/normalized/input.scss',
    data: '@use "sass:meta";\n@function \\$() {@return null}\na {b: meta.function-exists("\\\\$")}\n',
  },
  {
    name: 'escape/quoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'escape/quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will interpret the\nquoted string "\\\\$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.function-exists(\\\\\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.function-exists("\\\\$")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'escape/quoted/non_normalized/input.scss',
    data: '@use "sass:meta";\n@function \\$() {@return null}\na {b: meta.function-exists("\\\\24")}\n',
  },
  {
    name: 'escape/quoted/non_normalized/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'escape/quoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will interpret the\nquoted string "\\\\24" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.function-exists(\\\\24))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.function-exists("\\\\24")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'escape/quoted/dash_insensitive/input.scss',
    data: '@use "sass:meta";\n@function a-b() {@return null}\nc {d: meta.function-exists("a\\\\5f b")}\n',
  },
  {
    name: 'escape/quoted/dash_insensitive/output.css',
    data: 'c {\n  d: false;\n}\n',
  },
  {
    name: 'escape/quoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will interpret the\nquoted string "a\\\\5f b" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.function-exists(a\\\\5f\\ b))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {d: meta.function-exists("a\\\\5f b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'escape/quoted/semantic/input.scss',
    data: '@use "sass:meta";\n@function \\$() {@return null}\na {b: meta.function-exists("$")}\n',
  },
  {
    name: 'escape/quoted/semantic/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'escape/quoted/semantic/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.function-exists() will interpret the\nquoted string "$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.function-exists(\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.function-exists("$")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'non_existent/input.scss',
    data: '@use "sass:meta";\na {\n  b: meta.function-exists(non-existent);\n}\n',
  },
  {
    name: 'non_existent/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
]
