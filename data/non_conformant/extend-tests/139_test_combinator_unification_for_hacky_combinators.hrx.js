// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/139_test_combinator_unification_for_hacky_combinators.hrx

export default [
  {
    name: 'input.scss',
    data: '.a ~ > + .b > x {a: b}\n.c > + .d > y {@extend x}\n',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n1 | .a ~ > + .b > x {a: b}\n  |      ^\n  '\n  input.scss 1:6  root stylesheet\n",
  },
]
