package tree_sitter_fixen_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_fixen "github.com/skcheongbrian/tree-sitter-fixen/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_fixen.Language())
	if language == nil {
		t.Errorf("Error loading Fixen grammar")
	}
}
