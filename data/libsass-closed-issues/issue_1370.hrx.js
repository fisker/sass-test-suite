// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_1370.hrx

export default [
  {
    name: 'input.scss',
    data: '@mixin ico-common($imgUrl){\n    display: inline-block;\n    background: url(i/$imgUrl);\n    background-repeat: no-repeat;\n}\n\n@mixin ico-size($width,$height){\n    width: $width;\n    height: $height;\n}\n\n.test{\n    @include ico-common("icon.png");\n\n    @include ico-size(100px, 100px);\n}',
  },
  {
    name: 'output.css',
    data: '.test {\n  display: inline-block;\n  background: url(i / "icon.png");\n  background-repeat: no-repeat;\n  width: 100px;\n  height: 100px;\n}\n',
  },
]
