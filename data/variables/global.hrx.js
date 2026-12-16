// https://github.com/sass/sass-spec/blob/HEAD/spec/variables/global.hrx

export default [
  {
    name: 'overwrites_top_level/global/input.scss',
    data: "$a: first;\n\n// There's no point to this !global but it is valid.\n$a: second !global;\nb {c: $a}\n",
  },
  {
    name: 'overwrites_top_level/global/output.css',
    data: 'b {\n  c: second;\n}\n',
  },
  {
    name: 'overwrites_top_level/rule/input.scss',
    data: '$a: outer;\nb {$a: inner !global}\nc {d: $a}\n',
  },
  {
    name: 'overwrites_top_level/rule/output.css',
    data: 'c {\n  d: inner;\n}\n',
  },
  {
    name: 'overwrites_top_level/mixin/input.scss',
    data: '$a: outer;\n@mixin b {$a: inner !global}\n@include b;\nc {d: $a}\n',
  },
  {
    name: 'overwrites_top_level/mixin/output.css',
    data: 'c {\n  d: inner;\n}\n',
  },
  {
    name: 'overwrites_top_level/function/input.scss',
    data: '$a: outer;\n@function b() {\n  $a: inner !global;\n  @return null;\n}\n$_: b();\nc {d: $a}\n',
  },
  {
    name: 'overwrites_top_level/function/output.css',
    data: 'c {\n  d: inner;\n}\n',
  },
  {
    name: 'error/first_declaration/top_level/input.scss',
    data: '$a: b !global;\n',
  },
  {
    name: 'error/first_declaration/top_level/error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n1 | $a: b !global;\n  | ^^^^^^^^^^^^^\n  '\n  input.scss 1:1  root stylesheet\n",
  },
  {
    name: 'error/first_declaration/rule/input.scss',
    data: 'a {\n  $b: c !global;\n}\n',
  },
  {
    name: 'error/first_declaration/rule/error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n2 |   $b: c !global;\n  |   ^^^^^^^^^^^^^\n  '\n  input.scss 2:3  root stylesheet\n",
  },
  {
    name: 'error/first_declaration/mixin/input.scss',
    data: '@mixin a {\n  $b: c !global;\n}\n@include a;\n',
  },
  {
    name: 'error/first_declaration/mixin/error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n2 |   $b: c !global;\n  |   ^^^^^^^^^^^^^\n  '\n  input.scss 2:3  a()\n  input.scss 4:1  root stylesheet\n",
  },
  {
    name: 'error/first_declaration/function/input.scss',
    data: '@function a() {\n  $b: c !global;\n  @return null;\n}\n$_: a();\n',
  },
  {
    name: 'error/first_declaration/function/error',
    data: "Error: !global assignments may not declare new variables.\n  ,\n2 |   $b: c !global;\n  |   ^^^^^^^^^^^^^\n  '\n  input.scss 2:3  a()\n  input.scss 5:5  root stylesheet\n",
  },
]
