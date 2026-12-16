// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/function_exists/named.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@use "sass:color";\n\na {b: meta.function-exists($name: "red", $module: "color")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: true;\n}\n',
  },
]
