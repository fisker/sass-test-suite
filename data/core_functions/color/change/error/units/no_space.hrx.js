// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/change/error/units/no_space.hrx

export default [
  {
    name: 'alpha/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $alpha: 0.5px)}\n',
  },
  {
    name: 'alpha/unknown/error',
    data: "Error: $alpha: 0.5px must have no units or unit %\n  ,\n2 | a {b: color.change(red, $alpha: 0.5px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
