// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1622.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:list";\n@use "sass:meta";\n@function foo($list) {\n    @return meta.call(bar, $list);\n}\n\n@function bar($list, $args...) {\n    @return list.length($list);\n}\n\ntest {\n  test: foo(1 2 3);\n}\n',
  },
  {
    name: 'error',
    data: "Error: $function: bar is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n4 |     @return meta.call(bar, $list);\n  |             ^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 4:13  foo()\n  input.scss 12:9  root stylesheet\n",
  },
]
