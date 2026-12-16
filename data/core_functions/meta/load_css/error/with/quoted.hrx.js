// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/quoted.hrx

export default [
  {
    name: 'non_normalized/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: ("\\\\24": override));\n',
  },
  {
    name: 'non_normalized/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nquoted string "\\\\24" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.load-css(..., $with: (\\\\24: ...)))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | @include meta.load-css("other", $with: ("\\\\24": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:1  root stylesheet\n\nError: $\\24 was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("other", $with: ("\\\\24": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
  {
    name: 'dash_insensitive/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: ("a\\\\5f b": override));\n',
  },
  {
    name: 'dash_insensitive/_other.scss',
    data: '$a-b: original !default;\nc {d: $a-b}\n',
  },
  {
    name: 'dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nquoted string "a\\\\5f b" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.load-css(..., $with: (a\\\\5f\\ b: ...)))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | @include meta.load-css("other", $with: ("a\\\\5f b": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:1  root stylesheet\n\nError: $a\\5f b was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("other", $with: ("a\\\\5f b": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
  {
    name: 'semantic/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: ("$": override));\n',
  },
  {
    name: 'semantic/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'semantic/error',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nquoted string "$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.load-css(..., $with: (\\$: ...)))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | @include meta.load-css("other", $with: ("$": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:1  root stylesheet\n\nError: $$ was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("other", $with: ("$": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
