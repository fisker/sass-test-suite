// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/modules/color/mix.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\na {b: color.mix(#abcdef, #daddee)}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: rgb(76.2745098039%, 83.5294117647%, 93.5294117647%);\n}\n',
  },
]
