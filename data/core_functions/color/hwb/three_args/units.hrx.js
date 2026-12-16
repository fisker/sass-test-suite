// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/hwb/three_args/units.hrx

export default [
  {
    name: 'hue/deg/input.scss',
    data: '@use "sass:color";\na {b: color.hwb(0deg, 30%, 40%)}\n',
  },
  {
    name: 'hue/deg/output.css',
    data: 'a {\n  b: hsl(0, 33.3333333333%, 45%);\n}\n',
  },
  {
    name: 'hue/rad/input.scss',
    data: '@use "sass:color";\na {b: color.hwb(1rad, 30%, 40%)}\n',
  },
  {
    name: 'hue/rad/output.css',
    data: 'a {\n  b: hsl(57.2957795131, 33.3333333333%, 45%);\n}\n',
  },
]
