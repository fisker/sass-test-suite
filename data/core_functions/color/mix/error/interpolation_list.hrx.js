// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/interpolation_list.hrx

export default [
  {
    name: 'separator/input.scss',
    data: 'a {b: mix(red, blue, $method: hsl, longer hue)}\n',
  },
  {
    name: 'separator/error',
    data: "Error: Positional arguments must come before keyword arguments.\n  ,\n1 | a {b: mix(red, blue, $method: hsl, longer hue)}\n  |                                    ^^^^^^^^^^\n  '\n  input.scss 1:36  root stylesheet\n",
  },
  {
    name: 'slash/input.scss',
    data: 'a {b: mix(red, blue, $method: hsl/longer/hue)}\n',
  },
  {
    name: 'slash/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, $method: hsl/longer/hue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 1:7  root stylesheet\n\nError: $method: Expected a space-separated list, was (hsl / longer / hue)\n  ,\n1 | a {b: mix(red, blue, $method: hsl/longer/hue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'quoted/input.scss',
    data: 'a {b: mix(red, blue, $method: "hsl longer hue")}\n',
  },
  {
    name: 'quoted/error',
    data: 'DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, $method: "hsl longer hue")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 1:7  root stylesheet\n\nError: $method: Expected "hsl longer hue" to be an unquoted string.\n  ,\n1 | a {b: mix(red, blue, $method: "hsl longer hue")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 1:7  root stylesheet\n',
  },
]
