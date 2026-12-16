// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/scss/weird-selectors.hrx

export default [
  {
    name: 'input.scss',
    data: '> > E {\n  color: red;\n}\n\nE > > {\n  color: red;\n}\n\n> > E > > {\n  > > F > > {\n    color: red;\n  }\n}',
  },
  {
    name: 'error',
    data: "Error: expected selector.\n  ,\n1 | > > E {\n  |   ^\n  '\n  input.scss 1:3  root stylesheet\n",
  },
]
