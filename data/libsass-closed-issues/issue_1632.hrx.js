// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1632.hrx

export default [
  {
    name: 'input.scss',
    data: '$foo: \\/ !global;\n.foo#{$foo}bar { a: b; }\n',
  },
  {
    name: 'error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n1 | $foo: \\/ !global;\n  | ^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:1  root stylesheet\n",
  },
]
