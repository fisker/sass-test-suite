// https://github.com/sass/sass-spec/blob/HEAD/spec/variables/whitespace.hrx

export default [
  {
    name: 'before_colon/scss/input.scss',
    data: '$a\n  : b\n',
  },
  {
    name: 'before_colon/scss/output.css',
    data: '',
  },
  {
    name: 'before_colon/sass/input.sass',
    data: '$a\n  : b\n',
  },
  {
    name: 'before_colon/sass/output.css',
    data: '',
  },
  {
    name: 'after_colon/scss/input.scss',
    data: '$a:\n  b\n',
  },
  {
    name: 'after_colon/scss/output.css',
    data: '',
  },
  {
    name: 'after_colon/sass/input.sass',
    data: '$a:\n  b\n',
  },
  {
    name: 'after_colon/sass/output.css',
    data: '',
  },
  {
    name: 'before_default/scss/input.scss',
    data: '$a: b\n  !default;\n',
  },
  {
    name: 'before_default/scss/output.css',
    data: '',
  },
  {
    name: 'between_double_flag/scss/input.scss',
    data: '$b: null;\na {\n  $b: c !default\n    !global;\n}\n',
  },
  {
    name: 'between_double_flag/scss/output.css',
    data: '',
  },
  {
    name: 'before_global/scss/input.scss',
    data: '$a: null;\n$a: b\n  !global;\n',
  },
  {
    name: 'before_global/scss/output.css',
    data: '',
  },
  {
    name: 'error/before_default/sass/input.sass',
    data: '$a: b\n  !default\n',
  },
  {
    name: 'error/before_default/sass/error',
    data: "Error: Nothing may be indented beneath a variable declaration.\n  ,\n2 |   !default\n  |   ^\n  '\n  input.sass 2:3  root stylesheet\n",
  },
  {
    name: 'error/between_double_flag/sass/input.sass',
    data: 'a\n  $b: c !default\n    !default\n',
  },
  {
    name: 'error/between_double_flag/sass/error',
    data: "Error: Nothing may be indented beneath a variable declaration.\n  ,\n3 |     !default\n  |     ^\n  '\n  input.sass 3:5  root stylesheet\n",
  },
  {
    name: 'error/before_global/sass/input.sass',
    data: '$a: null\n$a: b\n  !global\n',
  },
  {
    name: 'error/before_global/sass/error',
    data: "Error: Nothing may be indented beneath a variable declaration.\n  ,\n3 |   !global\n  |   ^\n  '\n  input.sass 3:3  root stylesheet\n",
  },
]
