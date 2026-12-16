// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/replace/named.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.replace($selector: "c.d", $original: "c", $replacement: "e")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: e.d;\n}\n',
  },
]
