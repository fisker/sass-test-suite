// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/interpolation.hrx

export default [
  {
    name: 'number/input.scss',
    data: 'a {b: mix(red, blue, $method: hsl 1)}\n',
  },
  {
    name: 'number/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, $method: hsl 1)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $method: 1 is not a string.\n  ,\n1 | a {b: mix(red, blue, $method: hsl 1)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
