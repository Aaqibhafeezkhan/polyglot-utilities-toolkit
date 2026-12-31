using PolyglotUtilities.Collections;
using PolyglotUtilities.Strings;
using PolyglotUtilities.Numbers;
using PolyglotUtilities.Dates;
using PolyglotUtilities.Validation;

static class Program
{
    static void Check(bool condition, string message)
    {
        if (!condition) throw new InvalidOperationException(message);
    }

    static void Main()
    {
        Check(CollectionUtils.Unique(new[] { 3, 1, 3, 2, 1 }).SequenceEqual(new[] { 3, 1, 2 }), "collections unique");
        Check(CollectionUtils.Sum(new[] { 1.0, 2.0, 3.0, 4.0 }) == 10, "collections sum");
        Check(CollectionUtils.Average(new[] { 1.0, 2.0, 3.0, 4.0 }) == 2.5, "collections average");
        Check(CollectionUtils.Average(Array.Empty<double>()) == 0, "collections empty average");
        Check(StringUtils.IsEmpty(""), "strings empty");
        Check(StringUtils.IsBlank(null) && StringUtils.IsBlank("") && StringUtils.IsBlank(" \t\n\r\v\f"), "strings blank");
        var whitespace = new[] { 0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x20, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000 };
        foreach (var codePoint in whitespace)
        {
            Check(StringUtils.IsBlank(char.ConvertFromUtf32(codePoint)), $"strings blank U+{codePoint:X}");
        }
        Check(StringUtils.IsBlank(string.Concat(whitespace.Select(char.ConvertFromUtf32))), "strings blank unicode");
        Check(!StringUtils.IsBlank("\uFEFF") && !StringUtils.IsBlank("\u001C") && !StringUtils.IsBlank(" \ttext\n"), "strings not blank");
        Check(StringUtils.Capitalize("hello") == "Hello", "strings capitalize");
        Check(StringUtils.ReverseString("A🙂B") == "B🙂A", "strings reverse");
        Check(StringUtils.IsValidEmail("user@example.com") && !StringUtils.IsValidEmail("user@@example.com"), "strings email");
        Check(StringUtils.NormalizeWhitespace("  hello \t world  ") == "hello world", "strings whitespace");
        Check(StringUtils.ToTitleCase("hello world") == "Hello World", "strings title");
        Check(NumberUtils.Clamp(-2, 0, 10) == 0 && NumberUtils.Clamp(12, 0, 10) == 10 && NumberUtils.Clamp(10, 0, 10) == 10, "numbers clamp");
        Check(NumberUtils.IsNumeric("12.5") && !NumberUtils.IsNumeric("12x"), "numbers numeric");
        Check(NumberUtils.MinValue(new[] { 4.0, 2.0, 7.0 }) == 2 && NumberUtils.MaxValue(new[] { 4.0, 2.0, 7.0 }) == 7, "numbers min max");
        Check(!DateUtils.IsLeapYear(1900), "dates common century");
        Check(DateUtils.IsLeapYear(2000), "dates 400-year leap");
        Check(DateUtils.IsLeapYear(2024), "dates ordinary leap");
        Check(!DateUtils.IsLeapYear(2100), "dates non-400 century");
        Check(!DateUtils.IsLeapYear(0) && !DateUtils.IsLeapYear(10000), "dates invalid year range");
        Check(DateUtils.ParseDate("2026-01-01T00:00:00Z") is not null, "dates valid");
        Check(DateUtils.ParseDate("not-a-date") is null, "dates invalid");
        Check(DateUtils.DaysBetween("2026-01-01T00:00:00Z", "2026-01-03T00:00:00Z") == 2, "dates days");
        Check(DateUtils.ParseDate("2026-01-01T00:00:00") is not null, "dates local");
        Check(ValidationUtils.IsNonEmpty("ready") && !ValidationUtils.IsNonEmpty("   "), "validation non-empty");
        Check(ValidationUtils.IsEmail("user@example.com") && !ValidationUtils.IsEmail("user@@example.com"), "validation email");
        Check(ValidationUtils.IsWithinRange(0, 0, 10) && ValidationUtils.IsWithinRange(10, 0, 10) && !ValidationUtils.IsWithinRange(11, 0, 10), "validation range");
    }
}
