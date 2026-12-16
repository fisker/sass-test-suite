// https://github.com/sass/sass-spec/blob/HEAD/spec/css/functions/special/error.hrx

export default [
  {
    name: 'lowercase/whitespace/sass/before_paren/middle/input.sass',
    data: 'a\n  b: url\n    (c)\n',
  },
  {
    name: 'lowercase/whitespace/sass/before_paren/middle/error',
    data: "Error: Expected identifier.\n  ,\n2 |   b: url\n  |         ^\n  '\n  input.sass 2:9  root stylesheet\n",
  },
  {
    name: 'lowercase/prefixed/expression/punctuation/input.scss',
    data: 'a {b: -c-expression(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n',
  },
  {
    name: 'lowercase/prefixed/expression/punctuation/error',
    data: 'Error: expected ")".\n  ,\n1 | a {b: -c-expression(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n  |                     ^\n  \'\n  input.scss 1:21  root stylesheet\n',
  },
  {
    name: 'lowercase/prefixed/progid/input.scss',
    data: 'a {b: -c-progid:d(0)}\n',
  },
  {
    name: 'lowercase/prefixed/progid/error',
    data: 'Error: expected ";".\n  ,\n1 | a {b: -c-progid:d(0)}\n  |                ^\n  \'\n  input.scss 1:16  root stylesheet\n',
  },
  {
    name: 'lowercase/url/punctuation/input.scss',
    data: 'a {b: -c-url(http://d.e/f!g)}\n',
  },
  {
    name: 'lowercase/url/punctuation/error',
    data: 'Error: expected ")".\n  ,\n1 | a {b: -c-url(http://d.e/f!g)}\n  |                  ^\n  \'\n  input.scss 1:18  root stylesheet\n',
  },
  {
    name: 'uppercase/whitespace/sass/before_paren/middle/input.sass',
    data: 'a\n  b: URL\n    (c)\n',
  },
  {
    name: 'uppercase/whitespace/sass/before_paren/middle/error',
    data: "Error: Expected identifier.\n  ,\n2 |   b: URL\n  |         ^\n  '\n  input.sass 2:9  root stylesheet\n",
  },
  {
    name: 'uppercase/prefixed/expression/punctuation/input.scss',
    data: 'a {b: -c-EXPRESSIOn(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n',
  },
  {
    name: 'uppercase/prefixed/expression/punctuation/error',
    data: 'Error: expected ")".\n  ,\n1 | a {b: -c-EXPRESSIOn(@#$%^&*({[]})_-+=|\\\\:""\'\'<>,.?/)}\n  |                     ^\n  \'\n  input.scss 1:21  root stylesheet\n',
  },
  {
    name: 'uppercase/prefixed/progid/input.scss',
    data: 'a {b: -c-PROGID:d(0)}\n',
  },
  {
    name: 'uppercase/prefixed/progid/error',
    data: 'Error: expected ";".\n  ,\n1 | a {b: -c-PROGID:d(0)}\n  |                ^\n  \'\n  input.scss 1:16  root stylesheet\n',
  },
  {
    name: 'uppercase/url/punctuation/input.scss',
    data: 'a {b: -c-URL(http://d.e/f!g)}\n',
  },
  {
    name: 'uppercase/url/punctuation/error',
    data: 'Error: expected ")".\n  ,\n1 | a {b: -c-URL(http://d.e/f!g)}\n  |                  ^\n  \'\n  input.scss 1:18  root stylesheet\n',
  },
]
