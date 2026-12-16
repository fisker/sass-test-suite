// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/adjust/error/units/hsl.hrx

export default [
  {
    name: 'hue/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $hue: 60in)}\n',
  },
  {
    name: 'hue/unknown/error',
    data: "Error: $hue: Expected 60in to have an angle unit (deg, grad, rad, turn).\n  ,\n2 | a {b: color.adjust(red, $hue: 60in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'saturation/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $saturation: -10)}\n',
  },
  {
    name: 'saturation/unitless/error',
    data: 'Error: $saturation: Expected -10 to have unit "%".\n  ,\n2 | a {b: color.adjust(red, $saturation: -10)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'saturation/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $saturation: -10in)}\n',
  },
  {
    name: 'saturation/unknown/error',
    data: 'Error: $saturation: Expected -10in to have unit "%".\n  ,\n2 | a {b: color.adjust(red, $saturation: -10in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'lightness/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $lightness: 10)}\n',
  },
  {
    name: 'lightness/unitless/error',
    data: 'Error: $lightness: Expected 10 to have unit "%".\n  ,\n2 | a {b: color.adjust(red, $lightness: 10)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'lightness/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $lightness: 10in)}\n',
  },
  {
    name: 'lightness/unknown/error',
    data: 'Error: $lightness: Expected 10in to have unit "%".\n  ,\n2 | a {b: color.adjust(red, $lightness: 10in)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'alpha/unknown/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $alpha: -0.3px)}\n',
  },
  {
    name: 'alpha/unknown/error',
    data: 'Error: $alpha: Expected -0.3px to have unit "%" or no units.\n  ,\n2 | a {b: color.adjust(red, $alpha: -0.3px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
]
