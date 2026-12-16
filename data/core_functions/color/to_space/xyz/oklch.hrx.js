// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/xyz/oklch.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0 0 0), oklch)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: oklch(0% 0 none);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 1 1 1), oklch)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: color-mix(in oklch, color(xyz 1 1 1) 100%, black);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.5 0.5 0.5), oklch)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: oklch(79.6276380258% 0.0242958246 29.0513452444deg);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.2 0.4 0.8), oklch)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: oklch(70.8952950666% 0.2657680487 200.914669995deg);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz -1 0.4 2), oklch)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: oklch(38.0019903498% 3.2598314857 185.835249167deg);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz -999999 0 0), oklch)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: color-mix(in oklch, color(xyz -999998.9999999988 0 -0.0000000009) 100%, black);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.1 0.2 0.3 / 0.4), oklch)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: oklch(56.4079112516% 0.177637331 192.1872561651deg / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.1 0.2 0.3 / 0.0), oklch)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: oklch(56.4079112516% 0.177637331 192.1872561651deg / 0);\n}\n',
  },
  {
    name: 'missing/x/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz none 0.2 0.3), oklch)}\n',
  },
  {
    name: 'missing/x/output.css',
    data: 'a {\n  b: oklch(52.6994311398% 0.4939251964 184.7577868469deg);\n}\n',
  },
  {
    name: 'missing/y/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.1 none 0.3), oklch)}\n',
  },
  {
    name: 'missing/y/output.css',
    data: 'a {\n  b: oklch(26.3423255262% 0.4568648662 323.7012844561deg);\n}\n',
  },
  {
    name: 'missing/z/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz 0.1 0.2 none), oklch)}\n',
  },
  {
    name: 'missing/z/output.css',
    data: 'a {\n  b: oklch(56.6867662885% 0.2192447326 136.5398255702deg);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color(xyz none none none), oklch)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: oklch(none none none);\n}\n',
  },
]
