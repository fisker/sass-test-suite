// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/invalid_method.hrx

export default [
  {
    name: 'wrong_hue_keyword/input.scss',
    data: 'a {b: mix(red, blue, $method: hsl longer shade)}\n',
  },
  {
    name: 'wrong_hue_keyword/error',
    data: 'DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: mix(red, blue, $method: hsl longer shade)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 1:7  root stylesheet\n\nError: $method: Expected unquoted string "hue" at the end of (hsl longer shade), was shade.\n  ,\n1 | a {b: mix(red, blue, $method: hsl longer shade)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 1:7  root stylesheet\n',
  },
  {
    name: 'unsupported/input.scss',
    data: '// "specified" was a method in an earlier draft of CSS Colors 4, but it was\n// dropped because it required implementations to lazily normalize hues.\na {b: mix(red, blue, $method: hsl specified hue)}\n',
  },
  {
    name: 'unsupported/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.mix instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n3 | a {b: mix(red, blue, $method: hsl specified hue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 3:7  root stylesheet\n\nError: $method: Unknown hue interpolation method specified.\n  ,\n3 | a {b: mix(red, blue, $method: hsl specified hue)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 3:7  root stylesheet\n",
  },
]
