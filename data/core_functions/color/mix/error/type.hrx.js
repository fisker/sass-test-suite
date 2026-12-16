// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/type.hrx

export default [
  {
    name: 'color1/input.scss',
    data: 'a {b: mix(1, blue)}\n',
  },
  {
    name: 'color1/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(1, blue)}\n  |       ^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $color1: 1 is not a color.\n  ,\n1 | a {b: mix(1, blue)}\n  |       ^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'color2/input.scss',
    data: 'a {b: mix(red, 1)}\n',
  },
  {
    name: 'color2/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, 1)}\n  |       ^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $color2: 1 is not a color.\n  ,\n1 | a {b: mix(red, 1)}\n  |       ^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'weight/input.scss',
    data: 'a {b: mix(red, blue, green)}\n',
  },
  {
    name: 'weight/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, green)}\n  |       ^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $weight: green is not a number.\n  ,\n1 | a {b: mix(red, blue, green)}\n  |       ^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
