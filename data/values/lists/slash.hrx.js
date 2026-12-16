// https://github.com/sass/sass-spec/blob/HEAD/spec/values/lists/slash.hrx

export default [
  {
    name: 'output/nested/in/space/input.scss',
    data: '@use "sass:list";\na {b: (c / d) (e / f)}\n',
  },
  {
    name: 'output/nested/in/space/output.css',
    data: 'a {\n  b: c / d e / f;\n}\n',
  },
  {
    name: 'output/nested/in/comma/input.scss',
    data: '@use "sass:list";\n@use "sass:meta";\na {\n  $result: b / c, d / e;\n  value: $result;\n  inspect: meta.inspect($result);\n}\n',
  },
  {
    name: 'output/nested/in/comma/output.css',
    data: 'a {\n  value: b / c, d / e;\n  inspect: b / c, d / e;\n}\n',
  },
  {
    name: 'output/nested/in/slash/input.scss',
    data: '@use "sass:list";\na {b: (c / d) / (e / f)}\n',
  },
  {
    name: 'output/nested/in/slash/output.css',
    data: 'a {\n  b: c / d / e / f;\n}\n',
  },
  {
    name: 'output/nested/outside/space/input.scss',
    data: '@use "sass:list";\n@use "sass:meta";\na {\n  $result: b c / d e;\n  value: $result;\n  inspect: meta.inspect($result);\n}\n',
  },
  {
    name: 'output/nested/outside/space/output.css',
    data: 'a {\n  value: b c / d e;\n  inspect: b c / d e;\n}\n',
  },
  {
    name: 'output/nested/comma_in/slash/input.scss',
    data: '@use "sass:list";\na {b: (c, d) / (e, f)}\n',
  },
  {
    name: 'output/nested/comma_in/slash/output.css',
    data: 'a {\n  b: c, d / e, f;\n}\n',
  },
  {
    name: 'output/bracketed_slash/input.scss',
    data: '@use "sass:list";\n// CSS doesn\'t use slash-separated bracketed lists, but Sass supports them in\n// case one day that changes.\na {b: [c / d / e / f]}\n',
  },
  {
    name: 'output/bracketed_slash/output.css',
    data: 'a {\n  b: [c / d / e / f];\n}\n',
  },
  {
    name: 'functions/length/input.scss',
    data: '@use "sass:list";\na {b: list.length(c / d / e / f / g)}\n',
  },
  {
    name: 'functions/length/output.css',
    data: 'a {\n  b: 5;\n}\n',
  },
  {
    name: 'functions/nth/input.scss',
    data: '@use "sass:list";\na {b: list.nth(c / d / e / f / g, 3)}\n',
  },
  {
    name: 'functions/nth/output.css',
    data: 'a {\n  b: e;\n}\n',
  },
  {
    name: 'syntax/empty/single/input.scss',
    data: 'a {b: c / / d}\n',
  },
  {
    name: 'syntax/empty/single/output.css',
    data: 'a {\n  b: c / / d;\n}\n',
  },
  {
    name: 'syntax/empty/multiple_empty/input.scss',
    data: 'a {b: c / / / / d}\n',
  },
  {
    name: 'syntax/empty/multiple_empty/output.css',
    data: 'a {\n  b: c / / / / d;\n}\n',
  },
  {
    name: 'syntax/empty/multiple_non_empty/input.scss',
    data: 'a {b: c / / d / e /f}\n',
  },
  {
    name: 'syntax/empty/multiple_non_empty/output.css',
    data: 'a {\n  b: c / / d / e / f;\n}\n',
  },
  {
    name: 'syntax/error/empty/unbracketed/single/final/input.scss',
    data: 'a {\n  b: c /;\n}\n',
  },
  {
    name: 'syntax/error/empty/unbracketed/single/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: c /;\n  |         ^\n  '\n  input.scss 2:9  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/unbracketed/single/both/input.scss',
    data: 'a {\n  b: /;\n}\n',
  },
  {
    name: 'syntax/error/empty/unbracketed/single/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: /;\n  |       ^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/unbracketed/comma/final/input.scss',
    data: 'a {\n  b: c /, d;\n}\n',
  },
  {
    name: 'syntax/error/empty/unbracketed/comma/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: c /, d;\n  |         ^\n  '\n  input.scss 2:9  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/unbracketed/comma/both/input.scss',
    data: 'a {\n  b: /, c;\n}\n',
  },
  {
    name: 'syntax/error/empty/unbracketed/comma/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: /, c;\n  |       ^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/bracketed/single/final/input.scss',
    data: 'a {\n  b: [c /];\n}\n',
  },
  {
    name: 'syntax/error/empty/bracketed/single/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: [c /];\n  |          ^\n  '\n  input.scss 2:10  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/bracketed/single/both/input.scss',
    data: 'a {\n  b: [/];\n}\n',
  },
  {
    name: 'syntax/error/empty/bracketed/single/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: [/];\n  |        ^\n  '\n  input.scss 2:8  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/bracketed/comma/final/input.scss',
    data: 'a {\n  b: [c /, d];\n}\n',
  },
  {
    name: 'syntax/error/empty/bracketed/comma/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: [c /, d];\n  |          ^\n  '\n  input.scss 2:10  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/bracketed/comma/both/input.scss',
    data: 'a {\n  b: [/, c];\n}\n',
  },
  {
    name: 'syntax/error/empty/bracketed/comma/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: [/, c];\n  |        ^\n  '\n  input.scss 2:8  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/parens/single/final/input.scss',
    data: 'a {\n  b: (c /);\n}\n',
  },
  {
    name: 'syntax/error/empty/parens/single/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: (c /);\n  |          ^\n  '\n  input.scss 2:10  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/parens/single/both/input.scss',
    data: 'a {\n  b: (/);\n}\n',
  },
  {
    name: 'syntax/error/empty/parens/single/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: (/);\n  |        ^\n  '\n  input.scss 2:8  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/parens/comma/final/input.scss',
    data: 'a {\n  b: (c /, d);\n}\n',
  },
  {
    name: 'syntax/error/empty/parens/comma/final/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: (c /, d);\n  |          ^\n  '\n  input.scss 2:10  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/parens/comma/both/input.scss',
    data: 'a {\n  b: (/, c);\n}\n',
  },
  {
    name: 'syntax/error/empty/parens/comma/both/error',
    data: "Error: Expected expression.\n  ,\n2 |   b: (/, c);\n  |        ^\n  '\n  input.scss 2:8  root stylesheet\n",
  },
  {
    name: 'syntax/error/empty/no_whitespace/input.scss',
    data: "// This is parsed as a silent comment in SCSS, although it's allowed in plain\n// CSS.\na {\n  b: [c // d];\n}\n",
  },
  {
    name: 'syntax/error/empty/no_whitespace/error',
    data: 'Error: expected "]".\n  ,\n4 |   b: [c // d];\n  |               ^\n  \'\n  input.scss 4:15  root stylesheet\n',
  },
]
