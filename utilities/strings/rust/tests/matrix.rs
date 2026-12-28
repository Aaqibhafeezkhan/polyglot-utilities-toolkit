use strings_utils::{capitalize, is_blank, is_empty, is_valid_email, normalize_whitespace, reverse_string, to_title_case};

#[test]
fn cross_language_matrix() {
    assert!(is_empty(""));
    assert!(is_blank(""));
    assert!(is_blank(" \t\n\r\x0B\x0C"));
    assert!(is_blank("\u{0085}\u{00A0}\u{1680}\u{2000}\u{200A}\u{2028}\u{2029}\u{202F}\u{205F}\u{3000}"));
    let whitespace = [
        0x09u32, 0x0A, 0x0B, 0x0C, 0x0D, 0x20, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000,
    ];
    for code_point in whitespace {
        let character = char::from_u32(code_point).unwrap();
        assert!(is_blank(&character.to_string()), "U+{code_point:04X}");
    }
    assert!(!is_blank("text"));
    assert!(!is_blank(" \ttext\n"));
    assert!(!is_blank("\u{FEFF}"));
    assert!(!is_blank("\u{001C}"));
    assert_eq!(capitalize("hello"), "Hello");
    assert_eq!(reverse_string("A🙂B"), "B🙂A");
    assert!(is_valid_email("user@example.com"));
    assert!(!is_valid_email("user@@example.com"));
    assert_eq!(normalize_whitespace("  hello \t world  "), "hello world");
    assert_eq!(to_title_case("hello world"), "Hello World");
}
