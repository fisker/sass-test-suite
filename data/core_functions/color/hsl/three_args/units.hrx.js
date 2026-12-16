// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/hsl/three_args/units.hrx

export default [
  {
    name: 'hue/deg/input.scss',
    data: 'a {b: hsl(0deg, 100%, 50%)}\n',
  },
  {
    name: 'hue/deg/output.css',
    data: 'a {\n  b: hsl(0, 100%, 50%);\n}\n',
  },
  {
    name: 'hue/unitless/input.scss',
    data: 'a {b: hsl(60, 100%, 50%)}\n',
  },
  {
    name: 'hue/unitless/output.css',
    data: 'a {\n  b: hsl(60, 100%, 50%);\n}\n',
  },
  {
    name: 'hue/angle/input.scss',
    data: 'a {b: hsl(60rad, 100%, 50%)}\n',
  },
  {
    name: 'hue/angle/output.css',
    data: 'a {\n  b: hsl(197.7467707849, 100%, 50%);\n}\n',
  },
]
