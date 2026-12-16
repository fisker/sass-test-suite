// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1715.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n  color: red(blue, purple);\n}',
  },
  {
    name: 'output.css',
    data: 'div {\n  color: red(blue, purple);\n}\n',
  },
]
