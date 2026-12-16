// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/core_module.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("sass:color", $with: (a: b));\n',
  },
  {
    name: 'error',
    data: 'Error: Built-in module sass:color can\'t be configured.\n  ,\n2 | @include meta.load-css("sass:color", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:1  root stylesheet\n',
  },
]
