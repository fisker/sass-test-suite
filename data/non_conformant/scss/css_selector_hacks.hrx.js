// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/scss/css_selector_hacks.hrx

export default [
  {
    name: 'input.scss',
    data: '> > E {\n  a: b; }\n',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n1 | > > E {\n  |   ^\n  '\n  input.scss 1:3  root stylesheet\n",
  },
]
