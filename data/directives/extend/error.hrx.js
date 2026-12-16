// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/extend/error.hrx

export default [
  {
    name: 'complex/input.scss',
    data: 'a b {\n  a: b;\n}\nc {\n  @extend a b;\n}\n',
  },
  {
    name: 'complex/error',
    data: "Error: complex selectors may not be extended.\n  ,\n5 |   @extend a b;\n  |           ^^^\n  '\n  input.scss 5:11  root stylesheet\n",
  },
  {
    name: 'compound/input.scss',
    data: 'a:hover {\n  a: b;\n}\nb {\n  @extend a:hover;\n}\n',
  },
  {
    name: 'compound/error',
    data: "Error: compound selectors may no longer be extended.\nConsider `@extend a, :hover` instead.\nSee https://sass-lang.com/d/extend-compound for details.\n\n  ,\n5 |   @extend a:hover;\n  |           ^^^^^^^\n  '\n  input.scss 5:11  root stylesheet\n",
  },
  {
    name: 'bogus/leading/input.scss',
    data: 'a {b: c}\n> d {@extend a}\n',
  },
  {
    name: 'bogus/leading/error',
    data: "Error: This selector is invalid CSS and can't be an extender.\n  ,\n2 | > d {@extend a}\n  | ^^^ invalid selector\n  |      ========= @extend rule\n  '\n  input.scss 2:1  root stylesheet\n",
  },
  {
    name: 'bogus/trailing/input.scss',
    data: 'a {b: c}\nd + {@extend a}\n',
  },
  {
    name: 'bogus/trailing/error',
    data: "Error: This selector is invalid CSS and can't be an extender.\n  ,\n2 | d + {@extend a}\n  | ^^^ invalid selector\n  |      ========= @extend rule\n  '\n  input.scss 2:1  root stylesheet\n",
  },
  {
    name: 'bogus/multi/leading/input.scss',
    data: 'a {b: c}\n+ ~ d {@extend a}\n',
  },
  {
    name: 'bogus/multi/leading/error',
    data: "Error: expected selector.\n  ,\n2 | + ~ d {@extend a}\n  |   ^\n  '\n  input.scss 2:3  root stylesheet\n",
  },
  {
    name: 'bogus/multi/trailing/input.scss',
    data: 'a {b: c}\nd > + {@extend a}\n',
  },
  {
    name: 'bogus/multi/trailing/error',
    data: "Error: expected selector.\n  ,\n2 | d > + {@extend a}\n  |     ^\n  '\n  input.scss 2:5  root stylesheet\n",
  },
  {
    name: 'bogus/multi/middle/input.scss',
    data: 'a {b: c}\nd ~ > c {@extend a}\n',
  },
  {
    name: 'bogus/multi/middle/error',
    data: "Error: expected selector.\n  ,\n2 | d ~ > c {@extend a}\n  |     ^\n  '\n  input.scss 2:5  root stylesheet\n",
  },
  {
    name: 'bogus/only/input.scss',
    data: 'a {b: c}\n+ {@extend a}\n',
  },
  {
    name: 'bogus/only/error',
    data: "Error: This selector is invalid CSS and can't be an extender.\n  ,\n2 | + {@extend a}\n  | ^ invalid selector\n  |    ========= @extend rule\n  '\n  input.scss 2:1  root stylesheet\n",
  },
  {
    name: 'no_selector/input.scss',
    data: 'a {@extend}\n',
  },
  {
    name: 'no_selector/error',
    data: "Error: expected selector.\n  ,\n1 | a {@extend}\n  |           ^\n  '\n  input.scss 1:11  root stylesheet\n",
  },
  {
    name: 'cross_media/before/extend_in_media/input.scss',
    data: '@media screen {\n  a {@extend b}\n}\n\nb {c: d}\n',
  },
  {
    name: 'cross_media/before/extend_in_media/error',
    data: "Error: You may not @extend selectors across media queries.\n    ,\n1   | @media screen {\n    |        ====== extension @media\n2   |   a {@extend b}\n    |      ^^^^^^^^^ extension\n... |\n5   | b {c: d}\n    | = extended selector\n    '\n  input.scss 2:6  root stylesheet\n",
  },
  {
    name: 'cross_media/before/both_in_media/input.scss',
    data: '@media screen {\n  a {@extend b}\n}\n\n@media print {\n  b {c: d}\n}\n',
  },
  {
    name: 'cross_media/before/both_in_media/error',
    data: "Error: You may not @extend selectors across media queries.\n    ,\n1   | @media screen {\n    |        ====== extension @media\n2   |   a {@extend b}\n    |      ^^^^^^^^^ extension\n... |\n5   | @media print {\n    |        ===== extended selector @media\n6   |   b {c: d}\n    |   = extended selector\n    '\n  input.scss 2:6  root stylesheet\n",
  },
  {
    name: 'cross_media/after/extend_in_media/input.scss',
    data: 'a {b: c}\n\n@media screen {\n  d {@extend a}\n}\n',
  },
  {
    name: 'cross_media/after/extend_in_media/error',
    data: "Error: You may not @extend selectors across media queries.\n    ,\n1   | a {b: c}\n    | = extended selector\n... |\n3   | @media screen {\n    |        ====== extension @media\n4   |   d {@extend a}\n    |      ^^^^^^^^^ extension\n    '\n  input.scss 4:6  root stylesheet\n",
  },
  {
    name: 'cross_media/after/both_in_media/input.scss',
    data: '@media print {\n  a {b: c}\n}\n\n@media screen {\n  d {@extend a}\n}\n',
  },
  {
    name: 'cross_media/after/both_in_media/error',
    data: "Error: You may not @extend selectors across media queries.\n    ,\n1   | @media print {\n    |        ===== extended selector @media\n2   |   a {b: c}\n    |   = extended selector\n... |\n5   | @media screen {\n    |        ====== extension @media\n6   |   d {@extend a}\n    |      ^^^^^^^^^ extension\n    '\n  input.scss 6:6  root stylesheet\n",
  },
  {
    name: 'cross_media/merged/input.scss',
    data: '@media screen {\n  a {@extend b !optional}\n}\n\n@media print {\n  a {@extend b !optional}\n}\n',
  },
  {
    name: 'cross_media/merged/error',
    data: "Error: You may not @extend the same selector from within different media queries.\n    ,\n1   | @media screen {\n    |        ====== first extension @media\n2   |   a {@extend b !optional}\n    |      =================== first extension\n... |\n5   | @media print {\n    |        ===== second extension @media\n6   |   a {@extend b !optional}\n    |      ^^^^^^^^^^^^^^^^^^^ second extension\n    '\n  input.scss 6:6  root stylesheet\n",
  },
]
