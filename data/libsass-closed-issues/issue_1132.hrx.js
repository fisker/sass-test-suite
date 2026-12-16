// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1132.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\nfoo {\n  @for $i from 0 through 360 {\n    i#{$i}: color.hue(hsl($i, 10%, 20%));\n  }\n}\n',
  },
  {
    name: 'error',
    data: 'Error: color.hue() is no longer supported. Suggestion:\n\ncolor.channel($color, "hue", $space: hsl)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n4 |     i#{$i}: color.hue(hsl($i, 10%, 20%));\n  |             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 4:13  root stylesheet\n',
  },
]
