// https://github.com/sass/sass-spec/blob/HEAD/spec/css/url.hrx

export default [
  {
    name: 'contents/escape/close_paren/input.scss',
    data: 'a {b: url(\\))}\n',
  },
  {
    name: 'contents/escape/close_paren/output.css',
    data: 'a {\n  b: url(\\));\n}\n',
  },
  {
    name: 'contents/escape/interpolation/input.scss',
    data: 'a {b: url(\\#{})}\n',
  },
  {
    name: 'contents/escape/interpolation/output.css',
    data: 'a {\n  b: url(\\#{});\n}\n',
  },
  {
    name: 'contents/escape/ascii/input.scss',
    data: 'a {b: url(\\41)}\n',
  },
  {
    name: 'contents/escape/ascii/output.css',
    data: 'a {\n  b: url(A);\n}\n',
  },
  {
    name: 'contents/escape/non_ascii/input.scss',
    data: 'a {b: url(\\2603)}\n',
  },
  {
    name: 'contents/escape/non_ascii/output.css',
    data: '@charset "UTF-8";\na {\n  b: url(☃);\n}\n',
  },
  {
    name: 'escaped/input.scss',
    data: 'a {b: \\75 rl(http://example.org)}\n',
  },
  {
    name: 'escaped/output.css',
    data: 'a {\n  b: url(http://example.org);\n}\n',
  },
]
