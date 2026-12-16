// https://github.com/sass/sass-spec/blob/HEAD/spec/values/numbers/negative_zero.hrx

export default [
  {
    name: 'unitless/input.scss',
    data: 'a {b: -0}\n',
  },
  {
    name: 'unitless/output.css',
    data: 'a {\n  b: -0;\n}\n',
  },
  {
    name: 'single_unit/input.scss',
    data: 'a {b: -0px}\n',
  },
  {
    name: 'single_unit/output.css',
    data: 'a {\n  b: -0px;\n}\n',
  },
  {
    name: 'multiple_numerator_units/input.scss',
    data: 'a {b: -0px * 1em}\n',
  },
  {
    name: 'multiple_numerator_units/output.css',
    data: 'a {\n  b: calc(-0px * 1em);\n}\n',
  },
  {
    name: 'denominator_unit/input.scss',
    data: "@use 'sass:math';\na {b: math.div(-0, 1px)}\n",
  },
  {
    name: 'denominator_unit/output.css',
    data: 'a {\n  b: calc(-0 / 1px);\n}\n',
  },
  {
    name: 'numerator_and_denominator_unit/input.scss',
    data: "@use 'sass:math';\na {b: math.div(-0px, 1em)}\n",
  },
  {
    name: 'numerator_and_denominator_unit/output.css',
    data: 'a {\n  b: calc(-0px / 1em);\n}\n',
  },
]
