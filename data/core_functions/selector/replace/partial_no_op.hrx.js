// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/partial_no_op.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.replace("c, d", "d", "e")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: c, e;\n}\n',
  },
]
