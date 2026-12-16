// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/get_function/meta.hrx

export default [
  {
    name: 'inspect/input.scss',
    data: '@use "sass:meta";\n\na {b: meta.inspect(meta.get-function(rgb))};\n',
  },
  {
    name: 'inspect/output.css',
    data: 'a {\n  b: get-function("rgb");\n}\n',
  },
  {
    name: 'type_of/input.scss',
    data: '@use "sass:meta";\n\na {b: meta.type-of(meta.get-function(rgb))};\n',
  },
  {
    name: 'type_of/output.css',
    data: 'a {\n  b: function;\n}\n',
  },
]
