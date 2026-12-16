// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1739/interpolate/right.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n  baz: 3/#{1/2};\n  baz: 3/  #{1/  2};\n  baz: 3  /#{1  /2};\n  baz: 3 /  #{1  /  2};\n}\n\nadd {\n  baz: 3+#{1+2};\n  baz: 3+  #{1+  2};\n  baz: 3  +#{1  +2};\n  baz: 3 +  #{1  +  2};\n}\n\nsub {\n  baz: 3-#{1-2};\n  baz: 3-  #{1-  2};\n  baz: 3  -#{1  -2};\n  baz: 3 -  #{1  -  2};\n}\n\nmul {\n  baz: 3*#{1*2};\n  baz: 3*  #{1*  2};\n  baz: 3  *#{1  *2};\n  baz: 3 *  #{1  *  2};\n}\n\nmod {\n  baz: 3%#{1%2};\n  baz: 3%  #{1%  2};\n  baz: 3  %#{1  %2};\n  baz: 3 %  #{1  %  2};\n}',
  },
  {
    name: 'error',
    data: "Error: This operation could either be parsed as:\n\n    1 + 2\n\nor:\n\n    1 (+2)\n\nAdd a space after + to make it a binary operation or wrap it in parentheses to\nmake it a unary operation.\n\nMore info and automated migrator: https://sass-lang.com/d/strict-unary\n   ,\n11 |   baz: 3  +#{1  +2};\n   |              ^^^^^\n   '\n  input.scss 11:14  root stylesheet\n",
  },
]
