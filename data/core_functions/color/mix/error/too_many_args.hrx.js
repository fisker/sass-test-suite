// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/too_many_args.hrx

export default [
  {
    name: 'input.scss',
    data: 'a {b: mix(red, blue, 30%, lch, 1)}\n',
  },
  {
    name: 'error',
    data: "Error: Only 4 arguments allowed, but 5 were passed.\n  ,--> input.scss\n1 | a {b: mix(red, blue, 30%, lch, 1)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:color\n1 | @function mix($color1, $color2, $weight: 50%, $method: null) {\n  |           ================================================== declaration\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
