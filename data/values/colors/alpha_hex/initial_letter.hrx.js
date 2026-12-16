// https://github.com/sass/sass-spec/blob/HEAD/spec/values/colors/alpha_hex/initial_letter.hrx

export default [
  {
    name: 'input.scss',
    data: '@use "sass:color";\na {\n  four-digit: #AbCd;\n  eight-digit: #aBcDeF12;\n\n  // Verify that the color channels are set correctly.\n  four-digit-red: color.channel(#abcd, "red");\n  four-digit-green: color.channel(#abcd, "green");\n  four-digit-blue: color.channel(#abcd, "blue");\n  four-digit-alpha: color.channel(#abcd, "alpha");\n\n  eight-digit-red: color.channel(#ABCDEF12, "red");\n  eight-digit-green: color.channel(#ABCDEF12, "green");\n  eight-digit-blue: color.channel(#ABCDEF12, "blue");\n  eight-digit-alpha: color.channel(#ABCDEF12, "alpha");\n}\n',
  },
  {
    name: 'output.css',
    data: 'a {\n  four-digit: rgba(170, 187, 204, 0.8666666667);\n  eight-digit: rgba(171, 205, 239, 0.0705882353);\n  four-digit-red: 170;\n  four-digit-green: 187;\n  four-digit-blue: 204;\n  four-digit-alpha: 0.8666666667;\n  eight-digit-red: 171;\n  eight-digit-green: 205;\n  eight-digit-blue: 239;\n  eight-digit-alpha: 0.0705882353;\n}\n',
  },
]
