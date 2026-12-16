// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/math/div.hrx

export default [
  {
    name: 'unitless/whole/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, 3)}\n',
  },
  {
    name: 'unitless/whole/output.css',
    data: 'a {\n  b: 2;\n}\n',
  },
  {
    name: 'unitless/fraction/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, 5)}\n',
  },
  {
    name: 'unitless/fraction/output.css',
    data: 'a {\n  b: 1.2;\n}\n',
  },
  {
    name: 'unitless/named/input.scss',
    data: '@use "sass:math";\na {b: math.div($number2: 3, $number1: 6)}\n',
  },
  {
    name: 'unitless/named/output.css',
    data: 'a {\n  b: 2;\n}\n',
  },
  {
    name: 'unit/README.md',
    data: 'More thorough specs for unit arithmetic in Sass live in spec/values/numbers.\nThese specs are just designed to verify that the `math.div()` function produces\nthe appropriate numbers.\n',
  },
  {
    name: 'unit/numerator/input.scss',
    data: '@use "sass:math";\na {b: math.div(6px, 3)}\n',
  },
  {
    name: 'unit/numerator/output.css',
    data: 'a {\n  b: 2px;\n}\n',
  },
  {
    name: 'unit/denominator/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, 3px) * 1px}\n',
  },
  {
    name: 'unit/denominator/output.css',
    data: 'a {\n  b: 2;\n}\n',
  },
  {
    name: 'unit/same/input.scss',
    data: '@use "sass:math";\na {b: math.div(6px, 3px)}\n',
  },
  {
    name: 'unit/same/output.css',
    data: 'a {\n  b: 2;\n}\n',
  },
  {
    name: 'unit/compatible/input.scss',
    data: '@use "sass:math";\na {b: math.div(6in, 3px)}\n',
  },
  {
    name: 'unit/compatible/output.css',
    data: 'a {\n  b: 192;\n}\n',
  },
  {
    name: 'unit/incompatible/input.scss',
    data: '@use "sass:math";\na {b: math.div(6in, 3s) * 1s}\n',
  },
  {
    name: 'unit/incompatible/output.css',
    data: 'a {\n  b: 2in;\n}\n',
  },
  {
    name: 'unit/unknown/input.scss',
    data: '@use "sass:math";\na {b: math.div(6c, 3d) * 1d}\n',
  },
  {
    name: 'unit/unknown/output.css',
    data: 'a {\n  b: 2c;\n}\n',
  },
  {
    name: 'non_numeric/numerator/calculation/input.scss',
    data: '@use "sass:math";\na {b: math.div(calc(1px + 1%), 3)}\n',
  },
  {
    name: 'non_numeric/numerator/calculation/output.css',
    data: 'a {\n  b: calc(1px + 1%)/3;\n}\n',
  },
  {
    name: 'non_numeric/numerator/calculation/warning',
    data: "WARNING: math.div() will only support number arguments in a future release.\nUse list.slash() instead for a slash separator.\n\n  ,\n2 | a {b: math.div(calc(1px + 1%), 3)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'non_numeric/denominator/string/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, b)}\n',
  },
  {
    name: 'non_numeric/denominator/string/output.css',
    data: 'a {\n  b: 6/b;\n}\n',
  },
  {
    name: 'non_numeric/denominator/string/warning',
    data: "WARNING: math.div() will only support number arguments in a future release.\nUse list.slash() instead for a slash separator.\n\n  ,\n2 | a {b: math.div(6, b)}\n  |       ^^^^^^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'non_numeric/denominator/calculation/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, calc(1px + 1%))}\n',
  },
  {
    name: 'non_numeric/denominator/calculation/output.css',
    data: 'a {\n  b: 6/calc(1px + 1%);\n}\n',
  },
  {
    name: 'non_numeric/denominator/calculation/warning',
    data: "WARNING: math.div() will only support number arguments in a future release.\nUse list.slash() instead for a slash separator.\n\n  ,\n2 | a {b: math.div(6, calc(1px + 1%))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/too_few_args/input.scss',
    data: '@use "sass:math";\na {b: math.div(6)}\n',
  },
  {
    name: 'error/too_few_args/error',
    data: "Error: Missing argument $number2.\n  ,--> input.scss\n2 | a {b: math.div(6)}\n  |       ^^^^^^^^^^^ invocation\n  '\n  ,--> sass:math\n1 | @function div($number1, $number2) {\n  |           ======================= declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/too_many_args/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, 3, 1)}\n',
  },
  {
    name: 'error/too_many_args/error',
    data: "Error: Only 2 arguments allowed, but 3 were passed.\n  ,--> input.scss\n2 | a {b: math.div(6, 3, 1)}\n  |       ^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:math\n1 | @function div($number1, $number2) {\n  |           ======================= declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/non_numeric/numerator/string/input.scss',
    data: '@use "sass:math";\na {b: math.div(b, 3)}\n',
  },
  {
    name: 'error/non_numeric/numerator/string/output.css',
    data: 'a {\n  b: b/3;\n}\n',
  },
  {
    name: 'error/non_numeric/numerator/string/warning',
    data: "WARNING: math.div() will only support number arguments in a future release.\nUse list.slash() instead for a slash separator.\n\n  ,\n2 | a {b: math.div(b, 3)}\n  |       ^^^^^^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/non_numeric/numerator/color/input.scss',
    data: '@use "sass:math";\na {b: math.div(red, 3)}\n',
  },
  {
    name: 'error/non_numeric/numerator/color/error',
    data: 'Error: Undefined operation "red / 3".\n  ,\n2 | a {b: math.div(red, 3)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/non_numeric/denominator/color/input.scss',
    data: '@use "sass:math";\na {b: math.div(6, red)}\n',
  },
  {
    name: 'error/non_numeric/denominator/color/error',
    data: 'Error: Undefined operation "6 / red".\n  ,\n2 | a {b: math.div(6, red)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/non_numeric/both/color/input.scss',
    data: '@use "sass:math";\na {b: math.div(red, blue)}\n',
  },
  {
    name: 'error/non_numeric/both/color/error',
    data: 'Error: Undefined operation "red / blue".\n  ,\n2 | a {b: math.div(red, blue)}\n  |       ^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
]
