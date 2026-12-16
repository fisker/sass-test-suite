// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/225_test_nested_selector_with_child_selector_hack_extender.hrx

export default [
  {
    name: 'input.scss',
    data: '.foo .bar {a: b}\n> foo bar {@extend .bar}\n',
  },
  {
    name: 'error',
    data: "Error: This selector is invalid CSS and can't be an extender.\n  ,\n2 | > foo bar {@extend .bar}\n  | ^^^^^^^^^ invalid selector\n  |            ============ @extend rule\n  '\n  input.scss 2:1  root stylesheet\n",
  },
]
