// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/invert/named.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\na {b: color.invert($color: turquoise, $weight: 10%, $space: oklch)}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  b: rgb(28.355744452%, 79.4315282085%, 62.3391300852%);\n}\n',
  },
]
