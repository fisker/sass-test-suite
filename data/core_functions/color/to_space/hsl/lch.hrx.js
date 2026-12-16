// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/to_space/hsl/lch.hrx

export default [
  {
    name: 'black/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 0%), lch)}\n',
  },
  {
    name: 'black/output.css',
    data: 'a {\n  b: lch(0% 0 none);\n}\n',
  },
  {
    name: 'white/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 100%), lch)}\n',
  },
  {
    name: 'white/output.css',
    data: 'a {\n  b: lch(100% 0 none);\n}\n',
  },
  {
    name: 'gray/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(0deg 0% 50%), lch)}\n',
  },
  {
    name: 'gray/output.css',
    data: 'a {\n  b: lch(53.3889647411% 0 none);\n}\n',
  },
  {
    name: 'middle/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(80deg 30% 60%), lch)}\n',
  },
  {
    name: 'middle/output.css',
    data: 'a {\n  b: lch(71.9297767616% 32.4271008292 117.6658176085deg);\n}\n',
  },
  {
    name: 'float/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20.123456789deg 30.987654321% 60.192837465%), lch)}\n',
  },
  {
    name: 'float/output.css',
    data: 'a {\n  b: lch(63.0942649983% 22.6182490522 51.3279458157deg);\n}\n',
  },
  {
    name: 'out_of_range/near/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20deg 200% -50%), lch)}\n',
  },
  {
    name: 'out_of_range/near/output.css',
    data: 'a {\n  b: color-mix(in lch, color(xyz -1.0161268876 -0.540961491 0.1515884565) 100%, black);\n}\n',
  },
  {
    name: 'out_of_range/far/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(20deg 999999% 50%), lch)}\n',
  },
  {
    name: 'out_of_range/far/output.css',
    data: 'a {\n  b: color-mix(in lch, color(xyz 136956388.67576775 59264689.51984791 -623200798.6134329) 100%, black);\n}\n',
  },
  {
    name: 'alpha/partial/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% 30% / 0.4), lch)}\n',
  },
  {
    name: 'alpha/partial/output.css',
    data: 'a {\n  b: lch(30.8688486066% 13.2361094434 35.393621554deg / 0.4);\n}\n',
  },
  {
    name: 'alpha/transparent/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% 30% / 0.0), lch)}\n',
  },
  {
    name: 'alpha/transparent/output.css',
    data: 'a {\n  b: lch(30.8688486066% 13.2361094434 35.393621554deg / 0);\n}\n',
  },
  {
    name: 'missing/hue/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none 20% 30%), lch)}\n',
  },
  {
    name: 'missing/hue/output.css',
    data: 'a {\n  b: lch(29.467709003% 14.981443392 none);\n}\n',
  },
  {
    name: 'missing/saturation/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg none 30%), lch)}\n',
  },
  {
    name: 'missing/saturation/output.css',
    data: 'a {\n  b: lch(32.5331750598% none none);\n}\n',
  },
  {
    name: 'missing/lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(10deg 20% none), lch)}\n',
  },
  {
    name: 'missing/lightness/output.css',
    data: 'a {\n  b: lch(none 0 none);\n}\n',
  },
  {
    name: 'missing/non_hue/input.scss',
    data: '// This seems unintuitive, in that one would expect the HSL hue to translate\n// into an LCH hue. However, CSS specifies the HSL -> LCH conversion as going\n// through sRGB, which discards hue information if there aren\'t also saturation\n// and lightness values. (This matches the behavior of `color-mix` in Chrome.)\n//\n// See discussion of this behavior in \n// https://github.com/w3c/csswg-drafts/issues/10210#issuecomment-5052906087.\n@use "sass:color";\na {b: color.to-space(hsl(10deg none none), lch)}\n',
  },
  {
    name: 'missing/non_hue/output.css',
    data: 'a {\n  b: lch(none none none);\n}\n',
  },
  {
    name: 'missing/non_lightness/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none none 50%), lch)}\n',
  },
  {
    name: 'missing/non_lightness/output.css',
    data: 'a {\n  b: lch(53.3889647411% none none);\n}\n',
  },
  {
    name: 'missing/all/input.scss',
    data: '@use "sass:color";\na {b: color.to-space(hsl(none none none), lch)}\n',
  },
  {
    name: 'missing/all/output.css',
    data: 'a {\n  b: lch(none none none);\n}\n',
  },
]
