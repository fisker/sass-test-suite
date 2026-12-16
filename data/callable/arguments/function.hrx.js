// https://github.com/sass/sass-spec/blob/HEAD/spec/callable/arguments/function.hrx

export default [
  {
    name: '_utils.scss',
    data: "@use 'sass:meta';\n\n@function a($args...) {\n  @return meta.inspect((\n    positional: $args,\n    named: meta.keywords($args),\n  ));\n}\n",
  },
  {
    name: 'trailing_comma/positional/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1, )}\n",
  },
  {
    name: 'trailing_comma/positional/output.css',
    data: 'a {\n  b: (positional: ((1,)), named: ());\n}\n',
  },
  {
    name: 'trailing_comma/named/alone/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a($c: 1, )}\n",
  },
  {
    name: 'trailing_comma/named/alone/output.css',
    data: 'a {\n  b: (positional: (()), named: (c: 1));\n}\n',
  },
  {
    name: 'trailing_comma/named/after_positional/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1, $c: 2, )}\n",
  },
  {
    name: 'trailing_comma/named/after_positional/output.css',
    data: 'a {\n  b: (positional: ((1,)), named: (c: 2));\n}\n',
  },
  {
    name: 'trailing_comma/rest/alone/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1..., )}\n",
  },
  {
    name: 'trailing_comma/rest/alone/output.css',
    data: 'a {\n  b: (positional: ((1,)), named: ());\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_positional/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1, 2..., )}\n",
  },
  {
    name: 'trailing_comma/rest/after_positional/output.css',
    data: 'a {\n  b: (positional: (1, 2), named: ());\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_named/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a($c: 1, 2..., )}\n",
  },
  {
    name: 'trailing_comma/rest/after_named/output.css',
    data: 'a {\n  b: (positional: ((2,)), named: (c: 1));\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_both/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1, $c: 2, 3..., )}\n",
  },
  {
    name: 'trailing_comma/rest/after_both/output.css',
    data: 'a {\n  b: (positional: (1, 3), named: (c: 2));\n}\n',
  },
  {
    name: 'trailing_comma/keyword_rest/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a(1..., (c: 2)..., )}\n",
  },
  {
    name: 'trailing_comma/keyword_rest/output.css',
    data: 'a {\n  b: (positional: ((1,)), named: (c: 2));\n}\n',
  },
  {
    name: 'arguments/sass/input.sass',
    data: '@function a($b, $c)\n  @return d\n\ne\n  f: a(g, h)\n',
  },
  {
    name: 'arguments/sass/output.css',
    data: 'e {\n  f: d;\n}\n',
  },
  {
    name: 'error/comma_only/input.scss',
    data: "@use 'callable/arguments/function/utils';\na {b: utils.a( , )};\n",
  },
  {
    name: 'error/comma_only/error',
    data: 'Error: expected ")".\n  ,\n2 | a {b: utils.a( , )};\n  |                ^\n  \'\n  input.scss 2:16  root stylesheet\n',
  },
  {
    name: 'error/positional_after_named/input.scss',
    data: '@function a($b, $c) {@return null}\n\n$d: a($b: 1, 2);\n',
  },
  {
    name: 'error/positional_after_named/error',
    data: "Error: Positional arguments must come before keyword arguments.\n  ,\n3 | $d: a($b: 1, 2);\n  |              ^\n  '\n  input.scss 3:14  root stylesheet\n",
  },
  {
    name: 'error/splat/before_positional/input.scss',
    data: 'a {b: rgb([1, 2]..., 3)}\n',
  },
  {
    name: 'error/splat/before_positional/error',
    data: "Error: Positional arguments must come before rest arguments.\n  ,\n1 | a {b: rgb([1, 2]..., 3)}\n  |                      ^ positional argument\n  |           ====== rest argument\n  '\n  input.scss 1:22  root stylesheet\n",
  },
  {
    name: 'error/splat/before_named/input.scss',
    data: 'a {b: rgb([1, 2]..., $blue: 3)}\n',
  },
  {
    name: 'error/splat/before_named/error',
    data: "Error: Named arguments must come before rest arguments.\n  ,\n1 | a {b: rgb([1, 2]..., $blue: 3)}\n  |                      ^^^^^^^^ named argument\n  |           ====== rest argument\n  '\n  input.scss 1:22  root stylesheet\n",
  },
]
