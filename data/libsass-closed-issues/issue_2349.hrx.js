// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_2349.hrx

export default [
  {
    name: 'input.scss',
    data: '$path1: assets/images; // no errors thrown\n$path2: /images;       // errors thrown\n.test {\n  background: url(#{$path1}/image.png);\n  background: url(#{$path2}/image.png);\n}',
  },
  {
    name: 'output.css',
    data: '.test {\n  background: url(assets / images/image.png);\n  background: url(/images/image.png);\n}\n',
  },
]
