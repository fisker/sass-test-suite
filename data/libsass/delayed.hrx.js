// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass/delayed.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:list";\n$x: a 3/4 b;\n$y: hey;\n\n@function foo() {\n  @return 3/4;\n}\n\ndiv {\n  hoo: 3/4;\n  goo: list.nth($x, 2);\n  foo: 15 / list.nth($x, 2);\n  foo: .25 + list.nth($x, 2);\n  coo: 2/3 / list.nth($x, 2);\n  bar: $y and true;\n  bar: false and true;\n  bar: (false) and true;\n  @each $elem in $x {\n    blah: $elem;\n  }\n  bloo: foo();\n  @warn 2/3;\n  blix: "hey #{list.nth($x, 2)} ho";\n}\n\n@media screen and (hux: 3/4) {\n  div {\n    color: red;\n  }\n}\n\n@warn "blah blah";\n\ndiv {\n  blah: "ho #{list.nth($x, 2) } ho";\n}\n\nspan {\n  fludge: (true and 3/4);\n}',
  },
  {
    name: 'output.css',
    data: 'div {\n  hoo: 3 / 4;\n  goo: 4 b;\n  foo: 15 / 4 b;\n  foo: 0.254 b;\n  coo: 2 / 3 / 4 b;\n  bar: true;\n  bar: false;\n  bar: false;\n  blah: a 3;\n  blah: 4 b;\n  bloo: 3 / 4;\n  blix: "hey 4 b ho";\n}\n\n@media screen and (hux: 3 / 4) {\n  div {\n    color: red;\n  }\n}\ndiv {\n  blah: "ho 4 b ho";\n}\n\nspan {\n  fludge: 3 / 4;\n}\n',
  },
  {
    name: 'warning',
    data: 'WARNING: 2 / 3\n    input.scss 22:3  root stylesheet\n\nWARNING: blah blah\n    input.scss 32:1  root stylesheet\n',
  },
]
