// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/extend/in_is/after_target.hrx

export default [
  {
    name: 'multiple_recursive/input.scss',
    data: '// Regression test for sass/dart-sass#1109.\n:is(.a .b) {\n  c: d;\n}\n\n.a.mod1, .a.mod2 {\n  @extend .a, .b;\n}\n.a.mod3, .a.mod4 {\n  @extend .a, .b;\n}\n.a.mod5, .a.mod6 {\n  @extend .a, .b;\n}\n',
  },
  {
    name: 'multiple_recursive/output.css',
    data: ':is(.a :is(.b, .a.mod5, .a.mod6, .mod3.a, .mod4.a, .mod1.a, .mod2.a)) {\n  c: d;\n}\n',
  },
]
