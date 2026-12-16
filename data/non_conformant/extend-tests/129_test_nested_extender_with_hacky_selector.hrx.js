// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/129_test_nested_extender_with_hacky_selector.hrx

export default [
  {
    name: 'input.scss',
    data: '.baz .foo {a: b}\nfoo + > > + bar {@extend .foo}\n',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n2 | foo + > > + bar {@extend .foo}\n  |       ^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
