// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/complex.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.replace("c d", "d", "e f")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: c e f, e c f;\n}\n',
  },
]
