// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/error/too_few_args.hrx

export default [
  {
    name: 'input.scss',
    data: 'a {b: mix(red)}\n',
  },
  {
    name: 'error',
    data: "Error: Missing argument $color2.\n  ,--> input.scss\n1 | a {b: mix(red)}\n  |       ^^^^^^^^ invocation\n  '\n  ,--> sass:color\n1 | @function mix($color1, $color2, $weight: 50%, $method: null) {\n  |           ================================================== declaration\n  '\n  input.scss 1:7  root stylesheet\n",
  },
]
