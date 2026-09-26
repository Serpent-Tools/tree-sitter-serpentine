/**
 * @file Snek (Serpentine DSL) 
 * @author Viv <contact@vivax.dev>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

function sepBy(sep, rule) {
    return seq(rule, repeat(seq(sep, rule)));
}

module.exports = grammar({
  name: "snek",

  extras: $ => [
    /\s/,
    $.comment,
  ],

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($.statement),
    statement: $ => choice(
      $.import,
      $.return,
      $.label_definition,
      $.function_definition,
    ),
    import: $ => seq(
      optional("export"),
      "import",
      $.string,
      "as",
      $.identifier,
      ";"
    ),
    return: $ => seq(
      "return", $.expression, ";"
    ),
    function_definition: $ => seq(
      optional("export"),
      "def",
      field("name", $.identifier),
      "(",
      optional(sepBy(",", field("paramater", seq($.identifier, optional(seq("=", $.expression)))))),
      ")",
      field("body", seq(
      "{",
      repeat($.statement),
      "}"))
    ),
    label_definition: $ => seq(
      optional("export"),
      $.identifier,
      "=",
      $.expression,
      ";"
    ),
    expression: $ => choice(
      $.chain,
      $.expression_atom,
    ),
    expression_atom: $ => choice(
      $.number,
      $.string,
      $.path,
      $.node,
      seq("(", $.expression, ")")
    ),
    chain: $ => seq(
      $.expression_atom,
      repeat1(seq(">", $.node))
    ),
    node: $ => seq(
      optional($.phantom_inputs),
      $.path,
      "(",
      optional(sepBy(",", $.expression)),
      ")"
    ),
    phantom_inputs: $ => seq(
      "!",
      choice(
        $.path,
        seq("(", optional(sepBy(",", $.path)), ")")
      )
    ),
    path: $ => sepBy("::", $.identifier),
    identifier: $ => /[a-zA-Z][a-zA-Z0-9_\-]*/,
    number: $ => /-?[0-9]+/,
    string: $ => token(seq('"', repeat(choice(/[^"\\]/, /\\./)), '"')),

    comment: $ => token(choice(
      seq("//", /[^\n]*/),
      seq("/*", /([^*]*(\*[^\/])?)*/, "*/")
    )),
  }
});
