// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/variable-scoping/defaults-global-null.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n  $foo: null !default !global;\n  $foo: inner !default !global;\n  $foo: null !default !global;\n  $foo: lexical;\n  inner { foo: $foo; }\n}\n\n$foo: null !default !global;\n$foo: outer !default !global;\n$foo: null !default !global;\nouter { foo: $foo; }\n\ndiv {\n  $foo: null !default !global;\n  $foo: footer !default !global;\n  $foo: null !default !global;\n  $foo: lexical;\n  inner { foo: $foo; }\n}\n',
  },
  {
    name: 'error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n2 |   $foo: null !default !global;\n  |   ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:3  root stylesheet\n",
  },
]
