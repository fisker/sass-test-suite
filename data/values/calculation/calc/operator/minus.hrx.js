// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/minus.hrx

export default [
  {
    name: 'simplified/input.scss',
    data: 'a {b: calc(1px - 2px)}\n',
  },
  {
    name: 'simplified/output.css',
    data: 'a {\n  b: -1px;\n}\n',
  },
  {
    name: 'preserved/number/input.scss',
    data: 'a {b: calc(1px - 2%)}\n',
  },
  {
    name: 'preserved/number/output.css',
    data: 'a {\n  b: calc(1px - 2%);\n}\n',
  },
  {
    name: 'preserved/multiplication/input.scss',
    data: 'a {b: calc(1px - (2% * var(--c)))}\n',
  },
  {
    name: 'preserved/multiplication/output.css',
    data: 'a {\n  b: calc(1px - 2% * var(--c));\n}\n',
  },
  {
    name: 'preserved/division/input.scss',
    data: 'a {b: calc(1px - (2% / var(--c)))}\n',
  },
  {
    name: 'preserved/division/output.css',
    data: 'a {\n  b: calc(1px - 2% / var(--c));\n}\n',
  },
  {
    name: 'preserved/plus/input.scss',
    data: 'a {b: calc(1px - (2% + var(--c)))}\n',
  },
  {
    name: 'preserved/plus/output.css',
    data: 'a {\n  b: calc(1px - (2% + var(--c)));\n}\n',
  },
  {
    name: 'preserved/minus/input.scss',
    data: 'a {b: calc(1px - (2% - var(--c)))}\n',
  },
  {
    name: 'preserved/minus/output.css',
    data: 'a {\n  b: calc(1px - (2% - var(--c)));\n}\n',
  },
]
