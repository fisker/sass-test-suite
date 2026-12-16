// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/error/too_few_args.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n$_: meta.load();\n',
  },
  {
    name: 'error',
    data: "Error: Missing argument $url.\n  ,--> input.scss\n2 | $_: meta.load();\n  |     ^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @function load($url, $with: null) {\n  |           ======================= declaration\n  '\n  input.scss 2:5  root stylesheet\n",
  },
]
