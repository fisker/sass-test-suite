// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/oklab/rec2020.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(0% 0 0), rec2020)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: color(rec2020 0 0 0);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(100% 0 0), rec2020)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: color(rec2020 1 1 1);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(50% 0 0), rec2020)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: color(rec2020 0.4204482076 0.4204482076 0.4204482076);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(50% 0.2 -0.3), rec2020)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: color(rec2020 0.5193268126 -0.251384226 0.9682456661);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(color.change(oklab(0% -2 2), $lightness: -50%), rec2020)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: color(rec2020 -1.760053313 2.2800532201 -4.489254188);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(50% -999999 0), rec2020)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: color(rec2020 -13712704.330516009 9615330.225098789 3020647.9352328237);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(10% 0.2 0.3 / 0.4), rec2020)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: color(rec2020 0.2247165405 -0.1048905172 -0.2710745546 / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(10% 0.2 0.3 / 0.0), rec2020)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: color(rec2020 0.2247165405 -0.1048905172 -0.2710745546 / 0);\n}\n',
  },
  {
    name: 'missing/lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(none 0.2 0.3), rec2020)}\n',
  },
  {
    name: 'missing/lightness/output.css',
    data: 'a {\n  b: color(rec2020 -0.0460583372 0.1774297951 -0.3834672783);\n}\n',
  },
  {
    name: 'missing/a/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(10% none 0.3), rec2020)}\n',
  },
  {
    name: 'missing/a/output.css',
    data: 'a {\n  b: color(rec2020 0.1217144828 0.0980967097 -0.2507496386);\n}\n',
  },
  {
    name: 'missing/b/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(10% 0.2 none), rec2020)}\n',
  },
  {
    name: 'missing/b/output.css',
    data: 'a {\n  b: color(rec2020 0.1571221358 -0.1021456253 0.0353819172);\n}\n',
  },
  {
    name: 'missing/non_lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(10% none none), rec2020)}\n',
  },
  {
    name: 'missing/non_lightness/output.css',
    data: 'a {\n  b: color(rec2020 0.0562341325 0.0562341325 0.0562341325);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(oklab(none none none), rec2020)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: color(rec2020 none none none);\n}\n',
  },
]
