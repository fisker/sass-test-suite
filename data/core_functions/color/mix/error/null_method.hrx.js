// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/null_method.hrx

export default [
  {
    name: 'non_legacy/color1/input.scss',
    data: 'a {b: mix(lch(20% -20 0), red)}\n',
  },
  {
    name: 'non_legacy/color1/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(lch(20% -20 0), red)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $color1: To use color.mix() with non-legacy color lch(20% 0 0deg), you must provide a $method.\n  ,\n1 | a {b: mix(lch(20% -20 0), red)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'non_legacy/color2/input.scss',
    data: 'a {b: mix(red, lch(20% -20 0))}\n',
  },
  {
    name: 'non_legacy/color2/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, lch(20% -20 0))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $color2: To use color.mix() with non-legacy color lch(20% 0 0deg), you must provide a $method.\n  ,\n1 | a {b: mix(red, lch(20% -20 0))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
