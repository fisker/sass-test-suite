// https://github.com/sass/sass-spec/blob/HEAD/spec/directives/function/normalize.hrx

export default [
  {
    name: 'definition/direct/input.scss',
    data: '@function a_b() {@return c}\n\nd {e: a-b()}\n',
  },
  {
    name: 'definition/direct/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'definition/escape/input.scss',
    data: '@function a\\5f b() {@return c}\n\nd {e: a-b()}\n',
  },
  {
    name: 'definition/escape/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'use/direct/input.scss',
    data: '@function a-b() {@return c}\n\nd {e: a\\5f b()}\n',
  },
  {
    name: 'use/direct/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'use/escape/input.scss',
    data: '@function a-b() {@return c}\n\nd {e: a\\5f b()}\n',
  },
  {
    name: 'use/escape/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
]
