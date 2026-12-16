// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/unknown_interpolation.hrx

export default [
  {
    name: 'input.scss',
    data: 'a {b: mix(red, blue, $method: lch longerhue)}\n',
  },
  {
    name: 'error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, $method: lch longerhue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $method: Unknown hue interpolation method longerhue.\n  ,\n1 | a {b: mix(red, blue, $method: lch longerhue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
