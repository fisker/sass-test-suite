// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_246.hrx

export default [
  {
    name: 'input.scss',
    data: '$content-width: 960px;\n\n/* demo.css: */\n.selector {\n  padding: 0 calc(100%/2 - #{$content-width/2})\n}\n\n\n/* bin/sassc demo.scss */\n.selector {\n  padding: 0 calc(100%/2 - #{$content-width/2}); }',
  },
  {
    name: 'output.css',
    data: '/* demo.css: */\n.selector {\n  padding: 0 calc(50% - 960px / 2);\n}\n\n/* bin/sassc demo.scss */\n.selector {\n  padding: 0 calc(50% - 960px / 2);\n}\n',
  },
]
