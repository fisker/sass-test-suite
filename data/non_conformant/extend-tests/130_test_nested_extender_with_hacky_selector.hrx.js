// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/130_test_nested_extender_with_hacky_selector.hrx

export default [
  {
    name: 'input.scss',
    data: '.baz .foo {a: b}\n> > bar {@extend .foo}\n',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n2 | > > bar {@extend .foo}\n  |   ^\n  '\n  input.scss 2:3  root stylesheet\n",
  },
]
