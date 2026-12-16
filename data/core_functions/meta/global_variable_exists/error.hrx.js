// https://github.com/sass/sass-spec/blob/HEAD/spec/core_functions/meta/global_variable_exists/error.hrx

export default [
  {
    name: 'argument/type/name/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists(12px)}\n',
  },
  {
    name: 'argument/type/name/error',
    data: "Error: $name: 12px is not a string.\n  ,\n2 | a {b: meta.global-variable-exists(12px)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'argument/type/module/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists("c", 1)}\n',
  },
  {
    name: 'argument/type/module/error',
    data: 'Error: $module: 1 is neither a string nor a module reference.\n  ,\n2 | a {b: meta.global-variable-exists("c", 1)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'argument/too_few/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists()}\n',
  },
  {
    name: 'argument/too_few/error',
    data: "Error: Missing argument $name.\n  ,--> input.scss\n2 | a {b: meta.global-variable-exists()}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @function global-variable-exists($name, $module: null) {\n  |           ============================================ declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'argument/too_many/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists(c, d, e)}\n',
  },
  {
    name: 'argument/too_many/error',
    data: "Error: Only 2 arguments allowed, but 3 were passed.\n  ,--> input.scss\n2 | a {b: meta.global-variable-exists(c, d, e)}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ invocation\n  '\n  ,--> sass:meta\n1 | @function global-variable-exists($name, $module: null) {\n  |           ============================================ declaration\n  '\n  input.scss 2:7  root stylesheet\n",
  },
  {
    name: 'conflict/input.scss',
    data: '@use "sass:meta";\n@use "other1" as *;\n@use "other2" as *;\n\na {b: meta.global-variable-exists(member)}\n',
  },
  {
    name: 'conflict/other1.scss',
    data: '$member: from other1;\n',
  },
  {
    name: 'conflict/other2.scss',
    data: '$member: from other2;\n',
  },
  {
    name: 'conflict/error',
    data: 'Error: This variable is available from multiple global modules.\n    ,\n2   | @use "other1" as *;\n    | ================== includes variable\n3   | @use "other2" as *;\n    | ================== includes variable\n... |\n5   | a {b: meta.global-variable-exists(member)}\n    |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ variable use\n    \'\n  input.scss 5:7  root stylesheet\n',
  },
  {
    name: 'module/non_existent/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists("c", "d")}\n',
  },
  {
    name: 'module/non_existent/error',
    data: 'Error: There is no module with namespace "d".\n  ,\n2 | a {b: meta.global-variable-exists("c", "d")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'module/built_in_but_not_loaded/input.scss',
    data: '@use "sass:meta";\na {b: meta.global-variable-exists("c", "color")}\n',
  },
  {
    name: 'module/built_in_but_not_loaded/error',
    data: 'Error: There is no module with namespace "color".\n  ,\n2 | a {b: meta.global-variable-exists("c", "color")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 2:7  root stylesheet\n',
  },
  {
    name: 'module/dash_sensitive/input.scss',
    data: '@use "sass:meta";\n@use "sass:color" as a-b;\nc {d: meta.global-variable-exists("c", $module: "a_b")}\n',
  },
  {
    name: 'module/dash_sensitive/error',
    data: 'Error: There is no module with namespace "a_b".\n  ,\n3 | c {d: meta.global-variable-exists("c", $module: "a_b")}\n  |       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  \'\n  input.scss 3:7  root stylesheet\n',
  },
]
