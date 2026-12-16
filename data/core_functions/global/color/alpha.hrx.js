// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/global/color/alpha.hrx

export default [
  {
    name: 'color/input.scss',
    data: 'a {b: alpha(#abcdef)}\n',
  },
  {
    name: 'color/output.css',
    data: 'a {\n  b: 1;\n}\n',
  },
  {
    name: 'color/warning',
    data: 'DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.alpha instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n1 | a {b: alpha(#abcdef)}\n  |       ^^^^^^^^^^^^^^\n  \'\n    input.scss 1:7  root stylesheet\n\nDEPRECATION WARNING [color-opacity]: alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n1 | a {b: alpha(#abcdef)}\n  |       ^^^^^^^^^^^^^^\n  \'\n    input.scss 1:7  root stylesheet\n',
  },
  {
    name: 'filter/one_arg/input.scss',
    data: 'a {b: alpha(c=d)}\n',
  },
  {
    name: 'filter/one_arg/output.css',
    data: 'a {\n  b: alpha(c=d);\n}\n',
  },
  {
    name: 'filter/multi_args/input.scss',
    data: 'a {b: alpha(c=d, e=f, g=h)}\n',
  },
  {
    name: 'filter/multi_args/output.css',
    data: 'a {\n  b: alpha(c=d, e=f, g=h);\n}\n',
  },
  {
    name: 'filter/space_before_equals/input.scss',
    data: '@use "sass:color";\n@use "sass:string";\na {b: alpha(string.unquote("c = d"))}\n',
  },
  {
    name: 'filter/space_before_equals/output.css',
    data: 'a {\n  b: alpha(c = d);\n}\n',
  },
  {
    name: 'filter/space_before_equals/warning',
    data: '',
  },
  {
    name: 'error/quoted_string/input.scss',
    data: '@use "sass:color";\na {b: alpha("c=d")}\n',
  },
  {
    name: 'error/quoted_string/error',
    data: 'DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.alpha instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n2 | a {b: alpha("c=d")}\n  |       ^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nDEPRECATION WARNING [color-opacity]: alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: alpha("c=d")}\n  |       ^^^^^^^^^^^^\n  \'\n    input.scss 2:7  root stylesheet\n\nError: $color: "c=d" is not a color.\n  ,\n2 | a {b: alpha("c=d")}\n  |       ^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'error/unquoted_string/no_equals/input.scss',
    data: '@use "sass:color";\na {b: alpha(cd)}\n',
  },
  {
    name: 'error/unquoted_string/no_equals/error',
    data: "DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.alpha instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n2 | a {b: alpha(cd)}\n  |       ^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n\nDEPRECATION WARNING [color-opacity]: alpha() is deprecated. Suggestion:\n\ncolor.channel($color, \"alpha\")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n2 | a {b: alpha(cd)}\n  |       ^^^^^^^^^\n  '\n    input.scss 2:7  root stylesheet\n\nError: $color: cd is not a color.\n  ,\n2 | a {b: alpha(cd)}\n  |       ^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'error/unquoted_string/non_identifier_before_equals/input.scss',
    data: '@use "sass:color";\n@use "sass:string";\na {b: alpha(string.unquote("1=c"))}\n',
  },
  {
    name: 'error/unquoted_string/non_identifier_before_equals/error',
    data: 'DEPRECATION WARNING [global-builtin]: Global built-in functions are deprecated and will be removed in Dart Sass 3.0.0.\nUse color.alpha instead.\n\nMore info and automated migrator: https://sass-lang.com/d/import\n\n  ,\n3 | a {b: alpha(string.unquote("1=c"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n\nDEPRECATION WARNING [color-opacity]: alpha() is deprecated. Suggestion:\n\ncolor.channel($color, "alpha")\n\nMore info: https://sass-lang.com/d/color-opacity\n\n  ,\n3 | a {b: alpha(string.unquote("1=c"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:7  root stylesheet\n\nError: $color: 1=c is not a color.\n  ,\n3 | a {b: alpha(string.unquote("1=c"))}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
]
