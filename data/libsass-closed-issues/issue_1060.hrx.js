// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1060.hrx

export default [
  {
    name: 'input.scss',
    data: 'foo {\n  @if true {\n    foo: true;\n  } @elseif true {\n    foo: false;\n  } @else {\n    foo: false;\n  }\n\n  @if true {\n    bar: true;\n  } @else if true {\n    bar: false;\n  } @else {\n    bar: false;\n  }\n}\n',
  },
  {
    name: 'error',
    data: "Error: This at-rule is not allowed here.\n  ,\n6 |   } @else {\n  |     ^^^^^^\n  '\n  input.scss 6:5  root stylesheet\n",
  },
]
