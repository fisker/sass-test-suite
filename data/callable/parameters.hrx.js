// https://github.com/sass/sass-spec/blob/HEAD/spec/callable/parameters.hrx

export default [
  {
    name: 'mixin/trailing_comma/no_default/input.scss',
    data: '@mixin a($b, ) {\n  c: $b;\n}\n\nd {@include a(1)}\n',
  },
  {
    name: 'mixin/trailing_comma/no_default/output.css',
    data: 'd {\n  c: 1;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/default/alone/input.scss',
    data: '@mixin a($b: 1, ) {\n  c: $b;\n}\n\nd {@include a}\n',
  },
  {
    name: 'mixin/trailing_comma/default/alone/output.css',
    data: 'd {\n  c: 1;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/default/after_no_default/input.scss',
    data: '@mixin a($b, $c: 1, ) {\n  d: $c;\n}\n\ne {@include a(2)}\n',
  },
  {
    name: 'mixin/trailing_comma/default/after_no_default/output.css',
    data: 'e {\n  d: 1;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/alone/input.scss',
    data: '@mixin a($b..., ) {\n  c: $b;\n}\n\nd {@include a(1)}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/alone/output.css',
    data: 'd {\n  c: 1;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_no_default/input.scss',
    data: '@mixin a($b, $c..., ) {\n  d: $c;\n}\n\ne {@include a(1, 2)}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_no_default/output.css',
    data: 'e {\n  d: 2;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_default/input.scss',
    data: '@mixin a($b: 1, $c..., ) {\n  d: $c;\n}\n\ne {@include a(2, 3)}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_default/output.css',
    data: 'e {\n  d: 3;\n}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_both/input.scss',
    data: '@mixin a($b, $c: 1, $d..., ) {\n  d: $d;\n}\n\ne {@include a(2, 3, 4)}\n',
  },
  {
    name: 'mixin/trailing_comma/rest/after_both/output.css',
    data: 'e {\n  d: 4;\n}\n',
  },
  {
    name: 'mixin/error/comma_only/input.scss',
    data: '@mixin a( , ) {}\n',
  },
  {
    name: 'mixin/error/comma_only/error',
    data: 'Error: expected ")".\n  ,\n1 | @mixin a( , ) {}\n  |           ^\n  \'\n  input.scss 1:11  root stylesheet\n',
  },
  {
    name: 'mixin/error/splat/before_final/input.scss',
    data: '@mixin a($b..., $c) {}\n',
  },
  {
    name: 'mixin/error/splat/before_final/error',
    data: 'Error: expected ")".\n  ,\n1 | @mixin a($b..., $c) {}\n  |                 ^\n  \'\n  input.scss 1:17  root stylesheet\n',
  },
  {
    name: 'function/trailing_comma/no_default/input.scss',
    data: '@function a($b, ) {\n  @return $b;\n}\n\nc {d: a(e)}\n',
  },
  {
    name: 'function/trailing_comma/no_default/output.css',
    data: 'c {\n  d: e;\n}\n',
  },
  {
    name: 'function/trailing_comma/default/alone/input.scss',
    data: '@function a($b: 1, ) {\n  @return $b;\n}\n\nc {d: a()}\n',
  },
  {
    name: 'function/trailing_comma/default/alone/output.css',
    data: 'c {\n  d: 1;\n}\n',
  },
  {
    name: 'function/trailing_comma/default/after_no_default/input.scss',
    data: '@function a($b, $c: 1, ) {\n  @return $c;\n}\n\nd {e: a(2)}\n',
  },
  {
    name: 'function/trailing_comma/default/after_no_default/output.css',
    data: 'd {\n  e: 1;\n}\n',
  },
  {
    name: 'function/trailing_comma/rest/alone/input.scss',
    data: '@function a($b..., ) {\n  @return $b;\n}\n\nc {d: a(1)}\n',
  },
  {
    name: 'function/trailing_comma/rest/alone/output.css',
    data: 'c {\n  d: 1;\n}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_no_default/input.scss',
    data: '@function a($b, $c..., ) {\n  @return $c;\n}\n\nd {e: a(1, 2)}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_no_default/output.css',
    data: 'd {\n  e: 2;\n}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_default/input.scss',
    data: '@function a($b: 1, $c..., ) {\n  @return $c;\n}\n\nd {e: a(2, 3)}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_default/output.css',
    data: 'd {\n  e: 3;\n}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_both/input.scss',
    data: '@function a($b, $c: 1, $d..., ) {\n  @return $d;\n}\n\ne {f: a(2, 3, 4)}\n',
  },
  {
    name: 'function/trailing_comma/rest/after_both/output.css',
    data: 'e {\n  f: 4;\n}\n',
  },
  {
    name: 'function/error/comma_only/input.scss',
    data: '@function a( , ) {}\n',
  },
  {
    name: 'function/error/comma_only/error',
    data: 'Error: expected ")".\n  ,\n1 | @function a( , ) {}\n  |              ^\n  \'\n  input.scss 1:14  root stylesheet\n',
  },
  {
    name: 'function/error/splat/before_final/input.scss',
    data: '@function a($b..., $c) {@return null}\n',
  },
  {
    name: 'function/error/splat/before_final/error',
    data: 'Error: expected ")".\n  ,\n1 | @function a($b..., $c) {@return null}\n  |                    ^\n  \'\n  input.scss 1:20  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/literal/normalized/input.scss',
    data: "@use 'sass:meta';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a($\\$: d)}\n",
  },
  {
    name: 'rest/named/escape/literal/normalized/output.css',
    data: 'c {\n  b: (\\$: d);\n}\n',
  },
  {
    name: 'rest/named/escape/literal/non_normalized/input.scss',
    data: "@use 'sass:meta';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a($\\24: d)}\n",
  },
  {
    name: 'rest/named/escape/literal/non_normalized/output.css',
    data: 'c {\n  b: (\\$: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/normalized/input.scss',
    data: "@use 'sass:meta';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a((\\$: d)...)}\n",
  },
  {
    name: 'rest/named/escape/rest/unquoted/normalized/output.css',
    data: 'c {\n  b: (\\$: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/non_normalized/input.scss',
    data: "@use 'sass:meta';\n@use 'sass:string';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a((string.unquote(\"\\\\24\"): d)...)}\n",
  },
  {
    name: 'rest/named/escape/rest/unquoted/non_normalized/output.css',
    data: 'c {\n  b: (\\24: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the unquoted\nstring `\\24` as its value with escapes resolved in Dart Sass\n3.0.0. For forwards-compatibility, use an unquoted string in canonical form\ninstead:\n\nSuggestion: \\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | c {@include a((string.unquote("\\\\24"): d)...)}\n  |               ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:15  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/dash_insensitive/input.scss',
    data: "@use 'sass:meta';\n@use 'sass:string';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a((string.unquote(\"d\\\\5f e\"): f)...)}\n",
  },
  {
    name: 'rest/named/escape/rest/unquoted/dash_insensitive/output.css',
    data: 'c {\n  b: (d\\5f e: f);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the unquoted\nstring `d\\5f e` as its value with escapes resolved in Dart Sass\n3.0.0. For forwards-compatibility, use an unquoted string in canonical form\ninstead:\n\nSuggestion: d_e: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n4 | c {@include a((string.unquote("d\\\\5f e"): f)...)}\n  |               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n    input.scss 4:15  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/rest/unquoted/semantic/input.scss',
    data: "@use 'sass:meta';\n@use 'sass:string';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a((string.unquote(\"$\"): d)...)}\n",
  },
  {
    name: 'rest/named/escape/rest/unquoted/semantic/output.css',
    data: 'c {\n  b: ($: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/normalized/input.scss',
    data: '@use \'sass:meta\';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a(("\\\\$": d)...)}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/normalized/output.css',
    data: 'c {\n  b: (\\$: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "\\\\$" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\\\\\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {@include a(("\\\\$": d)...)}\n  |               ^^^^^^^^^^\n  \'\n    input.scss 3:15  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/non_normalized/input.scss',
    data: '@use \'sass:meta\';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a(("\\\\24": d)...)}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/non_normalized/output.css',
    data: 'c {\n  b: (\\24: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/non_normalized/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "\\\\24" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\\\24: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {@include a(("\\\\24": d)...)}\n  |               ^^^^^^^^^^^\n  \'\n    input.scss 3:15  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/dash_insensitive/input.scss',
    data: '@use \'sass:meta\';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a(("d\\\\5f e": f)...)}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/dash_insensitive/output.css',
    data: 'c {\n  b: (d\\5f e: f);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/dash_insensitive/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "d\\\\5f e" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: d\\\\5f\\ e: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {@include a(("d\\\\5f e": f)...)}\n  |               ^^^^^^^^^^^^^^\n  \'\n    input.scss 3:15  root stylesheet\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/semantic/input.scss',
    data: '@use \'sass:meta\';\n@mixin a($args...) {b: meta.inspect(meta.keywords($args))}\nc {@include a(("$": d)...)}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/semantic/output.css',
    data: 'c {\n  b: ($: d);\n}\n',
  },
  {
    name: 'rest/named/escape/rest/quoted/semantic/warning',
    data: 'DEPRECATION WARNING [meta-escape]: Function calls will interpret the quoted\nstring "$" as the semantic value of an argument name in Dart\nSass 3.0.0. For forwards-compatibility, use an unquoted string instead:\n\nSuggestion: \\$: ...\n\nMore info: https://sass-lang.com/d/meta-escape\n\n  ,\n3 | c {@include a(("$": d)...)}\n  |               ^^^^^^^^\n  \'\n    input.scss 3:15  root stylesheet\n',
  },
]
