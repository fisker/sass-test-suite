// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/error/member.hrx

export default [
  {
    name: 'README.md',
    data: 'Members from modules loaded by `load` are not avaialable in the loading module.\n',
  },
  {
    name: 'global/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\na {b: $c}\n',
  },
  {
    name: 'global/_other.scss',
    data: '$c: d;\n',
  },
  {
    name: 'global/error',
    data: "Error: Undefined variable.\n  ,\n3 | a {b: $c}\n  |       ^^\n  '\n  input.scss 3:7  root stylesheet\n",
  },
  {
    name: 'namespace/input.scss',
    data: '@use "sass:meta";\n$_: meta.load("other");\na {b: other.$c}\n',
  },
  {
    name: 'namespace/_other.scss',
    data: '$c: d;\n',
  },
  {
    name: 'namespace/error',
    data: 'Error: There is no module with namespace "other".\n  ,\n3 | a {b: other.$c}\n  |       ^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
]
