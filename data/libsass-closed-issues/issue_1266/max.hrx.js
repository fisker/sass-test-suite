// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1266/max.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n$foo: 1 2 3 blah 4;\nfoo {\n  bar: meta.call(max, $foo...);\n}\n',
  },
  {
    name: 'error',
    data: "Error: $function: max is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n4 |   bar: meta.call(max, $foo...);\n  |        ^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 4:8  root stylesheet\n",
  },
]
