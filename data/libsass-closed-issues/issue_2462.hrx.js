// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_2462.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\nb {\n    color: color.adjust(Crimson, $lightness: 10%);\n}\n',
  },
  {
    name: 'output.css',
    data: 'b {\n  color: rgb(92.8431372549%, 21.2745098039%, 35.5882352941%);\n}\n',
  },
]
