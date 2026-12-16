// https://github.com/sass/sass-spec/blob/HEAD/spec/css/functions/special/prefixed/uppercase.hrx

export default [
  {
    name: 'calc/number/input.scss',
    data: 'a {b: -A-CALC(0)}\n',
  },
  {
    name: 'calc/number/output.css',
    data: 'a {\n  b: -a-calc(0);\n}\n',
  },
  {
    name: 'calc/punctuation/input.scss',
    data: 'a {b: -A-CALC(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n',
  },
  {
    name: 'calc/punctuation/output.css',
    data: 'a {\n  b: -a-calc(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/);\n}\n',
  },
  {
    name: 'calc/script_like/input.scss',
    data: 'a {b: -A-CALC($c)}\n',
  },
  {
    name: 'calc/script_like/output.css',
    data: 'a {\n  b: -a-calc($c);\n}\n',
  },
  {
    name: 'calc/interpolation/input.scss',
    data: 'a {b: -A-CALC(#{0})}\n',
  },
  {
    name: 'calc/interpolation/output.css',
    data: 'a {\n  b: -a-calc(0);\n}\n',
  },
  {
    name: 'url/number/input.scss',
    data: 'a {b: -C-URL(0)}\n',
  },
  {
    name: 'url/number/output.css',
    data: 'a {\n  b: -C-URL(0);\n}\n',
  },
  {
    name: 'url/script/input.scss',
    data: '$a: b;\nc {d: -E-URL($a)}\n',
  },
  {
    name: 'url/script/output.css',
    data: 'c {\n  d: -E-URL(b);\n}\n',
  },
  {
    name: 'url/interpolation/input.scss',
    data: 'a {b: -C-URL(#{0})}\n',
  },
  {
    name: 'url/interpolation/output.css',
    data: 'a {\n  b: -C-URL(0);\n}\n',
  },
  {
    name: 'element/number/input.scss',
    data: 'a {b: -C-ELEMENT(0)}\n',
  },
  {
    name: 'element/number/output.css',
    data: 'a {\n  b: -c-element(0);\n}\n',
  },
  {
    name: 'element/punctuation/input.scss',
    data: 'a {b: -C-ELEMENT(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n',
  },
  {
    name: 'element/punctuation/output.css',
    data: 'a {\n  b: -c-element(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/);\n}\n',
  },
  {
    name: 'element/script_like/input.scss',
    data: 'a {b: -C-ELEMENT($d)}\n',
  },
  {
    name: 'element/script_like/output.css',
    data: 'a {\n  b: -c-element($d);\n}\n',
  },
  {
    name: 'element/interpolation/input.scss',
    data: 'a {b: -C-ELEMENT(#{0})}\n',
  },
  {
    name: 'element/interpolation/output.css',
    data: 'a {\n  b: -c-element(0);\n}\n',
  },
]
