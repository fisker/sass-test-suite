// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/obsolete.hrx

export default [
  {
    name: 'meta/feature_exists/input.scss',
    data: '@use "sass:meta";\na {b: meta.feature-exists(c)}\n',
  },
  {
    name: 'meta/feature_exists/error',
    data: "Error: Undefined function.\n  ,\n2 | a {b: meta.feature-exists(c)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
