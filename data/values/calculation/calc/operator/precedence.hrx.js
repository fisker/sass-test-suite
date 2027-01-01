// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/precedence.hrx

export default [
  {
    name: 'simplified/additive/input.scss',
    data: 'a {b: calc(1px + 20px - 300px + 4000px - 50000px)}\n',
  },
  {
    name: 'simplified/additive/output.css',
    data: 'a {\n  b: -46279px;\n}\n',
  },
  {
    name: 'simplified/multiplicative/input.scss',
    data: 'a {b: calc(2 * 3 / 5 * 7 / 11)}\n',
  },
  {
    name: 'simplified/multiplicative/output.css',
    data: 'a {\n  b: 0.7636363636;\n}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain/input.scss',
    data: 'a {b: calc(2 * 3 + 4 / 5 - 6 / 7 + 8)}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain/output.css',
    data: 'a {\n  b: 13.9428571429;\n}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/head/input.scss',
    data: 'a {b: calc(1 + 2 / 3)}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/head/output.css',
    data: 'a {\n  b: 1.6666666667;\n}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain_head/input.scss',
    data: 'a {b: calc(1 - 2 + 3 - 4 / 5)}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain_head/output.css',
    data: 'a {\n  b: 1.2;\n}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/tail/input.scss',
    data: 'a {b: calc(1 / 2 + 3)}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/tail/output.css',
    data: 'a {\n  b: 3.5;\n}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain_tail/input.scss',
    data: 'a {b: calc(1 / 2 - 3 + 4 - 5)}\n',
  },
  {
    name: 'simplified/multiplicative_and_additive/chain_tail/output.css',
    data: 'a {\n  b: -3.5;\n}\n',
  },
  {
    name: 'simplified/all/head/input.scss',
    data: '// Regression test\na {b: calc(1 + 2 * 3 / 4)}\n',
  },
  {
    name: 'simplified/all/head/output.css',
    data: 'a {\n  b: 2.5;\n}\n',
  },
  {
    name: 'simplified/all/tail/input.scss',
    data: '// Regression test\na {b: calc(1 / 2 * 3 + 4)}\n',
  },
  {
    name: 'simplified/all/tail/output.css',
    data: 'a {\n  b: 5.5;\n}\n',
  },
  {
    name: 'simplified/parens/multiplicative_and_additive/input.scss',
    data: 'a {b: calc(2 * (3 + 4) / (5 - 6))}\n',
  },
  {
    name: 'simplified/parens/multiplicative_and_additive/output.css',
    data: 'a {\n  b: -14;\n}\n',
  },
  {
    name: 'simplified/parens/multiplicative/input.scss',
    data: 'a {b: calc(1 / (2 * 3))}\n',
  },
  {
    name: 'simplified/parens/multiplicative/output.css',
    data: 'a {\n  b: 0.1666666667;\n}\n',
  },
  {
    name: 'preserved/additive/parens/input.scss',
    data: 'a {b: calc(1px + (2% - 3em))}\n',
  },
  {
    name: 'preserved/additive/parens/output.css',
    data: 'a {\n  b: calc(1px + 2% - 3em);\n}\n',
  },
  {
    name: 'preserved/additive/calculation/input.scss',
    data: 'a {b: calc(1px + calc(2% - 3em))}\n',
  },
  {
    name: 'preserved/additive/calculation/output.css',
    data: 'a {\n  b: calc(1px + 2% - 3em);\n}\n',
  },
  {
    name: 'preserved/additive/degenerate/no_unit/input.scss',
    data: 'a {b: calc(var(--c) + infinity)}\n',
  },
  {
    name: 'preserved/additive/degenerate/no_unit/output.css',
    data: 'a {\n  b: calc(var(--c) + infinity);\n}\n',
  },
  {
    name: 'preserved/additive/degenerate/unit/input.scss',
    data: 'a {b: calc(var(--c) + infinity * 1%)}\n',
  },
  {
    name: 'preserved/additive/degenerate/unit/output.css',
    data: 'a {\n  b: calc(var(--c) + infinity * 1%);\n}\n',
  },
  {
    name: 'preserved/multiplicative/default/parens/input.scss',
    data: 'a {b: calc(1px * (2 / var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative/default/parens/output.css',
    data: 'a {\n  b: calc(1px * 2 / var(--c));\n}\n',
  },
  {
    name: 'preserved/multiplicative/default/calculation/input.scss',
    data: 'a {b: calc(1px * calc(2 / var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative/default/calculation/output.css',
    data: 'a {\n  b: calc(1px * 2 / var(--c));\n}\n',
  },
  {
    name: 'preserved/multiplicative/default/degenerate/input.scss',
    data: 'a {b: calc(var(--c) / infinity)}\n',
  },
  {
    name: 'preserved/multiplicative/default/degenerate/output.css',
    data: 'a {\n  b: calc(var(--c) / infinity);\n}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/parens/input.scss',
    data: 'a {b: calc(1px / (2 * var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/parens/output.css',
    data: 'a {\n  b: calc(1px / (2 * var(--c)));\n}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/degenerate/input.scss',
    data: 'a {b: calc(var(--c) / (infinity * 1px))}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/degenerate/output.css',
    data: 'a {\n  b: calc(var(--c) / (infinity * 1px));\n}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/calculation/input.scss',
    data: 'a {b: calc(1px / calc(2 * var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative/needs_parens/calculation/output.css',
    data: 'a {\n  b: calc(1px / (2 * var(--c)));\n}\n',
  },
  {
    name: 'preserved/additive_then_multiplicative/parens/input.scss',
    data: 'a {b: calc(1px + (2px * var(--c)))}\n',
  },
  {
    name: 'preserved/additive_then_multiplicative/parens/output.css',
    data: 'a {\n  b: calc(1px + 2px * var(--c));\n}\n',
  },
  {
    name: 'preserved/additive_then_multiplicative/calculation/input.scss',
    data: 'a {b: calc(1px + calc(2px * var(--c)))}\n',
  },
  {
    name: 'preserved/additive_then_multiplicative/calculation/output.css',
    data: 'a {\n  b: calc(1px + 2px * var(--c));\n}\n',
  },
  {
    name: 'preserved/multiplicative_then_additive/parens/input.scss',
    data: 'a {b: calc(1px * (2 + var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative_then_additive/parens/output.css',
    data: 'a {\n  b: calc(1px * (2 + var(--c)));\n}\n',
  },
  {
    name: 'preserved/multiplicative_then_additive/calculation/input.scss',
    data: 'a {b: calc(1px * calc(2 + var(--c)))}\n',
  },
  {
    name: 'preserved/multiplicative_then_additive/calculation/output.css',
    data: 'a {\n  b: calc(1px * (2 + var(--c)));\n}\n',
  },
  {
    name: 'interpolation/parens/input.scss',
    data: 'a {b: calc((#{c}))}\n',
  },
  {
    name: 'interpolation/parens/output.css',
    data: 'a {\n  b: calc((c));\n}\n',
  },
  {
    name: 'interpolation/calculation/plain/input.scss',
    data: 'a {b: calc(calc(#{c}))}\n',
  },
  {
    name: 'interpolation/calculation/plain/output.css',
    data: 'a {\n  b: calc(c);\n}\n',
  },
  {
    name: 'interpolation/calculation/whitespace/input.scss',
    data: 'a {b: calc(calc(#{"c "}))}\n',
  },
  {
    name: 'interpolation/calculation/whitespace/output.css',
    data: 'a {\n  b: calc((c ));\n}\n',
  },
  {
    name: 'interpolation/calculation/slash/input.scss',
    data: 'a {b: calc(calc(#{"c/"}))}\n',
  },
  {
    name: 'interpolation/calculation/slash/output.css',
    data: 'a {\n  b: calc((c/));\n}\n',
  },
  {
    name: 'interpolation/calculation/asterisk/input.scss',
    data: 'a {b: calc(calc(#{"c*"}))}\n',
  },
  {
    name: 'interpolation/calculation/asterisk/output.css',
    data: 'a {\n  b: calc((c*));\n}\n',
  },
]
