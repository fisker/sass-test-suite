// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_72.hrx

export default [
  {
    name: 'input.scss',
    data: "test {\n  filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#223344', endColorstr='#112233',GradientType=0 );\n}\n\n@mixin opacity($opacity) {\n    opacity: $opacity / 100;\n    filter: alpha(opacity=$opacity);\n}",
  },
  {
    name: 'output.css',
    data: "test {\n  filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#223344', endColorstr='#112233',GradientType=0 );\n}\n",
  },
]
