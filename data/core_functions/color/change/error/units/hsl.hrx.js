// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/change/error/units/hsl.hrx

export default [
  {
    name: 'hue/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 60in)}\n',
  },
  {
    name: 'hue/unknown/error',
    data: "Error: Expected 60in to have an angle unit (deg, grad, rad, turn).\n  ,\n2 | a {b: color.change(red, $hue: 60in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'saturation/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $saturation: 50)}\n',
  },
  {
    name: 'saturation/unitless/error',
    data: "Error: $saturation: Expected 50 to have unit %.\n  ,\n2 | a {b: color.change(red, $saturation: 50)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'saturation/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $saturation: 50in)}\n',
  },
  {
    name: 'saturation/unknown/error',
    data: "Error: $saturation: Expected 50in to have unit %.\n  ,\n2 | a {b: color.change(red, $saturation: 50in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'lightness/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 30)}\n',
  },
  {
    name: 'lightness/unitless/error',
    data: "Error: $lightness: Expected 30 to have unit %.\n  ,\n2 | a {b: color.change(red, $lightness: 30)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'lightness/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 30in)}\n',
  },
  {
    name: 'lightness/unknown/error',
    data: "Error: $lightness: Expected 30in to have unit %.\n  ,\n2 | a {b: color.change(red, $lightness: 30in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
