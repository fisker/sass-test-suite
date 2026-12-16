// https://github.com/sass/sass-spec/blob/HEAD/spec/css/plain/import/url.hrx

export default [
  {
    name: 'escaped/input.scss',
    data: '@import \\75 rl(http://example.org);\n',
  },
  {
    name: 'escaped/output.css',
    data: '@import url(http://example.org);\n',
  },
]
