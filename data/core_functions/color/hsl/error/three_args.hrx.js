// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/hsl/error/three_args.hrx

export default [
  {
    name: 'type/hue/input.scss',
    data: 'a {\n  b: hsl("foo", 100%, 50%);\n}\n',
  },
  {
    name: 'type/hue/error',
    data: 'Error: $hue: "foo" is not a number.\n  ,\n2 |   b: hsl("foo", 100%, 50%);\n  |      ^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:6  root stylesheet\n',
  },
  {
    name: 'type/saturation/input.scss',
    data: 'a {\n  b: hsl(0, "foo", 50%);\n}\n',
  },
  {
    name: 'type/saturation/error',
    data: 'Error: $saturation: "foo" is not a number.\n  ,\n2 |   b: hsl(0, "foo", 50%);\n  |      ^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:6  root stylesheet\n',
  },
  {
    name: 'type/lightness/input.scss',
    data: 'a {\n  b: hsl(0, 100%, "foo");\n}\n',
  },
  {
    name: 'type/lightness/error',
    data: 'Error: $lightness: "foo" is not a number.\n  ,\n2 |   b: hsl(0, 100%, "foo");\n  |      ^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:6  root stylesheet\n',
  },
  {
    name: 'units/hue/unknown/input.scss',
    data: 'a {b: hsl(60in, 100%, 50%)}\n',
  },
  {
    name: 'units/hue/unknown/error',
    data: "Error: Expected 60in to have an angle unit (deg, grad, rad, turn).\n  ,\n1 | a {b: hsl(60in, 100%, 50%)}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'units/saturation/unitless/input.scss',
    data: 'a {b: hsl(0, 50, 50%)}\n',
  },
  {
    name: 'units/saturation/unitless/error',
    data: "Error: $saturation: Expected 50 to have unit %.\n  ,\n1 | a {b: hsl(0, 50, 50%)}\n  |       ^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'units/saturation/unknown/input.scss',
    data: 'a {b: hsl(0, 50in, 50%)}\n',
  },
  {
    name: 'units/saturation/unknown/error',
    data: "Error: $saturation: Expected 50in to have unit %.\n  ,\n1 | a {b: hsl(0, 50in, 50%)}\n  |       ^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'units/lightness/unitless/input.scss',
    data: 'a {b: hsl(0, 100%, 50)}\n',
  },
  {
    name: 'units/lightness/unitless/error',
    data: "Error: $lightness: Expected 50 to have unit %.\n  ,\n1 | a {b: hsl(0, 100%, 50)}\n  |       ^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'units/lightness/unknown/input.scss',
    data: 'a {b: hsl(0, 100%, 50in)}\n',
  },
  {
    name: 'units/lightness/unknown/error',
    data: "Error: $lightness: Expected 50in to have unit %.\n  ,\n1 | a {b: hsl(0, 100%, 50in)}\n  |       ^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
