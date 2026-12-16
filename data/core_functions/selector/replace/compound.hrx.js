// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/compound.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.replace("c.d", "c", "e")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: e.d;\n}\n',
  },
]
