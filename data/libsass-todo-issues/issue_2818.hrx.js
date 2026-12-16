// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-todo-issues/issue_2818.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\n@use "sass:meta";\n$map: ("lightness": 10%, "saturation": 10%);\n$base: meta.call(meta.get-function(\'scale\', $module: \'color\'), #dedede, $map...);\ntest { color: $base; }\n',
  },
  {
    name: 'output.css',
    data: 'test {\n  color: rgb(89.5176470588%, 87.1882352941%, 87.1882352941%);\n}\n',
  },
]
