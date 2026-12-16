// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/134_test_combinator_unification_for_hacky_combinators.hrx

export default [
  {
    name: 'input.scss',
    data: '.a x {a: b}\n.b > + y {@extend x}\n',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n2 | .b > + y {@extend x}\n  |      ^\n  '\n  input.scss 2:6  root stylesheet\n",
  },
]
