// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/global/obsolete.hrx

export default [
  {
    name: 'feature_exists/input.scss',
    data: 'a {b: feature-exists(at-error)}\n',
  },
  {
    name: 'feature_exists/output.css',
    data: 'a {\n  b: feature-exists(at-error);\n}\n',
  },
]
