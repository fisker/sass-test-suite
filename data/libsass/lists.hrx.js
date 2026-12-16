// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/lists.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:list";\n@use "sass:meta";\ndiv {\n  $list: list.append(1/2 3, 4);\n  content: (1 2 3) == (1, 2, 3);\n  content: (1 2 3) == (1 2 3);\n  content: var $list;\n  content: lit (1/2 3 4);\n  content: (1/2 3 4) == $list;\n  a: list.length((1/2 3 4)), list.length($list);\n  b: list.nth((1/2 3 4), 1), list.nth($list, 1);\n  content: (1/2 3 4) == (1/2 3 4);\n  /***/\n  content: list.length($list);\n  content: meta.type-of(list.nth($list, 1));\n  content: list.nth($list, 1);\n  content: list.nth(1/2 3 4, 1);\n  $a: 1 2 3;\n  $b: (1 2 3);\n  content: $a == $b;\n  content: 1 2 () 3;\n  color: red == #ff0000;\n  $color-list : fudge red blue;\n  color: list.nth($color-list, 2) == #ff0000;\n  color: list.nth($color-list, 2) == red;\n}',
  },
  {
    name: 'output.css',
    data: 'div {\n  content: false;\n  content: true;\n  content: var 1 / 2 3 / 4;\n  content: lit 1 / 2 3 4;\n  content: false;\n  a: 2, 3;\n  b: 1, 1;\n  content: true;\n  /***/\n  content: 3;\n  content: number;\n  content: 1;\n  content: 1;\n  content: true;\n  content: 1 2 3;\n  color: true;\n  color: true;\n  color: true;\n}\n',
  },
]
