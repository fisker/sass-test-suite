// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/unify/complex/combinators/multiple.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:selector";\na {b: selector.unify(".c > .d + .e", ".f .g ~ .h")}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: .f .c > .g ~ .d + .e.h, .f .c > .g.d + .e.h;\n}\n',
  },
]
