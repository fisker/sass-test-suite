// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/extend-tests/228_test_nested_with_child_selector_hack_extender_extendee_newline.hrx

export default [
  {
    name: 'input.scss',
    data: '> .foo {a: b}\nflip,\n> foo bar {@extend .foo}\n',
  },
  {
    name: 'error',
    data: "Error: This selector is invalid CSS.\n  ,\n1 | > .foo {a: b}\n  | ^^^^^^\n  '\n  input.scss 1:1  root stylesheet\n",
  },
]
