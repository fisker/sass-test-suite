// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/xyz_d50/lch.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0 0 0), lch)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: lch(0% 0 none);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 1 1 1), lch)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: lch(100% 14.5724193067 294.7306655583deg);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.5 0.5 0.5), lch)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: lch(76.0692610142% 11.5661368686 294.7306655583deg);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.2 0.4 0.8), lch)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: lch(69.4695307685% 88.3531973025 214.9304458642deg);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 -1 0.4 2), lch)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: lch(69.4695307685% 4338.814723033 181.6020122751deg);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 -999999 0 0), lch)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: lch(0% 4037677156.674863 180deg);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 0.2 0.3 / 0.4), lch)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: lch(51.8372115265% 63.0106486636 204.1570528501deg / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 0.2 0.3 / 0.0), lch)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: lch(51.8372115265% 63.0106486636 204.1570528501deg / 0);\n}\n',
  },
  {
    name: 'missing/x/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 none 0.2 0.3), lch)}\n',
  },
  {
    name: 'missing/x/output.css',
    data: 'a {\n  b: lch(51.8372115265% 224.9193203471 186.5832915139deg);\n}\n',
  },
  {
    name: 'missing/y/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 none 0.3), lch)}\n',
  },
  {
    name: 'missing/y/output.css',
    data: 'a {\n  b: lch(0% 201.988437738 325.2402722247deg);\n}\n',
  },
  {
    name: 'missing/z/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 0.1 0.2 none), lch)}\n',
  },
  {
    name: 'missing/z/output.css',
    data: 'a {\n  b: lch(51.8372115265% 106.2694860003 122.7522732424deg);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz-d50 none none none), lch)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: lch(none none none);\n}\n',
  },
]
