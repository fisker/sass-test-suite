// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/selector/is_superselector/error.hrx

export default [
  {
    name: 'super/parent/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("&", "c")}\n',
  },
  {
    name: 'super/parent/error',
    data: 'Error: $super: Parent selectors aren\'t allowed here.\n  ,\n1 | &\n  | ^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("&", "c")}\n  |       =================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'super/leading_combinator/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("> c", "c")}\n',
  },
  {
    name: 'super/leading_combinator/error',
    data: 'Error: $super: Selectors that aren\'t valid on their own aren\'t allowed in this function.\n  ,\n1 | > c\n  | ^^^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("> c", "c")}\n  |       ===================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'super/trailing_combinator/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c >", "c")}\n',
  },
  {
    name: 'super/trailing_combinator/error',
    data: 'Error: $super: Selectors that aren\'t valid on their own aren\'t allowed in this function.\n  ,\n1 | c >\n  | ^^^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c >", "c")}\n  |       ===================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'super/invalid/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("[c", "d")}\n',
  },
  {
    name: 'super/invalid/error',
    data: 'Error: $super: expected more input.\n  ,\n1 | [c\n  |   ^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("[c", "d")}\n  |       ==================================== invocation\n  \'\n  - 1:3  root stylesheet\n',
  },
  {
    name: 'super/type/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector(1, "c")}\n',
  },
  {
    name: 'super/type/error',
    data: 'Error: $super: 1 is not a valid selector: it must be a string,\na list of strings, or a list of lists of strings.\n  ,\n2 | a {b: selector.is-superselector(1, "c")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'sub/parent/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", "&")}\n',
  },
  {
    name: 'sub/parent/error',
    data: 'Error: $sub: Parent selectors aren\'t allowed here.\n  ,\n1 | &\n  | ^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c", "&")}\n  |       =================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'sub/leading_combinator/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", "> c")}\n',
  },
  {
    name: 'sub/leading_combinator/error',
    data: 'Error: $sub: Selectors that aren\'t valid on their own aren\'t allowed in this function.\n  ,\n1 | > c\n  | ^^^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c", "> c")}\n  |       ===================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'sub/trailing_combinator/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", "c >")}\n',
  },
  {
    name: 'sub/trailing_combinator/error',
    data: 'Error: $sub: Selectors that aren\'t valid on their own aren\'t allowed in this function.\n  ,\n1 | c >\n  | ^^^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c", "c >")}\n  |       ===================================== invocation\n  \'\n  - 1:1  root stylesheet\n',
  },
  {
    name: 'sub/invalid/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", "[d")}\n',
  },
  {
    name: 'sub/invalid/error',
    data: 'Error: $sub: expected more input.\n  ,\n1 | [d\n  |   ^ \n  \'\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c", "[d")}\n  |       ==================================== invocation\n  \'\n  - 1:3  root stylesheet\n',
  },
  {
    name: 'sub/type/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", 1)}\n',
  },
  {
    name: 'sub/type/error',
    data: 'Error: $sub: 1 is not a valid selector: it must be a string,\na list of strings, or a list of lists of strings.\n  ,\n2 | a {b: selector.is-superselector("c", 1)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'too_many_args/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c", "d", "e")}\n',
  },
  {
    name: 'too_many_args/error',
    data: 'Error: Only 2 arguments allowed, but 3 were passed.\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c", "d", "e")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  ,--> sass:selector\n1 | @function is-superselector($super, $sub) {\n  |           ============================== declaration\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'too_few_args/input.scss',
    data: '@use "sass:selector";\na {b: selector.is-superselector("c")}\n',
  },
  {
    name: 'too_few_args/error',
    data: 'Error: Missing argument $sub.\n  ,--> input.scss\n2 | a {b: selector.is-superselector("c")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  ,--> sass:selector\n1 | @function is-superselector($super, $sub) {\n  |           ============================== declaration\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
]
