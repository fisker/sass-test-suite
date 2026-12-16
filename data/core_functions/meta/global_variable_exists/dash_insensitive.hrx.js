// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/global_variable_exists/dash_insensitive.hrx

export default [
  {
    name: 'dash_to_underscore/input.scss',
    data: '@use "sass:meta";\n$a_b: null;\n\nc {d: meta.global-variable-exists(a-b)}\n',
  },
  {
    name: 'dash_to_underscore/output.css',
    data: 'c {\n  d: true;\n}\n',
  },
  {
    name: 'underscore_to_dash/input.scss',
    data: '@use "sass:meta";\n$a-b: null;\n\nc {d: meta.global-variable-exists(a_b)}\n',
  },
  {
    name: 'underscore_to_dash/output.css',
    data: 'c {\n  d: true;\n}\n',
  },
]
