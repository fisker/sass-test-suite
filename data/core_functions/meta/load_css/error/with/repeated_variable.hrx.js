// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/repeated_variable.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: (a-b: c, a_b: c));\n',
  },
  {
    name: '_other.scss',
    data: '$a-b: c !default;\n',
  },
  {
    name: 'error',
    data: 'Error: The variable $a_b was configured twice.\n  ,\n2 | @include meta.load-css("other", $with: (a-b: c, a_b: c));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
