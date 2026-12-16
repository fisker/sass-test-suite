// https://github.com/sass/sass-spec/blob/HEAD/spec/callable/arguments/mixin.hrx

export default [
  {
    name: '_utils.scss',
    data: "@use 'sass:meta';\n\n@mixin a($args...) {\n  b {\n    positional: meta.inspect($args);\n    named: meta.inspect(meta.keywords($args));\n  }\n}\n",
  },
  {
    name: 'trailing_comma/positional/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1, );\n",
  },
  {
    name: 'trailing_comma/positional/output.css',
    data: 'b {\n  positional: (1,);\n  named: ();\n}\n',
  },
  {
    name: 'trailing_comma/named/alone/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a($c: 1, );\n",
  },
  {
    name: 'trailing_comma/named/alone/output.css',
    data: 'b {\n  positional: ();\n  named: (c: 1);\n}\n',
  },
  {
    name: 'trailing_comma/named/after_positional/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1, $c: 2, );\n",
  },
  {
    name: 'trailing_comma/named/after_positional/output.css',
    data: 'b {\n  positional: (1,);\n  named: (c: 2);\n}\n',
  },
  {
    name: 'trailing_comma/rest/alone/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1..., );\n",
  },
  {
    name: 'trailing_comma/rest/alone/output.css',
    data: 'b {\n  positional: (1,);\n  named: ();\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_positional/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1, 2..., );\n",
  },
  {
    name: 'trailing_comma/rest/after_positional/output.css',
    data: 'b {\n  positional: 1, 2;\n  named: ();\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_named/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a($c: 1, 2..., );\n",
  },
  {
    name: 'trailing_comma/rest/after_named/output.css',
    data: 'b {\n  positional: (2,);\n  named: (c: 1);\n}\n',
  },
  {
    name: 'trailing_comma/rest/after_both/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1, $c: 2, 3..., );\n",
  },
  {
    name: 'trailing_comma/rest/after_both/output.css',
    data: 'b {\n  positional: 1, 3;\n  named: (c: 2);\n}\n',
  },
  {
    name: 'trailing_comma/keyword_rest/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a(1..., (c: 2)..., );\n",
  },
  {
    name: 'trailing_comma/keyword_rest/output.css',
    data: 'b {\n  positional: (1,);\n  named: (c: 2);\n}\n',
  },
  {
    name: 'error/comma_only/input.scss',
    data: "@use 'callable/arguments/mixin/utils';\n@include utils.a( , );\n",
  },
  {
    name: 'error/comma_only/error',
    data: 'Error: expected ")".\n  ,\n2 | @include utils.a( , );\n  |                   ^\n  \'\n  input.scss 2:19  root stylesheet\n',
  },
  {
    name: 'error/positional_after_named/input.scss',
    data: '@mixin a($b, $c) {}\n\n@include a($b: 1, 2) {}\n',
  },
  {
    name: 'error/positional_after_named/error',
    data: "Error: Positional arguments must come before keyword arguments.\n  ,\n3 | @include a($b: 1, 2) {}\n  |                   ^\n  '\n  input.scss 3:19  root stylesheet\n",
  },
  {
    name: 'error/duplicate_named/input.scss',
    data: '@mixin a($b) {}\n\n@include a($b: 1, $b: 2);\n',
  },
  {
    name: 'error/duplicate_named/error',
    data: "Error: Duplicate argument.\n  ,\n3 | @include a($b: 1, $b: 2);\n  |                   ^^\n  '\n  input.scss 3:19  root stylesheet\n",
  },
  {
    name: 'error/duplicate_named_normalization/input.scss',
    data: '@mixin a($b-c) {}\n\n@include a($b-c: 1, $b_c: 2);\n',
  },
  {
    name: 'error/duplicate_named_normalization/error',
    data: "Error: Duplicate argument.\n  ,\n3 | @include a($b-c: 1, $b_c: 2);\n  |                     ^^^^\n  '\n  input.scss 3:21  root stylesheet\n",
  },
  {
    name: 'error/splat/before_positional/input.scss',
    data: '@mixin a($b, $args...) {}\n@include a([1, 2]..., 3);\n',
  },
  {
    name: 'error/splat/before_positional/error',
    data: "Error: Positional arguments must come before rest arguments.\n  ,\n2 | @include a([1, 2]..., 3);\n  |                       ^ positional argument\n  |            ====== rest argument\n  '\n  input.scss 2:23  root stylesheet\n",
  },
  {
    name: 'error/splat/before_named/input.scss',
    data: '// TODO - https://github.com/sass/sass-spec/issues/2073: This will be an error in Dart Sass 2\n@mixin a($a, $b, $c) {}\n@include a([1, 2]..., $c: 3);\n',
  },
  {
    name: 'error/splat/before_named/error',
    data: "Error: Named arguments must come before rest arguments.\n  ,\n3 | @include a([1, 2]..., $c: 3);\n  |                       ^^^^^ named argument\n  |            ====== rest argument\n  '\n  input.scss 3:23  root stylesheet\n",
  },
]
