// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/namespace.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("midstream", $with: (a: b));\n',
  },
  {
    name: '_midstream.scss',
    data: '@use "upstream";\nupstream.$a: c !default;\n',
  },
  {
    name: '_upstream.scss',
    data: '$a: d;\n',
  },
  {
    name: 'error',
    data: 'Error: $a was not declared with !default in the @used module.\n  ,\n2 | @include meta.load-css("midstream", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
