// https://github.com/sass/sass-spec/blob/HEAD/spec/non_conformant/parser/interpolate/23_escapes_literal_specials/05_variable_quoted_double.hrx

export default [
  {
    name: 'input.scss',
    data: '$input: \\0_\\a_\\A;\n.result {\n  dquoted: "#{#{$input}}";\n  dquoted: "#{"[#{$input}]"}";\n  dquoted: "#{"#{$input}"}";\n  dquoted: "#{\'#{$input}\'}";\n  dquoted: "#{"[\'#{$input}\']"}";\n  squoted: \'#{#{$input}}\';\n  squoted: \'#{"[#{$input}]"}\';\n  squoted: \'#{"#{$input}"}\';\n  squoted: \'#{\'#{$input}\'}\';\n  squoted: \'#{"[\'#{$input}\']"}\';\n}\n',
  },
  {
    name: 'output.css',
    data: '@charset "UTF-8";\n.result {\n  dquoted: "�_\\\\a _\\\\a ";\n  dquoted: "[�_\\\\a _\\\\a ]";\n  dquoted: "�_\\\\a _\\\\a ";\n  dquoted: "�_\\\\a _\\\\a ";\n  dquoted: "[\'�_\\\\a _\\\\a \']";\n  squoted: "�_\\\\a _\\\\a ";\n  squoted: "[�_\\\\a _\\\\a ]";\n  squoted: "�_\\\\a _\\\\a ";\n  squoted: "�_\\\\a _\\\\a ";\n  squoted: "[\'�_\\\\a _\\\\a \']";\n}\n',
  },
]
