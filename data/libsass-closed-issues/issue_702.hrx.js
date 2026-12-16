// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_702.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n.foo {\n  content: meta.function-exists("feature-exists");\n  content: meta.feature-exists("foo");\n}\n',
  },
  {
    name: 'error',
    data: 'Error: Undefined function.\n  ,\n4 |   content: meta.feature-exists("foo");\n  |            ^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:12  root stylesheet\n',
  },
]
