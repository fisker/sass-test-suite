// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/change/hsl.hrx

export default [
  {
    name: 'hue/max/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 359)}\n',
  },
  {
    name: 'hue/max/output.css',
    data: 'a {\n  b: rgb(100%, 0%, 1.6666666667%);\n}\n',
  },
  {
    name: 'hue/above_max/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 540)}\n',
  },
  {
    name: 'hue/above_max/output.css',
    data: 'a {\n  b: aqua;\n}\n',
  },
  {
    name: 'hue/min/input.scss',
    data: '@use "sass:color";\na {b: color.change(blue, $hue: 0)}\n',
  },
  {
    name: 'hue/min/output.css',
    data: 'a {\n  b: red;\n}\n',
  },
  {
    name: 'hue/negative/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: -60)}\n',
  },
  {
    name: 'hue/negative/output.css',
    data: 'a {\n  b: fuchsia;\n}\n',
  },
  {
    name: 'hue/middle/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 123)}\n',
  },
  {
    name: 'hue/middle/output.css',
    data: 'a {\n  b: rgb(0%, 100%, 5%);\n}\n',
  },
  {
    name: 'hue/fraction/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 0.5)}\n',
  },
  {
    name: 'hue/fraction/output.css',
    data: 'a {\n  b: rgb(100%, 0.8333333333%, 0%);\n}\n',
  },
  {
    name: 'hue/none/input.scss',
    data: '@use "sass:color";\na {b: color.change(hsl(0deg 100% 50%), $hue: none)}\n',
  },
  {
    name: 'hue/none/output.css',
    data: 'a {\n  b: hsl(none 100% 50%);\n}\n',
  },
  {
    name: 'saturation/max/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 100%)}\n',
  },
  {
    name: 'saturation/max/output.css',
    data: 'a {\n  b: #ff7eff;\n}\n',
  },
  {
    name: 'saturation/min/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 0%)}\n',
  },
  {
    name: 'saturation/min/output.css',
    data: 'a {\n  b: rgb(74.7058823529%, 74.7058823529%, 74.7058823529%);\n}\n',
  },
  {
    name: 'saturation/high/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 76%)}\n',
  },
  {
    name: 'saturation/high/output.css',
    data: 'a {\n  b: rgb(93.9294117647%, 55.4823529412%, 93.9294117647%);\n}\n',
  },
  {
    name: 'saturation/low/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 14%)}\n',
  },
  {
    name: 'saturation/low/output.css',
    data: 'a {\n  b: rgb(78.2470588235%, 71.1647058824%, 78.2470588235%);\n}\n',
  },
  {
    name: 'saturation/above_range/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 120%)}\n',
  },
  {
    name: 'saturation/above_range/output.css',
    data: 'a {\n  b: hsl(300, 120%, 74.7058823529%);\n}\n',
  },
  {
    name: 'saturation/below_range/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: -20%)}\n',
  },
  {
    name: 'saturation/below_range/output.css',
    data: 'a {\n  b: rgb(69.6470588235%, 79.7647058824%, 69.6470588235%);\n}\n',
  },
  {
    name: 'saturation/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.change(plum, $saturation: 14)}\n',
  },
  {
    name: 'saturation/unitless/output.css',
    data: 'a {\n  b: rgb(78.2470588235%, 71.1647058824%, 78.2470588235%);\n}\n',
  },
  {
    name: 'saturation/none/input.scss',
    data: '@use "sass:color";\na {b: color.change(hsl(0deg 100% 50%), $saturation: none)}\n',
  },
  {
    name: 'saturation/none/output.css',
    data: 'a {\n  b: hsl(0deg none 50%);\n}\n',
  },
  {
    name: 'lightness/max/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 100%)}\n',
  },
  {
    name: 'lightness/max/output.css',
    data: 'a {\n  b: white;\n}\n',
  },
  {
    name: 'lightness/fraction/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 0.5%)}\n',
  },
  {
    name: 'lightness/fraction/output.css',
    data: 'a {\n  b: rgb(1%, 0%, 0%);\n}\n',
  },
  {
    name: 'lightness/min/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 0%)}\n',
  },
  {
    name: 'lightness/min/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'lightness/high/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 63%)}\n',
  },
  {
    name: 'lightness/high/output.css',
    data: 'a {\n  b: rgb(100%, 26%, 26%);\n}\n',
  },
  {
    name: 'lightness/low/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 27%)}\n',
  },
  {
    name: 'lightness/low/output.css',
    data: 'a {\n  b: rgb(54%, 0%, 0%);\n}\n',
  },
  {
    name: 'lightness/above_range/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 120%)}\n',
  },
  {
    name: 'lightness/above_range/output.css',
    data: 'a {\n  b: hsl(0, 100%, 120%);\n}\n',
  },
  {
    name: 'lightness/below_range/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: -20%)}\n',
  },
  {
    name: 'lightness/below_range/output.css',
    data: 'a {\n  b: hsl(0, 100%, -20%);\n}\n',
  },
  {
    name: 'lightness/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 63)}\n',
  },
  {
    name: 'lightness/unitless/output.css',
    data: 'a {\n  b: rgb(100%, 26%, 26%);\n}\n',
  },
  {
    name: 'lightness/none/input.scss',
    data: '@use "sass:color";\na {b: color.change(hsl(0deg 100% 50%), $lightness: none)}\n',
  },
  {
    name: 'lightness/none/output.css',
    data: 'a {\n  b: hsl(0deg 100% none);\n}\n',
  },
  {
    name: 'all/input.scss',
    data: '@use "sass:color";\na {b: color.change(black, $hue: 12, $saturation: 24%, $lightness: 48%)}\n',
  },
  {
    name: 'all/output.css',
    data: 'a {\n  b: rgb(59.52%, 41.088%, 36.48%);\n}\n',
  },
  {
    name: 'alpha_input/input.scss',
    data: '@use "sass:color";\na {b: color.change(rgba(black, 0.7), $hue: 12, $saturation: 24%, $lightness: 48%)}\n',
  },
  {
    name: 'alpha_input/output.css',
    data: 'a {\n  b: rgba(59.52%, 41.088%, 36.48%, 0.7);\n}\n',
  },
  {
    name: 'alpha_arg/input.scss',
    data: '@use "sass:color";\na {b: color.change(black, $hue: 12, $saturation: 24%, $lightness: 48%, $alpha: 0.7)}\n',
  },
  {
    name: 'alpha_arg/output.css',
    data: 'a {\n  b: rgba(59.52%, 41.088%, 36.48%, 0.7);\n}\n',
  },
  {
    name: 'units/hue/deg/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 60deg)}\n',
  },
  {
    name: 'units/hue/deg/output.css',
    data: 'a {\n  b: yellow;\n}\n',
  },
  {
    name: 'units/hue/unitless/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 60)}\n',
  },
  {
    name: 'units/hue/unitless/output.css',
    data: 'a {\n  b: yellow;\n}\n',
  },
  {
    name: 'units/hue/angle/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $hue: 60rad)}\n',
  },
  {
    name: 'units/hue/angle/output.css',
    data: 'a {\n  b: rgb(0%, 70.4220486918%, 100%);\n}\n',
  },
  {
    name: 'units/saturation/percent/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $saturation: 50%)}\n',
  },
  {
    name: 'units/saturation/percent/output.css',
    data: 'a {\n  b: rgb(75%, 25%, 25%);\n}\n',
  },
  {
    name: 'units/lightness/percent/input.scss',
    data: '@use "sass:color";\na {b: color.change(red, $lightness: 30%)}\n',
  },
  {
    name: 'units/lightness/percent/output.css',
    data: 'a {\n  b: #990000;\n}\n',
  },
  {
    name: 'named/input.scss',
    data: '@use "sass:color";\na {b: color.change($color: black, $hue: 12, $saturation: 24%, $lightness: 48%)}\n',
  },
  {
    name: 'named/output.css',
    data: 'a {\n  b: rgb(59.52%, 41.088%, 36.48%);\n}\n',
  },
]
