// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1305.hrx

export default [
  {
    name: 'input.scss',
    data: "@use \"sass:meta\";\n.foo {\n    content: meta.call('unquote', 'foo', ()...);\n}\n",
  },
  {
    name: 'error',
    data: "Error: $function: \"unquote\" is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n3 |     content: meta.call('unquote', 'foo', ()...);\n  |              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 3:14  root stylesheet\n",
  },
]
