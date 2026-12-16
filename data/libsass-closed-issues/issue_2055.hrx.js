// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_2055.hrx

export default [
  {
    name: 'input.scss',
    data: ':not(.thing) {\n    color: red;\n}\n:not(.thing[disabled]) {\n    @extend .thing;\n    background: blue;\n}\n:has(:not(.thing[disabled])) {\n    @extend .thing;\n    background: blue;\n}\n',
  },
  {
    name: 'output.css',
    data: ':not(.thing):not(:not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled])))))) {\n  color: red;\n}\n\n:not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled]))))):not([disabled]:not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled])))))):not([disabled]:has(:not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))), :not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))))))))):not([disabled]:not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled]))))):not([disabled]:not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled])))))):not([disabled]:has(:not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))), :not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled]))))))))))) {\n  background: blue;\n}\n\n:has(:not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))), :not(.thing[disabled]):not([disabled]:has(:not([disabled]:is(.thing, :not(.thing[disabled]))))), :has(:not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))), :not([disabled]:is(.thing, :has(:not([disabled]:is(.thing, :not(.thing[disabled])))))))))))) {\n  background: blue;\n}\n',
  },
]
