// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1098.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n opacity: 1\\9;\n width: 500px\\9;\n color: #f00000\\9\\0;\n color: #f00000\\9\\0\\;\n}\n',
  },
  {
    name: 'output.css',
    data: '@charset "UTF-8";\ndiv {\n  opacity: 1\\9 ;\n  width: 500px\\9 ;\n  color: #f00000\\9 �;\n  color: #f00000\\9 �\\;;\n}\n',
  },
]
