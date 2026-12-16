// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/get_module.hrx

export default [
  {
    name: 'user_defined/input.scss',
    data: '@use "sass:meta";\n@use "other";\na {b: meta.global-variable-exists("other", $module: meta.get-module("other"))}\n',
  },
  {
    name: 'user_defined/_other.scss',
    data: '$other: c;\n',
  },
  {
    name: 'user_defined/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'built_in/input.scss',
    data: '@use "sass:meta";\n@use "sass:math";\na {b: meta.global-variable-exists("e", $module: meta.get-module("math"))}\n',
  },
  {
    name: 'built_in/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'meta/inspect/namespace/input.scss',
    data: '@use "sass:meta";\na {b: meta.inspect(meta.get-module(meta))};\n',
  },
  {
    name: 'meta/inspect/namespace/output.css',
    data: 'a {\n  b: get-module("meta");\n}\n',
  },
  {
    name: 'meta/inspect/no_namespace/input.scss',
    data: '@use "sass:meta";\n@use "1" as one;\na {b: meta.inspect(meta.get-module(one))};\n',
  },
  {
    name: 'meta/inspect/no_namespace/_1.scss',
    data: '',
  },
  {
    name: 'meta/inspect/no_namespace/output.css',
    data: 'a {\n  b: get-module();\n}\n',
  },
  {
    name: 'meta/type_of/input.scss',
    data: '@use "sass:meta";\na {b: meta.type-of(meta.get-module(meta))};\n',
  },
  {
    name: 'meta/type_of/output.css',
    data: 'a {\n  b: module;\n}\n',
  },
  {
    name: 'equality/same_value/input.scss',
    data: '@use "sass:meta";\n$meta: meta.get-module(meta);\na {b: $meta == $meta}\n',
  },
  {
    name: 'equality/same_value/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'equality/built_in/same/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module(meta) == meta.get-module(meta)}\n',
  },
  {
    name: 'equality/built_in/same/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'equality/built_in/different/input.scss',
    data: '@use "sass:meta";\n@use "sass:color";\na {b: meta.get-module(meta) == meta.get-module(color)}\n',
  },
  {
    name: 'equality/built_in/different/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'equality/user_defined/same/input.scss',
    data: '@use "sass:meta";\n@use "other";\na {b: meta.get-module(other) == meta.get-module(other)}\n',
  },
  {
    name: 'equality/user_defined/same/_other.scss',
    data: '',
  },
  {
    name: 'equality/user_defined/same/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'equality/user_defined/different/input.scss',
    data: '@use "sass:meta";\n@use "left";\n@use "right";\na {b: meta.get-module(left) == meta.get-module(right)}\n',
  },
  {
    name: 'equality/user_defined/different/_left.scss',
    data: '',
  },
  {
    name: 'equality/user_defined/different/_right.scss',
    data: '',
  },
  {
    name: 'equality/user_defined/different/output.css',
    data: 'a {\n  b: false;\n}\n',
  },
  {
    name: 'escape/unquoted/normalized/input.scss',
    data: '@use "sass:math" as \\$;\n@use "sass:meta";\na {b: meta.global-variable-exists("e", $module: meta.get-module(\\$))}\n',
  },
  {
    name: 'escape/unquoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'escape/quoted/normalized/input.scss',
    data: '@use "sass:math" as \\$;\n@use "sass:meta";\na {b: meta.global-variable-exists("e", $module: meta.get-module("\\\\$"))}\n',
  },
  {
    name: 'escape/quoted/normalized/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'escape/quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nquoted string "\\\\$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.get-module(\\\\\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.global-variable-exists("e", $module: meta.get-module("\\\\$"))}\n  |                                                 ^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:49  root stylesheet\n',
  },
  {
    name: 'named/input.scss',
    data: '@use "sass:meta";\n@use "sass:math";\n\na {b: meta.global-variable-exists("e", $module: meta.get-module($module: "math"))}\n',
  },
  {
    name: 'named/output.css',
    data: 'a {\n  b: true;\n}\n',
  },
  {
    name: 'error/argument/type/module/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module(null)}\n',
  },
  {
    name: 'error/argument/type/module/error',
    data: "Error: $module: null is neither a string nor a module reference.\n  ,\n2 | a {b: meta.get-module(null)}\n  |       ^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/argument/too_few/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module()}\n',
  },
  {
    name: 'error/argument/too_few/error',
    data: "Error: Missing argument $module.\n  ,--> input.scss\n2 | a {b: meta.get-module()}\n  |       ^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @function get-module($module) {\n  |           =================== declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/argument/too_many/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module(c, d)}\n',
  },
  {
    name: 'error/argument/too_many/error',
    data: "Error: Only 1 argument allowed, but 2 were passed.\n  ,--> input.scss\n2 | a {b: meta.get-module(c, d)}\n  |       ^^^^^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @function get-module($module) {\n  |           =================== declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/non_existent/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module(does-not-exist)}\n',
  },
  {
    name: 'error/non_existent/error',
    data: 'Error: There is no module with namespace "does-not-exist".\n  ,\n2 | a {b: meta.get-module(does-not-exist)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/built_in_but_not_loaded/input.scss',
    data: '@use "sass:meta";\na {b: meta.get-module("color")}\n',
  },
  {
    name: 'error/built_in_but_not_loaded/error',
    data: 'Error: There is no module with namespace "color".\n  ,\n2 | a {b: meta.get-module("color")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/dash_sensitive/input.scss',
    data: '@use "sass:color" as a-b;\n@use "sass:meta";\nc {d: meta.get-module("a_b")}\n',
  },
  {
    name: 'error/dash_sensitive/error',
    data: 'Error: There is no module with namespace "a_b".\n  ,\n3 | c {d: meta.get-module("a_b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'error/escape/unquoted/non_normalized/input.scss',
    data: '@use "sass:color" as \\$;\n@use "sass:meta";\n@use "sass:string";\na {b: meta.get-module(string.unquote("\\\\24"))}\n',
  },
  {
    name: 'error/escape/unquoted/non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nunquoted string `\\24` as its value with escapes resolved in Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string in canonical form instead:\n\nSuggestion: meta.get-module(\\$)\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.get-module(string.unquote("\\\\24"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n\nError: There is no module with namespace "\\24".\n  ,\n4 | a {b: meta.get-module(string.unquote("\\\\24"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'error/escape/unquoted/dash_insensitive/input.scss',
    data: '@use "sass:color" as a-b;\n@use "sass:meta";\n@use "sass:string";\nc {d: meta.get-module(string.unquote("a\\\\5f b"))}\n',
  },
  {
    name: 'error/escape/unquoted/dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nunquoted string `a\\5f b` as its value with escapes resolved in Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string in canonical form instead:\n\nSuggestion: meta.get-module(a_b)\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | c {d: meta.get-module(string.unquote("a\\\\5f b"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n\nError: There is no module with namespace "a\\5f b".\n  ,\n4 | c {d: meta.get-module(string.unquote("a\\\\5f b"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'error/escape/unquoted/semantic/input.scss',
    data: '@use "sass:color" as \\$;\n@use "sass:meta";\n@use "sass:string";\na {b: meta.get-module(string.unquote("$"))}\n',
  },
  {
    name: 'error/escape/unquoted/semantic/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will throw an error or\nthe unquoted string `$` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | a {b: meta.get-module(string.unquote("$"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:7  root stylesheet\n\nError: There is no module with namespace "$".\n  ,\n4 | a {b: meta.get-module(string.unquote("$"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:7  root stylesheet\n',
  },
  {
    name: 'error/escape/quoted/non_normalized/input.scss',
    data: '@use "sass:color" as \\$;\n@use "sass:meta";\na {b: meta.get-module("\\\\24")}\n',
  },
  {
    name: 'error/escape/quoted/non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nquoted string "\\\\24" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.get-module(\\\\24))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.get-module("\\\\24")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n\nError: There is no module with namespace "\\24".\n  ,\n3 | a {b: meta.get-module("\\\\24")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'error/escape/quoted/dash_insensitive/input.scss',
    data: '@use "sass:color" as a-b;\n@use "sass:meta";\nc {d: meta.get-module("a\\\\5f b")}\n',
  },
  {
    name: 'error/escape/quoted/dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nquoted string "a\\\\5f b" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.get-module(a\\\\5f\\ b))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {d: meta.get-module("a\\\\5f b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n\nError: There is no module with namespace "a\\5f b".\n  ,\n3 | c {d: meta.get-module("a\\\\5f b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'error/escape/quoted/semantic/input.scss',
    data: '@use "sass:color" as \\$;\n@use "sass:meta";\na {b: meta.get-module("$")}\n',
  },
  {
    name: 'error/escape/quoted/semantic/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.get-module() will interpret the\nquoted string "$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.get-module(\\$))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | a {b: meta.get-module("$")}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n\nError: There is no module with namespace "$".\n  ,\n3 | a {b: meta.get-module("$")}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
]
