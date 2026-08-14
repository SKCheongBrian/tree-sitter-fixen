; Comments

[
  (line_comment)
  (block_comment)
] @comment

; Keywords

[
  "module"
  "where"
  "rel"
  "rule"
  "partial"
  "ord"
  "lat"
  "priority"
  "query"
  "include"
  "import"
  "qualified"
  "as"
  "phases"
] @keyword

"if" @keyword.conditional

[
  "type"
  "leq"
  "mlbs"
  "join"
  "meet"
] @keyword

; Names

(module_name) @module

(type_identifier) @type

(relation_declaration
  name: (upper_identifier) @type)

(rule_declaration
  name: (lower_identifier) @function)

(rule_declaration
  parameter: (lower_identifier) @variable.parameter)

(named_relation_parameter
  name: (lower_identifier) @variable.parameter)

(assumption
  relation: (upper_identifier) @constructor)

(conclusion
  relation: (upper_identifier) @constructor)

(query_declaration
  relation: (upper_identifier) @constructor)

(rule_instance
  rule: (lower_identifier) @function)

; Literals

(string) @string

[
  (integer)
  (natural)
] @number

(unit) @constant.builtin

(hole) @variable.builtin

; Operators

[
  (operator_identifier)
  (infix_operator)
  (turnstile)
  (query_mode)
] @operator

; Punctuation

[
  "("
  ")"
  "["
  "]"
  "{"
  "}"
] @punctuation.bracket

[
  ","
  ":"
  "."
] @punctuation.delimiter

(haskell_content) @markup.raw.block
