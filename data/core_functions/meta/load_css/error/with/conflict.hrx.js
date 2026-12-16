// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/conflict.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("midstream", $with: (a: b));\n',
  },
  {
    name: '_midstream.scss',
    data: '@use "left" as *;\n@use "right" as *;\n\n$a: c !default;\n',
  },
  {
    name: '_left.scss',
    data: '$a: left;\n',
  },
  {
    name: '_right.scss',
    data: '$a: right;\n',
  },
  {
    name: 'error',
    data: 'Error: This variable is available from multiple global modules.\n    ,--> _midstream.scss\n1   | @use "left" as *;\n    | ================ includes variable\n2   | @use "right" as *;\n    | ================= includes variable\n... |\n4   | $a: c !default;\n    | ^^^^^^^^^^^^^^ variable use\n    \'\n    ,--> input.scss\n2   | @include meta.load-css("midstream", $with: (a: b));\n    | ================================================== invocation\n    \'\n  _midstream.scss 4:1  load-css()\n  input.scss 2:1       root stylesheet\n',
  },
]
