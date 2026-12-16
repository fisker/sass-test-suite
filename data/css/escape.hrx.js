// https://github.com/sass/sass-spec/blob/HEAD/spec/css/escape.hrx

export default [
  {
    name: 'zero/README.md',
    data: "Although zero is not a valid code point per spec, we pass it through exactly for\nthe identifier `\\0` because it's used in browser hacks.\n",
  },
  {
    name: 'zero/alone/input.scss',
    data: 'a {b: \\0}\n',
  },
  {
    name: 'zero/alone/output.css',
    data: 'a {\n  b: \\0 ;\n}\n',
  },
  {
    name: 'zero/start/input.scss',
    data: 'a {b: \\0xyz}\n',
  },
  {
    name: 'zero/start/output.css',
    data: '@charset "UTF-8";\na {\n  b: �xyz;\n}\n',
  },
  {
    name: 'zero/mid/input.scss',
    data: 'a {b: x\\0y}\n',
  },
  {
    name: 'zero/mid/output.css',
    data: '@charset "UTF-8";\na {\n  b: x�y;\n}\n',
  },
  {
    name: 'surrogate/leading/input.scss',
    data: 'a {b: \\D800}\n',
  },
  {
    name: 'surrogate/leading/output.css',
    data: '@charset "UTF-8";\na {\n  b: �;\n}\n',
  },
  {
    name: 'surrogate/trailing/input.scss',
    data: 'a {b: \\DC00}\n',
  },
  {
    name: 'surrogate/trailing/output.css',
    data: '@charset "UTF-8";\na {\n  b: �;\n}\n',
  },
  {
    name: 'too_high/input.scss',
    data: '// Regression test for sass/dart-sass#1030.\na {b: \\110000}\n',
  },
  {
    name: 'too_high/output.css',
    data: '@charset "UTF-8";\na {\n  b: �;\n}\n',
  },
]
