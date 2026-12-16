// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/basic/22_colors_with_alpha.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\n$x: rgb(0, 255, 255);\n\ndiv {\n  color: rgb(255, $blue: 0, $green: 255);\n  background: rgb(123, 45, 6);\n  grah: rgba(#f0e, $alpha: .5);\n  blah: rgba(1,2,3,.6);\n  \n  floo: $x;\n  bloo: rgba($x, 0.7);\n  groo: $x;\n  \n  $x: rgb(123, 45, 6);\n  \n  hoo: color.red($x);\n  moo: color.green($x);\n  poo: color.blue($x);\n  \n  goo: color.mix(rgba(255, 0, 0, 0.5), #00f);\n  \n  boo: color.invert(#123456);\n}\n',
  },
  {
    name: 'error',
    data: 'Error: color.red() is no longer supported. Suggestion:\n\ncolor.channel($color, "red", $space: rgb)\n\nMore info: https://sass-lang.com/d/color-functions\n   ,\n16 |   hoo: color.red($x);\n   |        ^^^^^^^^^^^^^\n   \'\n  input.scss 16:8  root stylesheet\n',
  },
]
