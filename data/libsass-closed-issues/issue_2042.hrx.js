// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_2042.hrx

export default [
  {
    name: 'input.scss',
    data: '.wizard-editor {\n    transform: scale(50/1);\n    transform: scale((50/1));\n    transform: scale( (50/1) );\n}',
  },
  {
    name: 'output.css',
    data: '.wizard-editor {\n  transform: scale(50 / 1);\n  transform: scale(50 / 1);\n  transform: scale(50 / 1);\n}\n',
  },
]
