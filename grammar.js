/**
 * @file Snek (Serpentine DSL) 
 * @author Viv <vivax3794@protonmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "serpentine",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
