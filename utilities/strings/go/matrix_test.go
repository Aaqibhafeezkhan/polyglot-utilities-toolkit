package strings

import "testing"

func TestCrossLanguageMatrix(t *testing.T) {
    if IsEmpty("x") || !IsEmpty("") { t.Fatal("empty") }
    if IsBlank("x") || !IsBlank("") || !IsBlank(" \t\n\r\v\f ") { t.Fatal("blank") }
    if !IsBlank("\u0085\u00a0\u1680\u2000\u200a\u2028\u2029\u202f\u205f\u3000") { t.Fatal("unicode blank") }
    if IsBlank("\ufeff") || IsBlank("\u001c") || IsBlank(" text ") { t.Fatal("not blank") }
    if got := Capitalize("hello"); got != "Hello" { t.Fatal(got) }
    if got := ReverseString("A🙂B"); got != "B🙂A" { t.Fatal(got) }
    if !IsValidEmail("user@example.com") || IsValidEmail("user@@example.com") { t.Fatal("email") }
    if got := NormalizeWhitespace("  hello \t world  "); got != "hello world" { t.Fatal(got) }
    titleCases := map[string]string{
        "hello world": "Hello World",
        "  hello   WORLD  ": "Hello World",
        "hello, world!": "Hello, World!",
        "": "",
        "   ": "",
    }
    for input, expected := range titleCases {
        if got := ToTitleCase(input); got != expected { t.Fatalf("ToTitleCase(%q) = %q, want %q", input, got, expected) }
    }
}
