// https://github.com/sass/sass-spec/blob/HEAD/spec/variables/double_flag.hrx

export default [
  {
    name: 'default/input.scss',
    data: '$a: b !default !default;\n\nc {d: $a}\n',
  },
  {
    name: 'default/error',
    data: "Error: Only one !default is allowed per declaration.\n  ,\n1 | $a: b !default !default;\n  |                ^^^^^^^^\n  '\n  input.scss 1:16  root stylesheet\n",
  },
  {
    name: 'global/input.scss',
    data: '$a: b;\nc {\n  $a: d !global !global;\n  e: $a\n}\n',
  },
  {
    name: 'global/error',
    data: "Error: Only one !global is allowed per declaration.\n  ,\n3 |   $a: d !global !global;\n  |                 ^^^^^^^\n  '\n  input.scss 3:17  root stylesheet\n",
  },
]
