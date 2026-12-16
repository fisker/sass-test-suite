// https://github.com/sass/sass-spec/blob/HEAD/spec/libsass-closed-issues/issue_439.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:string";\n@mixin odd( $selector, $n) {\n  $selector: "& + " + $selector + " + " + $selector;\n  $placeholder: string.unique_id();\n  %#{$placeholder} { @content; }\n  #{$selector}:first-child {\n    #{$selector} { @extend %#{$placeholder}; }\n  }\n}\n\nul > {\n  @include odd( li, 5 ) { background: #ccc;  }\n}\n',
  },
  {
    name: 'error',
    data: 'Error: The selector "ul > +" is invalid CSS.\n    ,\n6   |   #{$selector}:first-child {\n    |     ^^^^^^^^^ parent selector\n... |\n11  | ul > {\n    | ==== outer selector\n    \'\n  input.scss 6:5   odd()\n  input.scss 12:3  root stylesheet\n',
  },
]
