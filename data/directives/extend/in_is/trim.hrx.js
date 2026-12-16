// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/extend/in_is/trim.hrx

export default [
  {
    name: 'README.md',
    data: 'These are tested here rather than in the extend functions because they exercise\nbehavior relating to preserving the source specificity of various selectors\n(which is not tracked by functions) in order to comply with the second law of\nextend.\n',
  },
  {
    name: 'trimmable/context/input.scss',
    data: '// `:is(.b, .b.c)` can be reduced to `.b` because `.a` increases the total\n// specificity to 020, which is the minimum required by `.b.c`.\n:is(.a .b) {x: y}\n.b.c {@extend .b}\n',
  },
  {
    name: 'trimmable/context/output.css',
    data: ':is(.a .b) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/sibling/input.scss',
    data: '// `:is(.c, .c.d)` can be reduced to `.c` because `.a.b` increases the total\n// specificity to 020, which is the minimum required by `.c.d`.\n:is(.a.b, .c) {x: y}\n.c.d {@extend .c}\n',
  },
  {
    name: 'trimmable/sibling/output.css',
    data: ':is(.a.b, .c) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/where/parent/single/input.scss',
    data: ':where(.a) {x: y}\n.a.b {@extend .a}\n',
  },
  {
    name: 'trimmable/where/parent/single/output.css',
    data: ':where(.a) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/where/parent/sibling/input.scss',
    data: ':where(.a, .b) {x: y}\n.b.c {@extend .b}\n',
  },
  {
    name: 'trimmable/where/parent/sibling/output.css',
    data: ':where(.a, .b) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/where/grandparent/single/input.scss',
    data: ':where(:is(.a)) {x: y}\n.a.b {@extend .a}\n',
  },
  {
    name: 'trimmable/where/grandparent/single/output.css',
    data: ':where(.a) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/where/grandparent/sibling/input.scss',
    data: ':where(:is(.a, .b)) {x: y}\n.b.c {@extend .b}\n',
  },
  {
    name: 'trimmable/where/grandparent/sibling/output.css',
    data: ':where(.a, .b) {\n  x: y;\n}\n',
  },
  {
    name: 'trimmable/super_selector_with_combinator/input.scss',
    data: 'a b {\n  @extend %c;\n}\n\na > b {\n  @extend %c;\n}\n\n:is(%c) {\n  color: red;\n}\n',
  },
  {
    name: 'trimmable/super_selector_with_combinator/output.css',
    data: ':is(a b) {\n  color: red;\n}\n',
  },
  {
    name: 'untrimmable/single/input.scss',
    data: ':is(.a) {x: y}\n.a.b {@extend .a}\n',
  },
  {
    name: 'untrimmable/single/output.css',
    data: ':is(.a, .a.b) {\n  x: y;\n}\n',
  },
  {
    name: 'untrimmable/sibling/input.scss',
    data: ':is(.a, .b) {x: y}\n.b.c {@extend .b}\n',
  },
  {
    name: 'untrimmable/sibling/output.css',
    data: ':is(.a, .b, .b.c) {\n  x: y;\n}\n',
  },
  {
    name: 'untrimmable/preserves_source_specificity/input.scss',
    data: '// This will result in :is(.a, :is(.a:(.b, .a.b))), which will be trimmed down\n// to :is(.a, .a.b)\n:is(.a, :is(.a.b)) {x: y}\n.a.b {@extend .b}\n',
  },
  {
    name: 'untrimmable/preserves_source_specificity/output.css',
    data: ':is(.a, .a.b) {\n  x: y;\n}\n',
  },
  {
    name: 'multiple_options/is/top_level/input.scss',
    data: '// This generates :is(.a, .a.b., .a.c) before trimming. One of the two latter\n// selectors can be trimmed without violating the second law of extend, but not\n// both, since that would reduce the specificity to 010.\n:is(.a) {x: y}\n.a.b {@extend .a}\n.a.c {@extend .a}\n',
  },
  {
    name: 'multiple_options/is/top_level/output.css',
    data: ':is(.a, .a.c) {\n  x: y;\n}\n',
  },
  {
    name: 'multiple_options/is/nested/trimmable/input.scss',
    data: ':is(:is(.a), .b.c) {x: y}\n.a.d {@extend .a}\n.a.e {@extend .a}\n',
  },
  {
    name: 'multiple_options/is/nested/trimmable/output.css',
    data: ':is(.a, .b.c) {\n  x: y;\n}\n',
  },
  {
    name: 'multiple_options/is/nested/untrimmable/input.scss',
    data: ':is(:is(.a), .b) {x: y}\n.a.c {@extend .a}\n.a.d {@extend .a}\n',
  },
  {
    name: 'multiple_options/is/nested/untrimmable/output.css',
    data: ':is(.a, .a.d, .b) {\n  x: y;\n}\n',
  },
  {
    name: 'multiple_options/where/input.scss',
    data: ':where(.a) {x: y}\n.a.b {@extend .a}\n.a.c {@extend .a}\n',
  },
  {
    name: 'multiple_options/where/output.css',
    data: ':where(.a) {\n  x: y;\n}\n',
  },
  {
    name: 'identical/input.scss',
    data: ':is(.a) {x: y}\n.b, .b {@extend .a}\n',
  },
  {
    name: 'identical/output.css',
    data: ':is(.a, .b) {\n  x: y;\n}\n',
  },
]
