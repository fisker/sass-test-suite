// https://github.com/sass/sass-spec/blob/HEAD/spec/variables/normalize.hrx

export default [
  {
    name: 'definition/direct/input.scss',
    data: '$a_b: c;\n\nd {e: $a-b}\n',
  },
  {
    name: 'definition/direct/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'definition/escape/input.scss',
    data: '$a\\5f b: c;\n\nd {e: $a-b}\n',
  },
  {
    name: 'definition/escape/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'use/direct/input.scss',
    data: '$a-b: c;\n\nd {e: $a\\5f b}\n',
  },
  {
    name: 'use/direct/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
  {
    name: 'use/escape/input.scss',
    data: '$a-b: c;\n\nd {e: $a\\5f b}\n',
  },
  {
    name: 'use/escape/output.css',
    data: 'd {\n  e: c;\n}\n',
  },
]
