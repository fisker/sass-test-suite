// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1418/dynamic.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\nfoo {\n    color: meta.call(missing, $a: b);\n}\n',
  },
  {
    name: 'error',
    data: "Error: $function: missing is not a function reference.\nCall meta.get-function() to get a reference for a function name.\n  ,\n3 |     color: meta.call(missing, $a: b);\n  |            ^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 3:12  root stylesheet\n",
  },
]
