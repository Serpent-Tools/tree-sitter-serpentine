import XCTest
import SwiftTreeSitter
import TreeSitterSerpentine

final class TreeSitterSerpentineTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_serpentine())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Serpentine grammar")
    }
}
