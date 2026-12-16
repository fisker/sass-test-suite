// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/at-error/feature-test.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@if meta.feature-exists(at-error) {\n  div {\n    feature: true;\n  }\n}\n',
  },
  {
    name: 'error',
    data: "Error: Undefined function.\n  ,\n2 | @if meta.feature-exists(at-error) {\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:5  root stylesheet\n",
  },
]
