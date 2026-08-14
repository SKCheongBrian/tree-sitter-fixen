import XCTest
import SwiftTreeSitter
import TreeSitterFixen

final class TreeSitterFixenTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_fixen())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Fixen grammar")
    }
}
