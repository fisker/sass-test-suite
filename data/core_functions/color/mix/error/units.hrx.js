// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/units.hrx

export default [
  {
    name: 'weight/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 50)}\n',
  },
  {
    name: 'weight/unitless/error',
    data: "Error: $weight: Expected 50 to have unit %.\n  ,\n2 | a {b: color.mix(#91e16f, #0144bf, 50)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'weight/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 50px)}\n',
  },
  {
    name: 'weight/unknown/error',
    data: "Error: $weight: Expected 50px to have unit %.\n  ,\n2 | a {b: color.mix(#91e16f, #0144bf, 50px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
