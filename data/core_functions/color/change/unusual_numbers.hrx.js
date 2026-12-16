// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/change/unusual_numbers.hrx

export default [
  {
    name: 'infinity/polar/input.scss',
    data: '@use "sass:color";\na {b: color.change(lch(50% 100% 0deg), $hue: calc(infinity))};\n',
  },
  {
    name: 'infinity/polar/output.css',
    data: 'a {\n  b: lch(50% 150 0deg);\n}\n',
  },
  {
    name: 'infinity/linear/input.scss',
    data: '@use "sass:color";\na {b: color.change(lab(50% 0 0), $a: calc(infinity))};\n',
  },
  {
    name: 'infinity/linear/output.css',
    data: 'a {\n  b: lab(50% calc(infinity) 0);\n}\n',
  },
  {
    name: 'negative_infinity/polar/input.scss',
    data: '@use "sass:color";\na {b: color.change(lch(50% 100% 0deg), $hue: calc(-infinity))};\n',
  },
  {
    name: 'negative_infinity/polar/output.css',
    data: 'a {\n  b: lch(50% 150 0deg);\n}\n',
  },
  {
    name: 'negative_infinity/linear/input.scss',
    data: '@use "sass:color";\na {b: color.change(lab(50% 0 0), $a: calc(-infinity))};\n',
  },
  {
    name: 'negative_infinity/linear/output.css',
    data: 'a {\n  b: lab(50% calc(-infinity) 0);\n}\n',
  },
  {
    name: 'nan/linear/input.scss',
    data: '@use "sass:color";\na {b: color.change(lab(50% 0 0), $a: calc(nan))};\n',
  },
  {
    name: 'nan/linear/output.css',
    data: 'a {\n  b: lab(50% 0 0);\n}\n',
  },
  {
    name: 'negative_zero/input.scss',
    data: '@use "sass:color";\na {b: color.change(lab(50% 0 0), $a: -0)};\n',
  },
  {
    name: 'negative_zero/output.css',
    data: 'a {\n  b: lab(50% 0 0);\n}\n',
  },
]
