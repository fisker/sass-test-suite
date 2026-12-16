// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/extra_character_end.hrx

export default [
  {
    name: 'input.scss',
    data: 'a {b: mix(red, blue, $method: hsl longer hue.)}\n',
  },
  {
    name: 'error',
    data: "Error: Expected identifier.\n  ,\n1 | a {b: mix(red, blue, $method: hsl longer hue.)}\n  |                                              ^\n  '\n  input.scss 1:46  root stylesheet\n",
  },
]
