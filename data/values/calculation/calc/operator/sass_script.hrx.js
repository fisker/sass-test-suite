// https://github.com/sass/sass-spec/blob/HEAD/spec/values/calculation/calc/operator/sass_script.hrx

export default [
  {
    name: 'plus_string/lhs/input.scss',
    data: 'a {b: calc(1px + 1%) + ""}\n',
  },
  {
    name: 'plus_string/lhs/output.css',
    data: 'a {\n  b: "calc(1px + 1%)";\n}\n',
  },
  {
    name: 'plus_string/rhs/input.scss',
    data: 'a {b: "" + calc(1px + 1%)}\n',
  },
  {
    name: 'plus_string/rhs/output.css',
    data: 'a {\n  b: "calc(1px + 1%)";\n}\n',
  },
]
