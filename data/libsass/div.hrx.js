// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/div.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:list";\n@use "sass:meta";\n$x: 3/4;\n$xs: hey 3/4 ho;\n\ndiv {\n  /* $x: 3/4 */\n  a: $x;\n  b: hey $x ho;\n  /* $xs: hey 3/4 ho */\n  c: $xs;\n  d: list.nth($xs, 2);\n  e: list.nth($xs, 2) == 0.75;\n  f: meta.type-of(list.nth($xs, 2));\n}',
  },
  {
    name: 'output.css',
    data: 'div {\n  /* $x: 3/4 */\n  a: 3 / 4;\n  b: hey 3 / 4 ho;\n  /* $xs: hey 3/4 ho */\n  c: hey 3 / 4 ho;\n  d: 4 ho;\n  e: false;\n  f: list;\n}\n',
  },
]
