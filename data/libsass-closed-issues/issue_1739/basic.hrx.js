// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1739/basic.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n  baz: 2/3;\n  baz: 2/  3;\n  baz: 2  /3;\n  baz: 2  /  3;\n}\n\nadd {\n  baz: 2+3;\n  baz: 2+  3;\n  baz: 2  +3;\n  baz: 2  +  3;\n}\n\nsub {\n  baz: 2-3;\n  baz: 2-  3;\n  baz: 2  -3;\n  baz: 2  -  3;\n}\n\nmul {\n  baz: 2*3;\n  baz: 2*  3;\n  baz: 2  *3;\n  baz: 2  *  3;\n}\n\nmod {\n  baz: 2%3;\n  baz: 2%  3;\n  baz: 2  %3;\n  baz: 2  %  3;\n}',
  },
  {
    name: 'error',
    data: "Error: This operation could either be parsed as:\n\n    2 + 3\n\nor:\n\n    2 (+3)\n\nAdd a space after + to make it a binary operation or wrap it in parentheses to\nmake it a unary operation.\n\nMore info and automated migrator: https://sass-lang.com/d/strict-unary\n   ,\n11 |   baz: 2  +3;\n   |        ^^^^^\n   '\n  input.scss 11:8  root stylesheet\n",
  },
]
