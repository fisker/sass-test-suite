// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/unquoted.hrx

export default [
  {
    name: 'non_normalized/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@include meta.load-css("other", $with: (string.unquote("\\\\24"): override));\n',
  },
  {
    name: 'non_normalized/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nunquoted string `\\24` as its value with escapes resolved in Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string in canonical form instead:\n\nSuggestion: meta.load-css(..., $with: (\\$: ...))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("\\\\24"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:1  root stylesheet\n\nError: $\\24 was not declared with !default in the @used module.\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("\\\\24"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'dash_insensitive/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@include meta.load-css("other", $with: (string.unquote("a\\\\5f b"): override));\n',
  },
  {
    name: 'dash_insensitive/_other.scss',
    data: '$a-b: original !default;\nc {d: $a-b}\n',
  },
  {
    name: 'dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nunquoted string `a\\5f b` as its value with escapes resolved in Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string in canonical form instead:\n\nSuggestion: meta.load-css(..., $with: (a_b: ...))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("a\\\\5f b"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:1  root stylesheet\n\nError: $a\\5f b was not declared with !default in the @used module.\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("a\\\\5f b"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'semantic/input.scss',
    data: '@use "sass:meta";\n@use "sass:string";\n@include meta.load-css("other", $with: (string.unquote("$"): override));\n',
  },
  {
    name: 'semantic/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'semantic/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will throw an error or\nthe unquoted string `$` in Dart Sass 3.0.0 because it\nisn\'t a valid CSS identifier.\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("$"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:1  root stylesheet\n\nError: $$ was not declared with !default in the @used module.\n  ,\n3 | @include meta.load-css("other", $with: (string.unquote("$"): override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
]
