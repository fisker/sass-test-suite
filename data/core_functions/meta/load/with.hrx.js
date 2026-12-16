// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/with.hrx

export default [
  {
    name: 'input.scss',
    data: '// This is a cursory test to verify that with works at all. More thorough tests\n// exist for `meta.load-css()`, because it\'s easier to verify the behavior based\n// on CSS output. `meta.load()` is expected to have the same behavior.\n@use "sass:meta";\n$module: meta.load("other", $with: (a: b));\nc {d: meta.inspect(meta.module-variables($module))}\n',
  },
  {
    name: '_other.scss',
    data: '$a: e !default;\n',
  },
  {
    name: 'output.css',
    data: 'c {\n  d: (a: b);\n}\n',
  },
]
