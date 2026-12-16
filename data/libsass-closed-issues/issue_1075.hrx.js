// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1075.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n$name: "lighten";\n$args: ("color": #ff0000, "amount": 10%);\nfoo {\n  bar: meta.call($name, $args...);\n}\n',
  },
  {
    name: 'error',
    data: 'Error: $function: "lighten" is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n5 |   bar: meta.call($name, $args...);\n  |        ^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 5:8  root stylesheet\n',
  },
]
