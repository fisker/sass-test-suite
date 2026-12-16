// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/alpha.hrx

export default [
  {
    name: 'color/max/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(red)}\n',
  },
  {
    name: 'color/max/output.css',
    data: 'a {\n  b: 1;\n}\n',
  },
  {
    name: 'color/max/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(red)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'color/min/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(rgba(red, 0))}\n',
  },
  {
    name: 'color/min/output.css',
    data: 'a {\n  b: 0;\n}\n',
  },
  {
    name: 'color/min/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(rgba(red, 0))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'color/middle/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(rgba(red, 0.42))}\n',
  },
  {
    name: 'color/middle/output.css',
    data: 'a {\n  b: 0.42;\n}\n',
  },
  {
    name: 'color/middle/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(rgba(red, 0.42))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'color/named/input.scss',
    data: '@use "sass:color";\na {b: color.alpha($color: rgba(red, 0.73))}\n',
  },
  {
    name: 'color/named/output.css',
    data: 'a {\n  b: 0.73;\n}\n',
  },
  {
    name: 'color/named/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha($color: rgba(red, 0.73))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'opacity/positional/input.scss',
    data: '@use "sass:color";\na {b: color.opacity(rgba(red, 0.2))}\n',
  },
  {
    name: 'opacity/positional/output.css',
    data: 'a {\n  b: 0.2;\n}\n',
  },
  {
    name: 'opacity/positional/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.opacity() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.opacity(rgba(red, 0.2))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'opacity/named/input.scss',
    data: '@use "sass:color";\na {b: color.opacity($color: rgba(red, 0.2))}\n',
  },
  {
    name: 'opacity/named/output.css',
    data: 'a {\n  b: 0.2;\n}\n',
  },
  {
    name: 'opacity/named/warning',
    data: 'DEPRECATION WARNING [color-opacity]: color.opacity() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.opacity($color: rgba(red, 0.2))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'opacity/filter/input.scss',
    data: 'a {b: opacity(10%)}\n',
  },
  {
    name: 'opacity/filter/output.css',
    data: 'a {\n  b: opacity(10%);\n}\n',
  },
  {
    name: 'opacity/with_css_var/input.scss',
    data: 'a {b: opacity(var(--c))}\n',
  },
  {
    name: 'opacity/with_css_var/output.css',
    data: 'a {\n  b: opacity(var(--c));\n}\n',
  },
  {
    name: 'opacity/with_calc/input.scss',
    data: 'a {b: opacity(calc(1 + 2))}\n',
  },
  {
    name: 'opacity/with_calc/output.css',
    data: 'a {\n  b: opacity(3);\n}\n',
  },
  {
    name: 'opacity/with_unquoted_calc/input.scss',
    data: '@use "sass:string";\na {b: opacity(string.unquote(\'calc(1)\'))}\n',
  },
  {
    name: 'opacity/with_unquoted_calc/output.css',
    data: 'a {\n  b: opacity(calc(1));\n}\n',
  },
  {
    name: 'error/too_few_args/input.scss',
    data: '@use "sass:color";\na {b: color.alpha()}\n',
  },
  {
    name: 'error/too_few_args/error',
    data: "Error: Missing argument $color.\n  ,--> input.scss\n2 | a {b: color.alpha()}\n  |       ^^^^^^^^^^^^^ invocation\n  '\n  ,\n1 | @function alpha($color) {\n  |           ============= declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/too_many_args/input.scss',
    data: 'a {b: alpha(red, green)}\n',
  },
  {
    name: 'error/too_many_args/error',
    data: "Error: Only 1 argument allowed, but 2 were passed.\n  ,\n1 | a {b: alpha(red, green)}\n  |       ^^^^^^^^^^^^^^^^^\n  '\n  input.scss 1:7  root stylesheet\n",
  },
  {
    name: 'error/type/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(1)}\n',
  },
  {
    name: 'error/type/error',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(1)}\n  |       ^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nError: $color: 1 is not a color.\n  ,\n2 | a {b: color.alpha(1)}\n  |       ^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/filter/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(c=d)}\n',
  },
  {
    name: 'error/filter/error',
    data: 'DEPRECATION WARNING [color-opacity]: color.alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.alpha(c=d)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nError: $color: c=d is not a color.\n  ,\n2 | a {b: color.alpha(c=d)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/opacity/number/input.scss',
    data: '@use "sass:color";\na {b: color.opacity(1)}\n',
  },
  {
    name: 'error/opacity/number/error',
    data: 'DEPRECATION WARNING [color-opacity]: color.opacity() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.opacity(1)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nError: $color: 1 is not a color.\n  ,\n2 | a {b: color.opacity(1)}\n  |       ^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/with_module/type/input.scss',
    data: '@use "sass:color";\na {b: color.opacity(var(--c))}\n',
  },
  {
    name: 'error/with_module/type/error',
    data: 'DEPRECATION WARNING [color-opacity]: color.opacity() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: color.opacity(var(--c))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nError: $color: var(--c) is not a color.\n  ,\n2 | a {b: color.opacity(var(--c))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/non_legacy/input.scss',
    data: '@use "sass:color";\na {b: color.alpha(color(srgb 1 1 1))}\n',
  },
  {
    name: 'error/non_legacy/error',
    data: "Error: color.alpha() is only supported for legacy colors. Please use color.channel() instead.\n  ,\n2 | a {b: color.alpha(color(srgb 1 1 1))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
]
