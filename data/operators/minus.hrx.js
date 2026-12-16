// https://github.com/sass/sass-spec/blob/HEAD/spec/operators/minus.hrx

export default [
  {
    name: 'syntax/whitespace/neither/input.scss',
    data: 'a {b: (c)-(d)}\n',
  },
  {
    name: 'syntax/whitespace/neither/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'syntax/whitespace/both/input.scss',
    data: 'a {b: c - d}\n',
  },
  {
    name: 'syntax/whitespace/both/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'syntax/whitespace/right/input.scss',
    data: 'a {b: (c)- d}\n',
  },
  {
    name: 'syntax/whitespace/right/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'syntax/comment/both/input.scss',
    data: 'a {b: c/**/-/**/d}\n',
  },
  {
    name: 'syntax/comment/both/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'syntax/comment/left/input.scss',
    data: 'a {b: c/**/-(d)}\n',
  },
  {
    name: 'syntax/comment/left/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'syntax/comment/right/input.scss',
    data: 'a {b: (c)-/**/d}\n',
  },
  {
    name: 'syntax/comment/right/output.css',
    data: 'a {\n  b: c-d;\n}\n',
  },
  {
    name: 'error/syntax/whitespace/left/space/input.scss',
    data: 'a {b: c -(d)}\n',
  },
  {
    name: 'error/syntax/whitespace/left/space/error',
    data: "Error: This operation could either be parsed as:\n\n    c - (d)\n\nor:\n\n    c (-(d))\n\nAdd a space after - to make it a binary operation or wrap it in parentheses to\nmake it a unary operation.\n\nMore info and automated migrator: https://sass-lang.com/d/strict-unary\n  ,\n1 | a {b: c -(d)}\n  |       ^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'error/syntax/whitespace/left/tab/input.scss',
    data: 'a {b: c\t-(d)}\n',
  },
  {
    name: 'error/syntax/whitespace/left/tab/error',
    data: "Error: This operation could either be parsed as:\n\n    c - (d)\n\nor:\n\n    c (-(d))\n\nAdd a space after - to make it a binary operation or wrap it in parentheses to\nmake it a unary operation.\n\nMore info and automated migrator: https://sass-lang.com/d/strict-unary\n  ,\n1 | a {b: c    -(d)}\n  |       ^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'error/syntax/whitespace/left/newline/input.scss',
    data: 'a {b: c\n-(d)}\n',
  },
  {
    name: 'error/syntax/whitespace/left/newline/error',
    data: "Error: This operation could either be parsed as:\n\n    c - (d)\n\nor:\n\n    c (-(d))\n\nAdd a space after - to make it a binary operation or wrap it in parentheses to\nmake it a unary operation.\n\nMore info and automated migrator: https://sass-lang.com/d/strict-unary\n  ,\n1 |   a {b: c\n  | ,-------^\n2 | | -(d)}\n  | '----^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
