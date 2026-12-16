// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/global_variable_exists/escape.hrx

export default [
  {
    name: 'unquoted/normalized/input.scss',
    data: '@use "sass:meta";\n$\\$: null;\na {b: meta.global-variable-exists(\\$)}\n',
  },
  {
    name: 'unquoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'unquoted/non_normalized/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n$\\$: null;\na {b: meta.global-variable-exists(unquoted("\\\\24"))}\n',
  },
  {
    name: 'unquoted/non_normalized/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'unquoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will throw an error or\nthe unquoted string `unquoted("\\\\24")` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.global-variable-exists(unquoted("\\\\24"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'unquoted/dash_insensitive/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n$a-b: null;\nc {d: meta.global-variable-exists(unquoted("a\\\\5f b"))}\n',
  },
  {
    name: 'unquoted/dash_insensitive/output.css',
    data: 'c {\n  d: false;\n}\n',
  },
  {
    name: 'unquoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will throw an error or\nthe unquoted string `unquoted("a\\\\5f b")` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | c {d: meta.global-variable-exists(unquoted("a\\\\5f b"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'unquoted/semantic/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n$\\$: null;\na {b: meta.global-variable-exists(string.unquote("$"))}\n',
  },
  {
    name: 'unquoted/semantic/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'unquoted/semantic/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will throw an error or\nthe unquoted string `$` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.global-variable-exists(string.unquote("$"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'quoted/normalized/input.scss',
    data: '@use "sass:meta";\n$\\$: null;\na {b: meta.global-variable-exists("\\\\$")}\n',
  },
  {
    name: 'quoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will interpret the\nquoted string "\\\\$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.global-variable-exists(\\\\\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.global-variable-exists("\\\\$")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'quoted/non_normalized/input.scss',
    data: '@use "sass:meta";\n$\\$: null;\na {b: meta.global-variable-exists("\\\\24")}\n',
  },
  {
    name: 'quoted/non_normalized/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'quoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will interpret the\nquoted string "\\\\24" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.global-variable-exists(\\\\24))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.global-variable-exists("\\\\24")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'quoted/dash_insensitive/input.scss',
    data: '@use "sass:meta";\n$a-b: null;\nc {d: meta.global-variable-exists("a\\\\5f b")}\n',
  },
  {
    name: 'quoted/dash_insensitive/output.css',
    data: 'c {\n  d: false;\n}\n',
  },
  {
    name: 'quoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will interpret the\nquoted string "a\\\\5f b" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.global-variable-exists(a\\\\5f\\ b))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {d: meta.global-variable-exists("a\\\\5f b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'quoted/semantic/input.scss',
    data: '@use "sass:meta";\n$\\$: null;\na {b: meta.global-variable-exists("$")}\n',
  },
  {
    name: 'quoted/semantic/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'quoted/semantic/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.global-variable-exists() will interpret the\nquoted string "$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.global-variable-exists(\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.global-variable-exists("$")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n',
  },
]
