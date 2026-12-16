// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/conversions.hrx

export default [
  {
    name: 'input.scss',
    data: 'div {\n  width: 3cm * 2in * 2in / 1cm / 1cm;\n  width: 3cm * 2in / 1cm;\n  width: 4cm * (12in / 3in);\n}',
  },
  {
    name: 'error',
    data: 'Error: Undefined operation "4cm * (12in / 3in)".\n  ,\n4 |   width: 4cm * (12in / 3in);\n  |          ^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:10  root stylesheet\n',
  },
]
