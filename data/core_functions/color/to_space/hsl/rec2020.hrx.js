// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/hsl/rec2020.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 0%), rec2020)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: color(rec2020 0 0 0);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 100%), rec2020)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: color(rec2020 1 1 1);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 50%), rec2020)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: color(rec2020 0.5260663507 0.5260663507 0.5260663507);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(80deg 30% 60%), rec2020)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: color(rec2020 0.6797649811 0.7276359331 0.5356643506);\n}\n',
  },
  {
    name: 'float/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20.123456789deg 30.987654321% 60.192837465%), rec2020)}\n',
  },
  {
    name: 'float/output.css',
    data: 'a {\n  b: color(rec2020 0.6849521761 0.5960178428 0.5183511499);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20deg 200% -50%), rec2020)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: color(rec2020 -1.2132603476 -0.5056330272 0.4511345945);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20deg 999999% 50%), rec2020)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: color(rec2020 3724.1178064691 -635.2112086133 -4504.7703874825);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% 30% / 0.4), rec2020)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: color(rec2020 0.3614834303 0.3062960515 0.2837490465 / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% 30% / 0.0), rec2020)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: color(rec2020 0.3614834303 0.3062960515 0.2837490465 / 0);\n}\n',
  },
  {
    name: 'missing/hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none 20% 30%), rec2020)}\n',
  },
  {
    name: 'missing/hue/output.css',
    data: 'a {\n  b: color(rec2020 0.3568764299 0.2895833506 0.28202887);\n}\n',
  },
  {
    name: 'missing/saturation/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg none 30%), rec2020)}\n',
  },
  {
    name: 'missing/saturation/output.css',
    data: 'a {\n  b: color(rec2020 0.336492891 0.336492891 0.336492891);\n}\n',
  },
  {
    name: 'missing/lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% none), rec2020)}\n',
  },
  {
    name: 'missing/lightness/output.css',
    data: 'a {\n  b: color(rec2020 0 0 0);\n}\n',
  },
  {
    name: 'missing/non_hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg none none), rec2020)}\n',
  },
  {
    name: 'missing/non_hue/output.css',
    data: 'a {\n  b: color(rec2020 0 0 0);\n}\n',
  },
  {
    name: 'missing/non_lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none none 50%), rec2020)}\n',
  },
  {
    name: 'missing/non_lightness/output.css',
    data: 'a {\n  b: color(rec2020 0.5260663507 0.5260663507 0.5260663507);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none none none), rec2020)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: color(rec2020 none none none);\n}\n',
  },
]
