// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/adjust/error/units/hwb.hrx

export default [
  {
    name: 'wrong/whiteness/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(white, $whiteness: 1px)}\n',
  },
  {
    name: 'wrong/whiteness/error',
    data: 'Error: $whiteness: Expected 1px to have unit "%" or no units.\n  ,\n2 | a {b: color.adjust(white, $whiteness: 1px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'wrong/blackness/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(black, $blackness: 1px)}\n',
  },
  {
    name: 'wrong/blackness/error',
    data: 'Error: $blackness: Expected 1px to have unit "%" or no units.\n  ,\n2 | a {b: color.adjust(black, $blackness: 1px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
]
