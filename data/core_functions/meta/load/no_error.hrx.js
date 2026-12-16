// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/no_error.hrx

export default [
  {
    name: 'README.md',
    data: "Unlike `meta.load-css()`, errors that appear during CSS extension and\nserialization aren't triggered just be loading a module with `meta.load()`.\n",
  },
  {
    name: 'extend/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'extend/_other.scss',
    data: 'a {@extend missing}\n',
  },
  {
    name: 'extend/output.css',
    data: '',
  },
  {
    name: 'serialize/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\n',
  },
  {
    name: 'serialize/_other.scss',
    data: 'a {b: (c: d)}\n',
  },
  {
    name: 'serialize/output.css',
    data: '',
  },
]
