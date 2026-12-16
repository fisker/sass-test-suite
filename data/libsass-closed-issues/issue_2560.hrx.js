// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_2560.hrx

export default [
  {
    name: 'input.scss',
    data: '$x: 10px / 5px;\n\ntest {\n    font-size: $x;\n    font-size: #{$x};\n}',
  },
  {
    name: 'output.css',
    data: 'test {\n  font-size: 10px / 5px;\n  font-size: 10px / 5px;\n}\n',
  },
]
