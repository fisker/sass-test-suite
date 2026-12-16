// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_442.hrx

export default [
  {
    name: 'input.scss',
    data: '$lhs: (100/10)#{rem};\n$rhs: 10rem;\n\nfoo {\n  a: $lhs;\n  a: $rhs;\n  a: $lhs == $rhs;\n}\n',
  },
  {
    name: 'output.css',
    data: 'foo {\n  a: 100 / 10 rem;\n  a: 10rem;\n  a: false;\n}\n',
  },
]
