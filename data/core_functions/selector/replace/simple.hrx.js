// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/simple.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.replace("c", "c", "d")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: d;\n}\n',
  },
]
