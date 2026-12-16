// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/bounds.hrx

export default [
  {
    name: 'too_low/input.scss',
    data: 'a {b: mix(red, blue, -0.001%)}\n',
  },
  {
    name: 'too_low/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, -0.001%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $weight: Expected -0.001% to be within 0% and 100%.\n  ,\n1 | a {b: mix(red, blue, -0.001%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'too_high/input.scss',
    data: 'a {b: mix(red, blue, 100.001%)}\n',
  },
  {
    name: 'too_high/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, 100.001%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $weight: Expected 100.001% to be within 0% and 100%.\n  ,\n1 | a {b: mix(red, blue, 100.001%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
