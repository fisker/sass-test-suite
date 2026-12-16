// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/extra_character_start.hrx

export default [
  {
    name: 'input.scss',
    data: 'a {b: mix(red, blue, $method: ,hsl longer hue)}\n',
  },
  {
    name: 'error',
    data: "Error: Expected expression.\n  ,\n1 | a {b: mix(red, blue, $method: ,hsl longer hue)}\n  |                               ^\n  '\n  input.scss 1:31  root stylesheet\n",
  },
]
