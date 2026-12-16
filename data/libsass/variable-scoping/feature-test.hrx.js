// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/variable-scoping/feature-test.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@if meta.feature-exists(global-variable-shadowing) {\n  div {\n    feature: true;\n  }\n}',
  },
  {
    name: 'error',
    data: "Error: Undefined function.\n  ,\n2 | @if meta.feature-exists(global-variable-shadowing) {\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:5  root stylesheet\n",
  },
]
