// https://github.com/sass/sass-spec/blob/HEAD/spec/callable/arguments/error.hrx

export default [
  {
    name: 'keyword/escape/rest/unquoted/non_normalized/input.scss',
    data: '@use \'sass:string\';\n@function a($\\$) {@return $\\$}\nb {c: a((string.unquote("\\\\24"): d)...)}\n',
  },
  {
    name: 'keyword/escape/rest/unquoted/non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the unquoted\nstring `\\24` as its value with escapes resolved in Dart Sass\n3.0.0. For forwards-compatibility, use an unquoted string in canonical form\ninstead:\n\nSuggestion: \\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | b {c: a((string.unquote("\\\\24"): d)...)}\n  |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:9  root stylesheet\n\nError: Missing argument $\\$.\n  ,\n2 | @function a($\\$) {@return $\\$}\n  |           ====== declaration\n3 | b {c: a((string.unquote("\\\\24"): d)...)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 3:7  a()\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'keyword/escape/rest/unquoted/dash_insensitive/input.scss',
    data: '@use \'sass:string\';\n@function a($b-c) {@return $b-c}\nd {e: a((string.unquote("b\\\\5f c"): f)...)}\n',
  },
  {
    name: 'keyword/escape/rest/unquoted/dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the unquoted\nstring `b\\5f c` as its value with escapes resolved in Dart Sass\n3.0.0. For forwards-compatibility, use an unquoted string in canonical form\ninstead:\n\nSuggestion: b_c: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | d {e: a((string.unquote("b\\\\5f c"): f)...)}\n  |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 3:9  root stylesheet\n\nError: Missing argument $b-c.\n  ,\n2 | @function a($b-c) {@return $b-c}\n  |           ======= declaration\n3 | d {e: a((string.unquote("b\\\\5f c"): f)...)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 3:7  a()\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'keyword/escape/rest/unquoted/semantic/input.scss',
    data: '@use \'sass:string\';\n@function a($\\$) {@return $\\$}\nb {c: a((string.unquote("$"): d)...)}\n',
  },
  {
    name: 'keyword/escape/rest/unquoted/semantic/error',
    data: 'Error: Missing argument $\\$.\n  ,\n2 | @function a($\\$) {@return $\\$}\n  |           ====== declaration\n3 | b {c: a((string.unquote("$"): d)...)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 3:7  a()\n  input.scss 3:7  root stylesheet\n',
  },
  {
    name: 'keyword/escape/rest/quoted/non_normalized/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a(("\\\\24": d)...)}\n',
  },
  {
    name: 'keyword/escape/rest/quoted/non_normalized/error',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "\\\\24" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\\\24: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | b {c: a(("\\\\24": d)...)}\n  |         ^^^^^^^^^^^\n  \'\n    input.scss 2:9  root stylesheet\n\nError: Missing argument $\\$.\n  ,\n1 | @function a($\\$) {@return $\\$}\n  |           ====== declaration\n2 | b {c: a(("\\\\24": d)...)}\n  |       ^^^^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 2:7  a()\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'keyword/escape/rest/quoted/dash_insensitive/input.scss',
    data: '@function a($b-c) {@return $b-c}\nd {e: a(("b\\\\5F c": f)...)}\n',
  },
  {
    name: 'keyword/escape/rest/quoted/dash_insensitive/error',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "b\\\\5F c" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: b\\\\5F\\ c: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | d {e: a(("b\\\\5F c": f)...)}\n  |         ^^^^^^^^^^^^^^\n  \'\n    input.scss 2:9  root stylesheet\n\nError: Missing argument $b-c.\n  ,\n1 | @function a($b-c) {@return $b-c}\n  |           ======= declaration\n2 | d {e: a(("b\\\\5F c": f)...)}\n  |       ^^^^^^^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 2:7  a()\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'keyword/escape/rest/quoted/semantic/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a(("$": d)...)}\n',
  },
  {
    name: 'keyword/escape/rest/quoted/semantic/error',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "$" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | b {c: a(("$": d)...)}\n  |         ^^^^^^^^\n  \'\n    input.scss 2:9  root stylesheet\n\nError: Missing argument $\\$.\n  ,\n1 | @function a($\\$) {@return $\\$}\n  |           ====== declaration\n2 | b {c: a(("$": d)...)}\n  |       ^^^^^^^^^^^^^^ invocation\n  \'\n  input.scss 2:7  a()\n  input.scss 2:7  root stylesheet\n',
  },
]
