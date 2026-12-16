// https://github.com/sass/sass-spec/blob/HEAD/spec/callable/arguments/keyword.hrx

export default [
  {
    name: 'escape/literal/normalized/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a($\\$: d)}\n',
  },
  {
    name: 'escape/literal/normalized/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'escape/literal/non_normalized/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a($\\24: d)}\n',
  },
  {
    name: 'escape/literal/non_normalized/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'escape/literal/dash_insensitive/input.scss',
    data: '@function a($b-c) {@return $b-c}\nd {e: a($b\\5f c: f)}\n',
  },
  {
    name: 'escape/literal/dash_insensitive/output.css',
    data: 'd {\n  e: f;\n}\n',
  },
  {
    name: 'escape/rest/unquoted/normalized/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a((\\$: d)...)}\n',
  },
  {
    name: 'escape/rest/unquoted/normalized/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'escape/rest/quoted/normalized/input.scss',
    data: '@function a($\\$) {@return $\\$}\nb {c: a(("\\\\$": d)...)}\n',
  },
  {
    name: 'escape/rest/quoted/normalized/output.css',
    data: 'b {\n  c: d;\n}\n',
  },
  {
    name: 'escape/rest/quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "\\\\$" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\\\\\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n2 | b {c: a(("\\\\$": d)...)}\n  |         ^^^^^^^^^^\n  \'\n    input.scss 2:9  root stylesheet\n',
  },
]
