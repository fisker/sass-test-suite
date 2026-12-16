// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/obsolete.hrx

export default [
  {
    name: 'red/input.scss',
    data: 'a {b: red(red)}\n',
  },
  {
    name: 'red/output.css',
    data: 'a {\n  b: red(red);\n}\n',
  },
  {
    name: 'green/input.scss',
    data: 'a {b: green(red)}\n',
  },
  {
    name: 'green/output.css',
    data: 'a {\n  b: green(red);\n}\n',
  },
  {
    name: 'blue/input.scss',
    data: 'a {b: blue(red)}\n',
  },
  {
    name: 'blue/output.css',
    data: 'a {\n  b: blue(red);\n}\n',
  },
  {
    name: 'hue/input.scss',
    data: 'a {b: hue(red)}\n',
  },
  {
    name: 'hue/output.css',
    data: 'a {\n  b: hue(red);\n}\n',
  },
  {
    name: 'saturation/input.scss',
    data: 'a {b: saturation(red)}\n',
  },
  {
    name: 'saturation/output.css',
    data: 'a {\n  b: saturation(red);\n}\n',
  },
  {
    name: 'lightness/input.scss',
    data: 'a {b: lightness(red)}\n',
  },
  {
    name: 'lightness/output.css',
    data: 'a {\n  b: lightness(red);\n}\n',
  },
  {
    name: 'whiteness/input.scss',
    data: 'a {b: whiteness(red)}\n',
  },
  {
    name: 'whiteness/output.css',
    data: 'a {\n  b: whiteness(red);\n}\n',
  },
  {
    name: 'blackness/input.scss',
    data: 'a {b: blackness(red)}\n',
  },
  {
    name: 'blackness/output.css',
    data: 'a {\n  b: blackness(red);\n}\n',
  },
  {
    name: 'adjust_hue/input.scss',
    data: 'a {b: adjust-hue(red, 10deg)}\n',
  },
  {
    name: 'adjust_hue/output.css',
    data: 'a {\n  b: adjust-hue(red, 10deg);\n}\n',
  },
  {
    name: 'lighten/input.scss',
    data: 'a {b: lighten(red, 10%)}\n',
  },
  {
    name: 'lighten/output.css',
    data: 'a {\n  b: lighten(red, 10%);\n}\n',
  },
  {
    name: 'darken/input.scss',
    data: 'a {b: darken(red, 10%)}\n',
  },
  {
    name: 'darken/output.css',
    data: 'a {\n  b: darken(red, 10%);\n}\n',
  },
  {
    name: 'fade-in/input.scss',
    data: 'a {b: fade-in(red, 10%)}\n',
  },
  {
    name: 'fade-in/output.css',
    data: 'a {\n  b: fade-in(red, 10%);\n}\n',
  },
  {
    name: 'opacify/input.scss',
    data: 'a {b: opacify(red, 10%)}\n',
  },
  {
    name: 'opacify/output.css',
    data: 'a {\n  b: opacify(red, 10%);\n}\n',
  },
  {
    name: 'fade-out/input.scss',
    data: 'a {b: fade-out(red, 10%)}\n',
  },
  {
    name: 'fade-out/output.css',
    data: 'a {\n  b: fade-out(red, 10%);\n}\n',
  },
  {
    name: 'transparentize/input.scss',
    data: 'a {b: transparentize(red, 10%)}\n',
  },
  {
    name: 'transparentize/output.css',
    data: 'a {\n  b: transparentize(red, 10%);\n}\n',
  },
  {
    name: 'error/red/input.scss',
    data: "@use 'sass:color';\na {b: color.red(red)}\n",
  },
  {
    name: 'error/red/error',
    data: 'Error: color.red() is no longer supported. Suggestion:\n\ncolor.channel($color, "red", $space: rgb)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.red(red)}\n  |       ^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/green/input.scss',
    data: "@use 'sass:color';\na {b: color.green(red)}\n",
  },
  {
    name: 'error/green/error',
    data: 'Error: color.green() is no longer supported. Suggestion:\n\ncolor.channel($color, "green", $space: rgb)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.green(red)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/blue/input.scss',
    data: "@use 'sass:color';\na {b: color.blue(red)}\n",
  },
  {
    name: 'error/blue/error',
    data: 'Error: color.blue() is no longer supported. Suggestion:\n\ncolor.channel($color, "blue", $space: rgb)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.blue(red)}\n  |       ^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/hue/input.scss',
    data: "@use 'sass:color';\na {b: color.hue(red)}\n",
  },
  {
    name: 'error/hue/error',
    data: 'Error: color.hue() is no longer supported. Suggestion:\n\ncolor.channel($color, "hue", $space: hsl)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.hue(red)}\n  |       ^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/saturation/input.scss',
    data: "@use 'sass:color';\na {b: color.saturation(red)}\n",
  },
  {
    name: 'error/saturation/error',
    data: 'Error: color.saturation() is no longer supported. Suggestion:\n\ncolor.channel($color, "saturation", $space: hsl)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.saturation(red)}\n  |       ^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/lightness/input.scss',
    data: "@use 'sass:color';\na {b: color.lightness(red)}\n",
  },
  {
    name: 'error/lightness/error',
    data: 'Error: color.lightness() is no longer supported. Suggestion:\n\ncolor.channel($color, "lightness", $space: hsl)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.lightness(red)}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/whiteness/input.scss',
    data: "@use 'sass:color';\na {b: color.whiteness(red)}\n",
  },
  {
    name: 'error/whiteness/error',
    data: 'Error: color.whiteness() is no longer supported. Suggestion:\n\ncolor.channel($color, "whiteness", $space: hwb)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.whiteness(red)}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/blackness/input.scss',
    data: "@use 'sass:color';\na {b: color.blackness(red)}\n",
  },
  {
    name: 'error/blackness/error',
    data: 'Error: color.blackness() is no longer supported. Suggestion:\n\ncolor.channel($color, "blackness", $space: hwb)\n\nMore info: https://sass-lang.com/d/color-functions\n  ,\n2 | a {b: color.blackness(red)}\n  |       ^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
]
