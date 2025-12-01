(identifier) @variable
(number) @number
(string) @string
(comment) @comment

(import "export" @keyword)
(import "import" @keyword)
(import "as" @keyword)
(import (identifier) @module)

(function_definition "export" @keyword)
(function_definition "def" @keyword)

(label_definition "export" @keyword)
(return "return" @keyword)

(function_definition name: (identifier) @function)
(function_definition paramater: (identifier) @variable.parameter)

(path (identifier) @module)
(path (identifier) @variable .)
(node (path (identifier) @function .))

"::" @punctuation.delimiter
">" @punctuation.delimiter
