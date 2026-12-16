// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/xyz_d50/a98_rgb.hrx

export default [
  {
    name: 'in_range/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.2 0.4 0.8), xyz-d50)}\n',
  },
  {
    name: 'in_range/output.css',
    data: 'a {\n  b: color(xyz-d50 0.2 0.4 0.8);\n}\n',
  },
  {
    name: 'out_of_range/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 -1 0.4 2), xyz-d50)}\n',
  },
  {
    name: 'out_of_range/output.css',
    data: 'a {\n  b: color(xyz-d50 -1 0.4 2);\n}\n',
  },
  {
    name: 'missing/x/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 none 0.2 0.3), xyz-d50)}\n',
  },
  {
    name: 'missing/x/output.css',
    data: 'a {\n  b: color(xyz-d50 none 0.2 0.3);\n}\n',
  },
  {
    name: 'missing/y/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 none 0.3), xyz-d50)}\n',
  },
  {
    name: 'missing/y/output.css',
    data: 'a {\n  b: color(xyz-d50 0.1 none 0.3);\n}\n',
  },
  {
    name: 'missing/z/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 0.2 none), xyz-d50)}\n',
  },
  {
    name: 'missing/z/output.css',
    data: 'a {\n  b: color(xyz-d50 0.1 0.2 none);\n}\n',
  },
]
