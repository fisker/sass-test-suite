// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1101.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\n$foo: white;\nfoo {\n  bar: color.adjust($foo, $hue: -6deg, $lightness: -16%, $saturation: -7%);\n}',
  },
  {
    name: 'output.css',
    data: 'foo {\n  bar: rgb(84%, 84%, 84%);\n}\n',
  },
]
