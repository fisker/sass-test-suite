// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1579.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@function foo($a, $b: null, $c: false) {\n  @return $c;\n}\n\n@function bar($args...) {\n  @return meta.call(foo, $args...);\n}\n\ntest {\n  test: bar(3, $c: true);\n}\n',
  },
  {
    name: 'error',
    data: "Error: $function: foo is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n7 |   @return meta.call(foo, $args...);\n  |           ^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 7:11  bar()\n  input.scss 11:9  root stylesheet\n",
  },
]
