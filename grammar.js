/**
 * @file Fixed-point programming language implemented by PLILab@NUS
 * @author Brian Sze Kai Cheong <brian.cheong@fixen-lang.org>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "fixen",

  extras: $ => [
    /\s/,
    $.line_comment,
    $.block_comment,
  ],

  word: $ => $.lower_identifier,

  rules: {
    source_file: $ => seq(
      $.module_declaration,
      repeat1($._top_level_declaration),
    ),

    module_declaration: $ => seq(
      "module",
      field("name", $.module_name),
      "where",
    ),

    _top_level_declaration: $ => choice(
      $.relation_declaration,
      $.rule_declaration,
      $.partial_order_declaration,
      $.lattice_declaration,
      $.priority_declaration,
      $.query_declaration,
      $.include_statement,
      $.import_statement,
      $.haskell_block,
      $.phases_declaration,
    ),

    relation_declaration: $ => seq(
      "rel",
      field("name", $.upper_identifier),
      optional(seq(
        ":",
        commaSep1(field("parameter", $.relation_parameter)),
      )),
    ),

    relation_parameter: $ => choice(
      $.named_relation_parameter,
      $._type,
    ),

    named_relation_parameter: $ => seq(
      "(",
      field("name", $.lower_identifier),
      ":",
      field("type", $._type),
      ")",
    ),

    rule_declaration: $ => seq(
      "rule",
      optional(seq(
        field("name", $.lower_identifier),
        repeat(field("parameter", $.lower_identifier)),
      )),
      ":",
      optional(commaSep1(field("premise", $.rule_premise))),
      $.turnstile,
      field("conclusion", $.conclusion),
    ),

    rule_premise: $ => choice(
      $.assumption,
      $.condition,
    ),

    assumption: $ => seq(
      field("relation", $.upper_identifier),
      repeat(field("argument", choice($.lower_identifier, $.hole))),
    ),

    condition: $ => seq(
      "if",
      field("expression", $._expression),
    ),

    conclusion: $ => seq(
      field("relation", $.upper_identifier),
      repeat(field("argument", $._atomic_expression)),
    ),

    partial_order_declaration: $ => seq(
      "partial",
      "ord",
      field("name", $.upper_identifier),
      "where",
      field("type", $.type_field),
      field("leq", $.leq_field),
      field("mlbs", $.mlbs_field),
    ),

    lattice_declaration: $ => seq(
      "lat",
      field("name", $.upper_identifier),
      "where",
      field("type", $.type_field),
      field("leq", $.leq_field),
      field("join", $.join_field),
      field("meet", $.meet_field),
    ),

    type_field: $ => seq("type", "=", $._type),
    leq_field: $ => seq("leq", "=", $.non_infix_term_identifier),
    mlbs_field: $ => seq("mlbs", "=", $.non_infix_term_identifier),
    join_field: $ => seq("join", "=", $.non_infix_term_identifier),
    meet_field: $ => seq("meet", "=", $.non_infix_term_identifier),

    priority_declaration: $ => seq(
      "priority",
      ":",
      field("premise", $._expression),
      $.turnstile,
      field("conclusion", $.priority_conclusion),
    ),

    priority_conclusion: $ => seq(
      field("left", $.rule_instance),
      field("operator", choice("<", "⊏")),
      field("right", $.rule_instance),
    ),

    rule_instance: $ => seq(
      field("rule", $.lower_identifier),
      "{",
      optional(commaSep1($.substitution)),
      "}",
    ),

    substitution: $ => seq(
      field("left", $.lower_identifier),
      "=",
      field("right", $.lower_identifier),
    ),

    query_declaration: $ => seq(
      "query",
      field("name", $.lower_identifier),
      ":",
      field("relation", $.upper_identifier),
      repeat(field("mode", $.query_mode)),
    ),

    query_mode: _ => choice("+", "-"),

    include_statement: $ => seq(
      "include",
      field("path", $.string),
    ),

    import_statement: $ => seq(
      "import",
      optional(field("qualified", "qualified")),
      field("module", $.module_name),
      optional(seq("as", field("alias", $.module_name))),
      optional(field("specification", $.import_specification)),
    ),

    import_specification: $ => seq(
      "(",
      repeat(choice(
        $.import_specification,
        $.import_specification_text,
      )),
      ")",
    ),

    import_specification_text: _ => token(prec(-1, /[^()]+/)),

    phases_declaration: $ => seq(
      "phases",
      ":",
      "[",
      commaSep1(field("phase", $.phase)),
      "]",
    ),

    phase: $ => choice(
      $.explicit_ruleset,
      $.remaining_rules,
    ),

    explicit_ruleset: $ => seq(
      "{",
      commaSep1(field("rule", $.lower_identifier)),
      "}",
    ),

    remaining_rules: _ => "*",

    haskell_block: $ => seq(
      "```hs",
      optional(field("code", $.haskell_content)),
      "```",
    ),

    haskell_content: _ => token(prec(-1, /([^`]|`[^`]|``[^`])+/)),

    _expression: $ => choice(
      $.infix_expression,
      $.application_expression,
      $._atomic_expression,
    ),

    infix_expression: $ => seq(
      field("left", $._atomic_expression),
      field("operator", $.infix_operator),
      field("right", $._atomic_expression),
    ),

    application_expression: $ => prec.left(seq(
      field("function", $._atomic_expression),
      repeat1(field("argument", $._atomic_expression)),
    )),

    _atomic_expression: $ => choice(
      $.parenthesized_expression,
      $.unit,
      $.tuple_expression,
      $.list_expression,
      $.term_identifier,
      $.integer,
      $.string,
    ),

    parenthesized_expression: $ => seq("(", $._expression, ")"),

    tuple_expression: $ => seq(
      "(",
      field("element", $._expression),
      ",",
      commaSep1(field("element", $._expression)),
      ")",
    ),

    list_expression: $ => seq(
      "[",
      optional(commaSep1(field("element", $._expression))),
      "]",
    ),

    _type: $ => choice(
      $.infix_type,
      $.type_application,
      $._atomic_type,
    ),

    infix_type: $ => seq(
      field("left", $._atomic_type),
      field("operator", $.operator_identifier),
      field("right", $._atomic_type),
    ),

    type_application: $ => prec.left(seq(
      field("constructor", $._atomic_type),
      repeat1(field("argument", $._atomic_type)),
    )),

    _atomic_type: $ => choice(
      $.parenthesized_type,
      $.unit,
      $.tuple_type,
      $.list_type,
      $.type_identifier,
      $.natural,
      $.string,
    ),

    parenthesized_type: $ => seq("(", $._type, ")"),

    tuple_type: $ => seq(
      "(",
      field("element", $._type),
      ",",
      commaSep1(field("element", $._type)),
      ")",
    ),

    list_type: $ => seq("[", field("element", $._type), "]"),

    term_identifier: $ => choice(
      $.qualified_identifier,
      $.lower_identifier,
      $.upper_identifier,
      $.parenthesized_operator,
    ),

    non_infix_term_identifier: $ => choice(
      $.qualified_identifier,
      $.lower_identifier,
      $.upper_identifier,
      $.parenthesized_operator,
    ),

    type_identifier: $ => choice(
      $.qualified_upper_identifier,
      $.upper_identifier,
      $.parenthesized_operator,
    ),

    infix_operator: $ => choice(
      $.backtick_identifier,
      $.operator_identifier,
    ),

    backtick_identifier: $ => seq(
      "`",
      field("name", choice(
        $.qualified_identifier,
        $.lower_identifier,
        $.upper_identifier,
      )),
      "`",
    ),

    parenthesized_operator: $ => seq("(", $.operator_identifier, ")"),

    qualified_identifier: $ => seq(
      repeat1(seq($.upper_identifier, ".")),
      choice($.lower_identifier, $.upper_identifier),
    ),

    qualified_upper_identifier: $ => seq(
      repeat1(seq($.upper_identifier, ".")),
      $.upper_identifier,
    ),

    module_name: $ => sep1($.upper_identifier, "."),

    lower_identifier: _ => /[a-z_][a-zA-Z0-9_']*/,
    upper_identifier: _ => /[A-Z][a-zA-Z0-9_']*/,
    hole: _ => "_",

    operator_identifier: _ => token(prec(-1, choice(
      /={2,}/,
      /[:!#$%&*+.\/<>?@\\^|~-][:!#$%&*+.\/<=>?@\\^|~-]*/,
      /=+[:!#$%&*+.\/<>?@\\^|~-][:!#$%&*+.\/<=>?@\\^|~-]*/,
    ))),
    turnstile: _ => choice("|-", "⊢"),

    integer: _ => token(/[+-]?[0-9]+/),
    natural: _ => /[0-9]+/,
    string: _ => token(seq(
      '"',
      repeat(choice(/[^"\\\n]/, /\\./)),
      '"',
    )),

    line_comment: _ => token(seq("--", /[^\n]*/)),
    block_comment: _ => token(seq("{-", /([^-]|-[^}])*/, "-}")),
    unit: _ => seq("(", ")"),
  },
});

/**
 * Parse one or more comma-separated instances of a rule.
 *
 * @param {RuleOrLiteral} rule
 */
function commaSep1(rule) {
  return seq(rule, repeat(seq(",", rule)));
}

/**
 * Parse one or more instances of a rule separated by a literal separator.
 *
 * @param {RuleOrLiteral} rule
 * @param {string} separator
 */
function sep1(rule, separator) {
  return seq(rule, repeat(seq(separator, rule)));
}
