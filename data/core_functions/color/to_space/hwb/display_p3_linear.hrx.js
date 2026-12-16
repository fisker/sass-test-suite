// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/hwb/display_p3_linear.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 0% 100%), display-p3-linear)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: color(display-p3-linear 0 0 0);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 100% 0%), display-p3-linear)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: color(display-p3-linear 1 1 1);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(0deg 50% 50%), display-p3-linear)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.2140411405 0.2140411405 0.2140411405);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(80deg 20% 40%), display-p3-linear)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.208277835 0.3140963727 0.0563558394);\n}\n',
  },
  {
    name: 'float/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20.123456789deg 30.987654321% 40.192837465%), display-p3-linear)}\n',
  },
  {
    name: 'float/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.2845556788 0.1434294973 0.0865826955);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20deg 200% -125%), display-p3-linear)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: color(display-p3-linear 6.3343931254 5.4854356337 5.0165921388);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(20deg 999999% -999950%), display-p3-linear)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: color(display-p3-linear 3501431641.933304 3501206149.469329 3501071484.0647173);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% 30% / 0.4), display-p3-linear)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.3800388838 0.0779606611 0.0425197501 / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% 30% / 0.0), display-p3-linear)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.3800388838 0.0779606611 0.0425197501 / 0);\n}\n',
  },
  {
    name: 'missing/hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(none 20% 30%), display-p3-linear)}\n',
  },
  {
    name: 'missing/hue/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.3743307867 0.0468764968 0.0401920707);\n}\n',
  },
  {
    name: 'missing/whiteness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg none 30%), display-p3-linear)}\n',
  },
  {
    name: 'missing/whiteness/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.3707271247 0.0272522995 0.0085799998);\n}\n',
  },
  {
    name: 'missing/blackness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg 20% none), display-p3-linear)}\n',
  },
  {
    name: 'missing/blackness/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.8385898273 0.1210204922 0.0538018878);\n}\n',
  },
  {
    name: 'missing/non_hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(10deg none none), display-p3-linear)}\n',
  },
  {
    name: 'missing/non_hue/output.css',
    data: 'a {\n  b: color(display-p3-linear 0.8266611675 0.0560614669 0.0187950032);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hwb(none none none), display-p3-linear)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: color(display-p3-linear none none none);\n}\n',
  },
]
