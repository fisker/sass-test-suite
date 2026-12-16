// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/units.hrx

export default [
  {
    name: 'percent/and_known/input.scss',
    data: 'a {b: calc(1% + 1px)}\n',
  },
  {
    name: 'percent/and_known/output.css',
    data: 'a {\n  b: calc(1% + 1px);\n}\n',
  },
  {
    name: 'percent/and_unknown/input.scss',
    data: 'a {b: calc(1% + 1unknown)}\n',
  },
  {
    name: 'percent/and_unknown/output.css',
    data: 'a {\n  b: calc(1% + 1unknown);\n}\n',
  },
  {
    name: 'unknown/and_known/input.scss',
    data: 'a {b: calc(1unknown + 1px)}\n',
  },
  {
    name: 'unknown/and_known/output.css',
    data: 'a {\n  b: calc(1unknown + 1px);\n}\n',
  },
  {
    name: 'unknown/and_unknown/input.scss',
    data: 'a {b: calc(1unknown + 1other)}\n',
  },
  {
    name: 'unknown/and_unknown/output.css',
    data: 'a {\n  b: calc(1unknown + 1other);\n}\n',
  },
  {
    name: 'denominators/input.scss',
    data: 'a {b: calc(1/2px + 1/4px) * 1px}\n',
  },
  {
    name: 'denominators/output.css',
    data: 'a {\n  b: 0.75;\n}\n',
  },
  {
    name: 'multiplication/input.scss',
    data: '@use "sass:math";\na {b: math.div(calc(2px * 3px), 4px)}\n',
  },
  {
    name: 'multiplication/output.css',
    data: 'a {\n  b: 1.5px;\n}\n',
  },
  {
    name: 'division/input.scss',
    data: 'a {b: calc(1px / 2px)}\n',
  },
  {
    name: 'division/output.css',
    data: 'a {\n  b: 0.5;\n}\n',
  },
]
