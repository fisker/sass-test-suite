// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/sass/selectors.hrx

export default [
  {
    name: 'input.sass',
    data: '.test\n  foo: bar\n  ~\n    tilde: true\n  +\n    adjancent: true\n  >\n    child: true\n  *\n    universal: true\n  [foo]\n    attribute: true\n\n@mixin selector-2()\n  foo: bar\n\n.selector-0\n  + .selector-1\n    color: rebeccapurple\n  = selector-2\n    color: yellow\n\nmultiple, lines,\nseparated by,\ncommas\n  and,\n  indented\n    x: y\n',
  },
  {
    name: 'error',
    data: "Error: This selector is only valid for nesting and shouldn't have children other than\nstyle rules.\n  ,\n3 |   ~\n  |   ^ invalid selector\n4 |     tilde: true\n  |     =========== this is not a style rule\n  '\n  input.sass 3:3  root stylesheet\n",
  },
]
