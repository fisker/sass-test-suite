// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/through_forward.hrx

export default [
  {
    name: 'show/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("used", $with: (a: b));\n',
  },
  {
    name: 'show/_used.scss',
    data: '@forward "forwarded" show $b;\n',
  },
  {
    name: 'show/_forwarded.scss',
    data: '$a: d !default;\n',
  },
  {
    name: 'show/error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("used", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
  {
    name: 'hide/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("used", $with: (a: b));\n',
  },
  {
    name: 'hide/_used.scss',
    data: '@forward "forwarded" hide $a;\n',
  },
  {
    name: 'hide/_forwarded.scss',
    data: '$a: d !default;\n',
  },
  {
    name: 'hide/error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("used", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
  {
    name: 'as/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("used", $with: (a: b));\n',
  },
  {
    name: 'as/_used.scss',
    data: '@forward "forwarded" as c-*;\n',
  },
  {
    name: 'as/_forwarded.scss',
    data: '$a: d !default;\n',
  },
  {
    name: 'as/error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("used", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
  {
    name: 'with/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("used", $with: (a: b));\n',
  },
  {
    name: 'with/_used.scss',
    data: '@forward "forwarded" with ($a: c);\n',
  },
  {
    name: 'with/_forwarded.scss',
    data: '$a: d !default;\n',
  },
  {
    name: 'with/error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("used", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
