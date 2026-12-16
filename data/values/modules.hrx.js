// https://github.com/sass/sass-spec/blob/HEAD/spec/values/modules.hrx

export default [
  {
    name: 'error/addition/input.scss',
    data: '@use "sass:meta";\n$_: meta.get-module(meta) + meta.get-module(meta);\n',
  },
  {
    name: 'error/addition/error',
    data: 'Error: Undefined operation "get-module("meta") + get-module("meta")".\n  ,\n2 | $_: meta.get-module(meta) + meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/subtraction/input.scss',
    data: '@use "sass:meta";\n$_: meta.get-module(meta) - meta.get-module(meta);\n',
  },
  {
    name: 'error/subtraction/error',
    data: 'Error: Undefined operation "get-module("meta") - get-module("meta")".\n  ,\n2 | $_: meta.get-module(meta) - meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/multiplication/input.scss',
    data: '@use "sass:meta";\n$_: meta.get-module(meta) * meta.get-module(meta);\n',
  },
  {
    name: 'error/multiplication/error',
    data: 'Error: Undefined operation "get-module("meta") * get-module("meta")".\n  ,\n2 | $_: meta.get-module(meta) * meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/division/input.scss',
    data: '@use "sass:math";\n@use "sass:meta";\n$_: math.div(meta.get-module(meta), meta.get-module(meta));\n',
  },
  {
    name: 'error/division/error',
    data: 'Error: Undefined operation "get-module("meta") / get-module("meta")".\n  ,\n3 | $_: math.div(meta.get-module(meta), meta.get-module(meta));\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:5  root stylesheet\n',
  },
  {
    name: 'error/modulo/input.scss',
    data: '@use "sass:meta";\n$_: meta.get-module(meta) % meta.get-module(meta);\n',
  },
  {
    name: 'error/modulo/error',
    data: 'Error: Undefined operation "get-module("meta") % get-module("meta")".\n  ,\n2 | $_: meta.get-module(meta) % meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/unary/plus/input.scss',
    data: '@use "sass:meta";\n$_: +meta.get-module(meta);\n',
  },
  {
    name: 'error/unary/plus/error',
    data: 'Error: Undefined operation "+get-module("meta")".\n  ,\n2 | $_: +meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/unary/minus/input.scss',
    data: '@use "sass:meta";\n$_: -(meta.get-module(meta));\n',
  },
  {
    name: 'error/unary/minus/error',
    data: 'Error: Undefined operation "-(get-module("meta"))".\n  ,\n2 | $_: -(meta.get-module(meta));\n  |     ^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
  {
    name: 'error/unary/slash/input.scss',
    data: '@use "sass:meta";\n$_: /meta.get-module(meta);\n',
  },
  {
    name: 'error/unary/slash/error',
    data: 'Error: Undefined operation "/get-module("meta")".\n  ,\n2 | $_: /meta.get-module(meta);\n  |     ^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:5  root stylesheet\n',
  },
]
