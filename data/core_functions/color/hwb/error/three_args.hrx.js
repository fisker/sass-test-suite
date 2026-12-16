// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/hwb/error/three_args.hrx

export default [
  {
    name: 'type/hue/input.scss',
    data: '@use "sass:color";\na {b: color.hwb("foo", 100%, 50%)}\n',
  },
  {
    name: 'type/hue/error',
    data: 'Error: Expected hue channel to be a number, was "foo".\n  ,\n2 | a {b: color.hwb("foo", 100%, 50%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'type/whiteness/input.scss',
    data: '@use "sass:color";\na {b: color.hwb(0, "foo", 50%)}\n',
  },
  {
    name: 'type/whiteness/error',
    data: 'Error: Expected whiteness channel to be a number, was "foo".\n  ,\n2 | a {b: color.hwb(0, "foo", 50%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'type/blackness/input.scss',
    data: '@use "sass:color";\na {b: color.hwb(0, 100%, "foo")}\n',
  },
  {
    name: 'type/blackness/error',
    data: 'Error: Expected blackness channel to be a number, was "foo".\n  ,\n2 | a {b: color.hwb(0, 100%, "foo")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'units/hue/non_angle/input.scss',
    data: '@use "sass:color";\na {b: color.hwb(1in, 30%, 40%)}\n',
  },
  {
    name: 'units/hue/non_angle/error',
    data: "Error: Expected 1in to have an angle unit (deg, grad, rad, turn).\n  ,\n2 | a {b: color.hwb(1in, 30%, 40%)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
