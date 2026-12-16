// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/mixin/error.hrx

export default [
  {
    name: 'duplicate_parameter/non_rest/input.scss',
    data: '@mixin a($b, $b) {}\n',
  },
  {
    name: 'duplicate_parameter/non_rest/error',
    data: "Error: Duplicate parameter.\n  ,\n1 | @mixin a($b, $b) {}\n  |          ^^ first\n  |              == second\n  '\n  input.scss 1:10  root stylesheet\n",
  },
  {
    name: 'duplicate_parameter/rest/input.scss',
    data: '@mixin a($b, $b...) {}\n',
  },
  {
    name: 'duplicate_parameter/rest/error',
    data: "Error: Duplicate parameter.\n  ,\n1 | @mixin a($b, $b...) {}\n  |          ^^ first\n  |              ===== second\n  '\n  input.scss 1:10  root stylesheet\n",
  },
]
