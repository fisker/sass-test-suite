// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/color/mix/explicit_weight.hrx

export default [
  {
    name: 'even/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 50%)}\n',
  },
  {
    name: 'even/output.css',
    data: 'a {\n  b: rgb(28.6274509804%, 57.4509803922%, 59.2156862745%);\n}\n',
  },
  {
    name: 'first/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 100%)}\n',
  },
  {
    name: 'first/output.css',
    data: 'a {\n  b: #91e16f;\n}\n',
  },
  {
    name: 'last/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 0%)}\n',
  },
  {
    name: 'last/output.css',
    data: 'a {\n  b: #0144bf;\n}\n',
  },
  {
    name: 'firstwards/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 92%)}\n',
  },
  {
    name: 'firstwards/output.css',
    data: 'a {\n  b: rgb(52.3450980392%, 83.3098039216%, 46.0392156863%);\n}\n',
  },
  {
    name: 'lastwards/input.scss',
    data: '@use "sass:color";\na {b: color.mix(#91e16f, #0144bf, 43%)}\n',
  },
  {
    name: 'lastwards/output.css',
    data: 'a {\n  b: rgb(24.6745098039%, 53.1411764706%, 61.4117647059%);\n}\n',
  },
]
