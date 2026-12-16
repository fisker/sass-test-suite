// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/scale/rgb.hrx

export default [
  {
    name: 'red/max/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $red: 100%)}\n',
  },
  {
    name: 'red/max/output.css',
    data: 'a {\n  b: red;\n}\n',
  },
  {
    name: 'red/min/input.scss',
    data: '@use "sass:color";\na {b: color.scale(red, $red: -100%)}\n',
  },
  {
    name: 'red/min/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'red/zero/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $red: 0%)}\n',
  },
  {
    name: 'red/zero/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'red/low/input.scss',
    data: '@use "sass:color";\na {b: color.scale(lightcoral, $red: -33%)}\n',
  },
  {
    name: 'red/low/output.css',
    data: 'a {\n  b: rgb(63.0588235294%, 50.1960784314%, 50.1960784314%);\n}\n',
  },
  {
    name: 'red/high/input.scss',
    data: '@use "sass:color";\na {b: color.scale(turquoise, $red: 86%)}\n',
  },
  {
    name: 'red/high/output.css',
    data: 'a {\n  b: rgb(89.5137254902%, 87.8431372549%, 81.568627451%);\n}\n',
  },
  {
    name: 'green/max/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $green: 100%)}\n',
  },
  {
    name: 'green/max/output.css',
    data: 'a {\n  b: lime;\n}\n',
  },
  {
    name: 'green/min/input.scss',
    data: '@use "sass:color";\na {b: color.scale(lime, $green: -100%)}\n',
  },
  {
    name: 'green/min/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'green/zero/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $green: 0%)}\n',
  },
  {
    name: 'green/zero/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'green/low/input.scss',
    data: '@use "sass:color";\na {b: color.scale(seagreen, $green: -86%)}\n',
  },
  {
    name: 'green/low/output.css',
    data: 'a {\n  b: rgb(18.0392156863%, 7.631372549%, 34.1176470588%);\n}\n',
  },
  {
    name: 'green/high/input.scss',
    data: '@use "sass:color";\na {b: color.scale(cadetblue, $green: 12%)}\n',
  },
  {
    name: 'green/high/output.css',
    data: 'a {\n  b: rgb(37.2549019608%, 66.5254901961%, 62.7450980392%);\n}\n',
  },
  {
    name: 'blue/max/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $blue: 100%)}\n',
  },
  {
    name: 'blue/max/output.css',
    data: 'a {\n  b: blue;\n}\n',
  },
  {
    name: 'blue/min/input.scss',
    data: '@use "sass:color";\na {b: color.scale(blue, $blue: -100%)}\n',
  },
  {
    name: 'blue/min/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'blue/zero/input.scss',
    data: '@use "sass:color";\na {b: color.scale(black, $blue: 0%)}\n',
  },
  {
    name: 'blue/zero/output.css',
    data: 'a {\n  b: black;\n}\n',
  },
  {
    name: 'blue/low/input.scss',
    data: '@use "sass:color";\na {b: color.scale(slategray, $blue: -16%)}\n',
  },
  {
    name: 'blue/low/output.css',
    data: 'a {\n  b: rgb(43.9215686275%, 50.1960784314%, 47.4352941176%);\n}\n',
  },
  {
    name: 'blue/high/input.scss',
    data: '@use "sass:color";\na {b: color.scale(salmon, $blue: 42%)}\n',
  },
  {
    name: 'blue/high/output.css',
    data: 'a {\n  b: rgb(98.0392156863%, 50.1960784314%, 67.9294117647%);\n}\n',
  },
  {
    name: 'all/input.scss',
    data: '@use "sass:color";\na {b: color.scale(sienna, $red: 12%, $green: 24%, $blue: 48%)}\n',
  },
  {
    name: 'all/output.css',
    data: 'a {\n  b: rgb(67.2156862745%, 48.4392156863%, 57.1764705882%);\n}\n',
  },
  {
    name: 'alpha_input/input.scss',
    data: '@use "sass:color";\na {b: color.scale(rgba(sienna, 0.3), $red: 12%, $green: 24%, $blue: 48%)}\n',
  },
  {
    name: 'alpha_input/output.css',
    data: 'a {\n  b: rgba(67.2156862745%, 48.4392156863%, 57.1764705882%, 0.3);\n}\n',
  },
  {
    name: 'alpha_arg/input.scss',
    data: '@use "sass:color";\na {b: color.scale(sienna, $red: 12%, $green: 24%, $blue: 48%, $alpha: -70%)}\n',
  },
  {
    name: 'alpha_arg/output.css',
    data: 'a {\n  b: rgba(67.2156862745%, 48.4392156863%, 57.1764705882%, 0.3);\n}\n',
  },
  {
    name: 'named/input.scss',
    data: '@use "sass:color";\na {b: color.scale($color: sienna, $red: 12%, $green: 24%, $blue: 48%)}\n',
  },
  {
    name: 'named/output.css',
    data: 'a {\n  b: rgb(67.2156862745%, 48.4392156863%, 57.1764705882%);\n}\n',
  },
]
