// https://github.com/sass/sass-spec/blob/HEAD/spec/css/unknown_directive/value.hrx

export default [
  {
    name: 'url/escaped/input.scss',
    data: '@a \\75 rl(http://example.org);\n',
  },
  {
    name: 'url/escaped/output.css',
    data: '@a \\75 rl(http://example.org);\n',
  },
]
