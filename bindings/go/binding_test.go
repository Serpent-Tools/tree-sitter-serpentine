package tree_sitter_serpentine_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_serpentine "github.com/serpent-tools/tree-sitter-serpentine/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_serpentine.Language())
	if language == nil {
		t.Errorf("Error loading Serpentine grammar")
	}
}
