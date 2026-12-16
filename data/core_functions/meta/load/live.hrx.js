// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load/live.hrx

export default [
  {
    name: 'input.scss',
    data: '// `meta.load()` should return a reference to a module that updates as the\n// module changes, not a static copy.\n@use "sass:meta";\n@use "other";\n$module: meta.load("other");\n\na {\n  before: meta.inspect(meta.module-variables($module));\n  other.$value: b;\n  after: meta.inspect(meta.module-variables($module));\n}\n',
  },
  {
    name: '_other.scss',
    data: '$value: c;\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  before: (value: c);\n  after: (value: b);\n}\n',
  },
]
