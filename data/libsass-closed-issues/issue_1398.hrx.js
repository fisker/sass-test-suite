// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1398.hrx

export default [
  {
    name: 'input.scss',
    data: '@media screen and (hux: 3/4) {\n  foo {\n    bar: baz;\n  }\n}\n',
  },
  {
    name: 'output.css',
    data: '@media screen and (hux: 3 / 4) {\n  foo {\n    bar: baz;\n  }\n}\n',
  },
]
