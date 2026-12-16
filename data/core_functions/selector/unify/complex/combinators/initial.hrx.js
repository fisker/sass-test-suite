// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/unify/complex/combinators/initial.hrx

export default [
  {
    name: 'README.md',
    data: "The specific semantics of (explicit) combinators isn't considered when handling\ninitial combinators, so we cycle through possible combinators in these specs.\nAny of these specs should pass with any combination of combinators.\n",
  },
  {
    name: 'only_one/selector1/input.scss',
    data: '@use "sass:selector";\na {b: selector.unify("> .c", ".d")}\n',
  },
  {
    name: 'only_one/selector1/output.css',
    data: 'a {\n  b: > .c.d;\n}\n',
  },
  {
    name: 'only_one/selector2/input.scss',
    data: '@use "sass:selector";\na {b: selector.unify(".c", "~ .d")}\n',
  },
  {
    name: 'only_one/selector2/output.css',
    data: 'a {\n  b: ~ .c.d;\n}\n',
  },
  {
    name: 'same/input.scss',
    data: '@use "sass:selector";\na {b: selector.unify("+ .c", "+ .d")}\n',
  },
  {
    name: 'same/output.css',
    data: 'a {\n  b: + .c.d;\n}\n',
  },
]
