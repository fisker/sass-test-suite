// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/global_variable_exists/named.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@use "other";\na {b: meta.global-variable-exists($name: "c", $module: "other")}\n',
  },
  {
    name: '_other.scss',
    data: '$c: null;\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: true;\n}\n',
  },
]
