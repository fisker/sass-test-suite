// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/with/escape.hrx

export default [
  {
    name: 'unquoted/normalized/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: (\\$: override));\n',
  },
  {
    name: 'unquoted/normalized/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'unquoted/normalized/output.css',
    data: 'a {\n  b: override;\n}\n',
  },
  {
    name: 'quoted/normalized/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: ("\\\\$": override));\n',
  },
  {
    name: 'quoted/normalized/_other.scss',
    data: '$\\$: original !default;\na {b: $\\$}\n',
  },
  {
    name: 'quoted/normalized/output.css',
    data: 'a {\n  b: override;\n}\n',
  },
  {
    name: 'quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: meta.load-css() will interpret the\nquoted string "\\\\$" as the semantic value of an identifier\nin Dart Sass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: meta.load-css(..., $with: (\\\\\\$: ...)))\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | @include meta.load-css("other", $with: ("\\\\$": override));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:1  root stylesheet\n',
  },
]
