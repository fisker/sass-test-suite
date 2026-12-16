// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/hwb/rgb.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 0% 100%), rgb)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 100% 0%), rgb)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: white;\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 50% 50%), rgb)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: rgb(50%, 50%, 50%);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(80deg 20% 40%), rgb)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: #779933;\n}\n',
  },
  {
    name: 'float/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20.123456789deg 30.987654321% 40.192837465%), rgb)}\n',
  },
  {
    name: 'float/output.css',
    data: 'a {\n  b: rgb(59.807162535%, 40.6534564581%, 30.987654321%);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20deg 200% -125%), rgb)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: hsl(200, 11.1111111111%, 212.5%);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20deg 999999% -999950%), rgb)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: hsl(200, 0.0025501925%, 1000024.4999999999%);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% 30% / 0.4), rgb)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: rgba(70%, 28.3333333333%, 20%, 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% 30% / 0.0), rgb)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: rgba(70%, 28.3333333333%, 20%, 0);\n}\n',
  },
  {
    name: 'missing/hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(none 20% 30%), rgb)}\n',
  },
  {
    name: 'missing/hue/output.css',
    data: 'a {\n  b: rgb(70%, 20%, 20%);\n}\n',
  },
  {
    name: 'missing/whiteness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg none 30%), rgb)}\n',
  },
  {
    name: 'missing/whiteness/output.css',
    data: 'a {\n  b: rgb(70%, 11.6666666667%, 0%);\n}\n',
  },
  {
    name: 'missing/blackness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% none), rgb)}\n',
  },
  {
    name: 'missing/blackness/output.css',
    data: 'a {\n  b: #ff5533;\n}\n',
  },
  {
    name: 'missing/non_hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg none none), rgb)}\n',
  },
  {
    name: 'missing/non_hue/output.css',
    data: 'a {\n  b: rgb(100%, 16.6666666667%, 0%);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(none none none), rgb)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
]
