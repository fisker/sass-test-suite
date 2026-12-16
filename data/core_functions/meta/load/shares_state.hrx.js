// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/shares_state.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:meta";\n@use "shared";\n$_: meta.load("other");\n\na {shared-b: shared.$b}\n',
  },
  {
    name: '_other.scss',
    data: '@use "shared";\n\nshared.$b: value set by other;\n',
  },
  {
    name: '_shared.scss',
    data: '$b: default value;\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  shared-b: value set by other;\n}\n',
  },
]
