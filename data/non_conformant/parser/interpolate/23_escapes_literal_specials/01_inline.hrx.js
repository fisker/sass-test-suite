// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/parser/interpolate/23_escapes_literal_specials/01_inline.hrx

export default [
  {
    name: 'input.scss',
    data: '.result {\n  output: \\0_\\a_\\A;\n  output: #{\\0_\\a_\\A};\n  output: "[#{\\0_\\a_\\A}]";\n  output: "#{\\0_\\a_\\A}";\n  output: \'#{\\0_\\a_\\A}\';\n  output: "[\'#{\\0_\\a_\\A}\']";\n}\n',
  },
  {
    name: 'output.css',
    data: '@charset "UTF-8";\n.result {\n  output: �_\\a _\\a ;\n  output: �_\\a _\\a ;\n  output: "[�_\\\\a _\\\\a ]";\n  output: "�_\\\\a _\\\\a ";\n  output: "�_\\\\a _\\\\a ";\n  output: "[\'�_\\\\a _\\\\a \']";\n}\n',
  },
]
