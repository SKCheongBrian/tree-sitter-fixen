/**
 * @file Fixed-point programming language implemented by PLILab@NUS
 * @author Brian Sze Kai Cheong <brian.cheong@fixen-lang.org>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "fixen",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
