// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/undefined.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: '_other.scss',
    data: '// This file defines no variables.\n',
  },
  {
    name: 'error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("other", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
