// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_590.hrx

export default [
  {
    name: 'input.scss',
    data: 'foo {\n  foo: 1/2;\n  foo: 0.5;\n  foo: (1/2);\n  foo: 1/2 == 0.5;\n  foo: (1/2) == 0.5;\n}\n',
  },
  {
    name: 'output.css',
    data: 'foo {\n  foo: 1 / 2;\n  foo: 0.5;\n  foo: 1 / 2;\n  foo: 1 / false;\n  foo: false;\n}\n',
  },
]
