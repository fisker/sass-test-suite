// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/adjust/units.hrx

export default [
  {
    name: 'hue/deg/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $hue: 60deg)}\n',
  },
  {
    name: 'hue/deg/output.css',
    data: 'a {\n  b: yellow;\n}\n',
  },
  {
    name: 'hue/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $hue: 60)}\n',
  },
  {
    name: 'hue/unitless/output.css',
    data: 'a {\n  b: yellow;\n}\n',
  },
  {
    name: 'hue/angle/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $hue: 60rad)}\n',
  },
  {
    name: 'hue/angle/output.css',
    data: 'a {\n  b: rgb(0%, 70.4220486918%, 100%);\n}\n',
  },
  {
    name: 'saturation/percent/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $saturation: -10%)}\n',
  },
  {
    name: 'saturation/percent/output.css',
    data: 'a {\n  b: rgb(95%, 5%, 5%);\n}\n',
  },
  {
    name: 'saturation/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $saturation: -10)}\n',
  },
  {
    name: 'saturation/unitless/output.css',
    data: 'a {\n  b: rgb(95%, 5%, 5%);\n}\n',
  },
  {
    name: 'lightness/percent/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $lightness: 10%)}\n',
  },
  {
    name: 'lightness/percent/output.css',
    data: 'a {\n  b: #ff3333;\n}\n',
  },
  {
    name: 'lightness/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $lightness: 10)}\n',
  },
  {
    name: 'lightness/unitless/output.css',
    data: 'a {\n  b: #ff3333;\n}\n',
  },
  {
    name: 'alpha/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $alpha: -0.3)}\n',
  },
  {
    name: 'alpha/unitless/output.css',
    data: 'a {\n  b: rgba(255, 0, 0, 0.7);\n}\n',
  },
  {
    name: 'alpha/percent/input.scss',
    data: '@use "sass:color";\na {b: color.adjust(red, $alpha: -30%)}\n',
  },
  {
    name: 'alpha/percent/output.css',
    data: 'a {\n  b: rgba(255, 0, 0, 0.7);\n}\n',
  },
]
