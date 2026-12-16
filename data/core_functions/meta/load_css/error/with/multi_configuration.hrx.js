// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/load_css/error/with/multi_configuration.hrx

export default [
  {
    name: 'README.md',
    data: "The same file can't be configured multiple times, even if the configuration is\nidentical.\n",
  },
  {
    name: 'double_load/both_configured/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: (a: b));\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: 'double_load/both_configured/_other.scss',
    data: '$a: c !default;\n',
  },
  {
    name: 'double_load/both_configured/error',
    data: 'Error: _other.scss was already loaded, so it can\'t be configured using "with".\n  ,\n2 | @include meta.load-css("other", $with: (a: b));\n  | ============================================== original load\n3 | @include meta.load-css("other", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'double_load/unconfigured_first/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other");\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: 'double_load/unconfigured_first/_other.scss',
    data: '$a: c !default;\n',
  },
  {
    name: 'double_load/unconfigured_first/error',
    data: 'Error: _other.scss was already loaded, so it can\'t be configured using "with".\n  ,\n2 | @include meta.load-css("other");\n  | =============================== original load\n3 | @include meta.load-css("other", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'double_load/through_forward/input.scss',
    data: '@use "sass:meta";\n@include meta.load-css("forwarded");\n@include meta.load-css("midstream", $with: (a: b, c: d));\n',
  },
  {
    name: 'double_load/through_forward/_midstream.scss',
    data: '@forward "forwarded";\n\n$a: e !default;\n',
  },
  {
    name: 'double_load/through_forward/_forwarded.scss',
    data: '// This only throws an error because it defines a configurable variable.\n$c: f !default;\n',
  },
  {
    name: 'double_load/through_forward/error',
    data: 'Error: This module was already loaded, so it can\'t be configured using "with".\n  ,--> _midstream.scss\n1 | @forward "forwarded";\n  | ^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  ,--> input.scss\n2 | @include meta.load-css("forwarded");\n  | =================================== original load\n3 | @include meta.load-css("midstream", $with: (a: b, c: d));\n  | ======================================================== configuration\n  \'\n  _midstream.scss 1:1  load-css()\n  input.scss 3:1       root stylesheet\n',
  },
  {
    name: 'use_and_load/both_configured/input.scss',
    data: '@use "sass:meta";\n@use "other" with ($a: b);\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: 'use_and_load/both_configured/_other.scss',
    data: '$a: c !default;\n',
  },
  {
    name: 'use_and_load/both_configured/error',
    data: 'Error: _other.scss was already loaded, so it can\'t be configured using "with".\n  ,\n2 | @use "other" with ($a: b);\n  | ========================= original load\n3 | @include meta.load-css("other", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'use_and_load/load_first/input.scss',
    data: '// This indirection is necessary so that we can execute `meta.load-css()` before\n// we begin loading `used`.\n@use "loads";\n@use "other" with ($a: b);\n',
  },
  {
    name: 'use_and_load/load_first/_loads.scss',
    data: '@use "sass:meta";\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: 'use_and_load/load_first/_other.scss',
    data: '$a: c !default;\n',
  },
  {
    name: 'use_and_load/load_first/error',
    data: 'Error: This module was already loaded, so it can\'t be configured using "with".\n  ,--> input.scss\n4 | @use "other" with ($a: b);\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  ,--> _loads.scss\n2 | @include meta.load-css("other", $with: (a: b));\n  | ============================================== original load\n  \'\n  input.scss 4:1  root stylesheet\n',
  },
  {
    name: 'use_and_load/unconfigured_first/input.scss',
    data: '@use "sass:meta";\n@use "other";\n@include meta.load-css("other", $with: (a: b));\n',
  },
  {
    name: 'use_and_load/unconfigured_first/_other.scss',
    data: '$a: c !default;\n',
  },
  {
    name: 'use_and_load/unconfigured_first/error',
    data: 'Error: _other.scss was already loaded, so it can\'t be configured using "with".\n  ,\n2 | @use "other";\n  | ============ original load\n3 | @include meta.load-css("other", $with: (a: b));\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  input.scss 3:1  root stylesheet\n',
  },
  {
    name: 'use_and_load/through_forward/input.scss',
    data: '@use "sass:meta";\n@use "forwarded";\n@include meta.load-css("midstream", $with: (a: b, c: d));\n',
  },
  {
    name: 'use_and_load/through_forward/_midstream.scss',
    data: '@forward "forwarded";\n\n$a: e !default;\n',
  },
  {
    name: 'use_and_load/through_forward/_forwarded.scss',
    data: '// This only throws an error because it defines a configurable variable.\n$c: f !default;\n',
  },
  {
    name: 'use_and_load/through_forward/error',
    data: 'Error: This module was already loaded, so it can\'t be configured using "with".\n  ,--> _midstream.scss\n1 | @forward "forwarded";\n  | ^^^^^^^^^^^^^^^^^^^^ new load\n  \'\n  ,--> input.scss\n2 | @use "forwarded";\n  | ================ original load\n3 | @include meta.load-css("midstream", $with: (a: b, c: d));\n  | ======================================================== configuration\n  \'\n  _midstream.scss 1:1  load-css()\n  input.scss 3:1       root stylesheet\n',
  },
]
