// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/named.hrx

export default [
  {
    name: 'polar_space/input.scss',
    data: '@use "sass:color";\na {b: color.mix($color1: #91e16f, $color2: #0144bf, $weight: 92%, $method: hsl decreasing hue)}\n',
  },
  {
    name: 'polar_space/output.css',
    data: 'a {\n  b: rgb(69.7057951553%, 88.4295645707%, 38.8174942529%);\n}\n',
  },
  {
    name: 'rectangular_space/input.scss',
    data: '@use "sass:color";\na {b: color.mix($color1: #91e16f, $color2: #0144bf, $weight: 92%, $method: lab)}\n',
  },
  {
    name: 'rectangular_space/output.css',
    data: 'a {\n  b: rgb(55.4307209774%, 82.9607642774%, 47.2290527393%);\n}\n',
  },
]
