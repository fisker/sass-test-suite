// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/modules/color/alpha.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\na {b: color.alpha(#abcdef)}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: 1;\n}\n',
  },
  {
    name: 'warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(#abcdef)}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
]
