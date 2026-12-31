import io.polyglotutilities.collections.CollectionUtils;
import io.polyglotutilities.strings.StringUtils;
import io.polyglotutilities.numbers.NumberUtils;
import io.polyglotutilities.dates.DateUtils;
import io.polyglotutilities.validation.ValidationUtils;
import java.util.List;

public final class MatrixTest {
    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        check(CollectionUtils.unique(List.of(3, 1, 3, 2, 1)).equals(List.of(3, 1, 2)), "collections unique");
        check(CollectionUtils.sum(List.of(1, 2, 3, 4)) == 10.0, "collections sum");
        check(CollectionUtils.average(List.of(1, 2, 3, 4)) == 2.5, "collections average");
        check(CollectionUtils.average(List.of()) == 0.0, "collections empty average");
        check(StringUtils.isEmpty("") && StringUtils.capitalize("hello").equals("Hello"), "strings basics");
        check(StringUtils.isBlank(null) && StringUtils.isBlank("") && StringUtils.isBlank(" \t\n\r\u000B\f"), "strings blank");
        int[] whitespace = {0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x20, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000};
        StringBuilder blank = new StringBuilder();
        for (int codePoint : whitespace) {
            check(StringUtils.isBlank(Character.toString(codePoint)), "strings blank U+" + Integer.toHexString(codePoint));
            blank.appendCodePoint(codePoint);
        }
        check(StringUtils.isBlank(blank.toString()), "strings blank unicode");
        check(!StringUtils.isBlank("\uFEFF") && !StringUtils.isBlank("\u001C") && !StringUtils.isBlank(" \ttext\n"), "strings not blank");
        check(StringUtils.reverseString("A🙂B").equals("B🙂A"), "strings unicode reverse");
        check(StringUtils.isValidEmail("user@example.com"), "strings valid email");
        check(!StringUtils.isValidEmail("user@@example.com"), "strings invalid email");
        check(StringUtils.normalizeWhitespace("  hello \t world  ").equals("hello world"), "strings whitespace");
        check(StringUtils.toTitleCase("hello world").equals("Hello World"), "strings title");
        check(NumberUtils.clamp(-2, 0, 10) == 0 && NumberUtils.clamp(12, 0, 10) == 10, "numbers clamp");
        check(NumberUtils.clamp(0, 0, 10) == 0 && NumberUtils.clamp(10, 0, 10) == 10, "numbers clamp boundaries");
        check(NumberUtils.clamp(5, 5, 5) == 5, "numbers equal clamp bounds");
        check(NumberUtils.clamp(5, 10, 0) == 0, "numbers inverted clamp bounds return the upper bound");
        check(NumberUtils.isNumeric("0") && NumberUtils.isNumeric("-42") && NumberUtils.isNumeric("+42"), "numbers signed values");
        check(NumberUtils.isNumeric("1e5") && NumberUtils.isNumeric(" 12.5 "), "numbers exponent and whitespace accepted by parseDouble");
        check(!NumberUtils.isNumeric("") && !NumberUtils.isNumeric(" ") && !NumberUtils.isNumeric("--5") && !NumberUtils.isNumeric("12x"), "numbers malformed values");
        check(StringUtils.normalizeWhitespace("  hello  \t world\nagain  ").equals("hello world again"), "strings whitespace normalization edges");
        check(StringUtils.normalizeWhitespace("").equals(""), "strings empty input whitespace normalization");
        check(StringUtils.normalizeWhitespace(" \t\n\r ").equals(""), "strings whitespace-only input normalization");
        check(NumberUtils.isNumeric("12.5") && !NumberUtils.isNumeric("12x"), "numbers numeric");
        check(NumberUtils.minValue(List.of(4, 2, 7)) == 2.0 && NumberUtils.maxValue(List.of(4, 2, 7)) == 7.0, "numbers min max");
        check(!DateUtils.isLeapYear(1900), "dates common century");
        check(DateUtils.isLeapYear(2000), "dates 400-year leap");
        check(DateUtils.isLeapYear(2024), "dates ordinary leap");
        check(!DateUtils.isLeapYear(2100), "dates non-400 century");
        check(!DateUtils.isLeapYear(0) && !DateUtils.isLeapYear(10000), "dates invalid year range");
        check(DateUtils.parseDate("2026-01-01T00:00:00Z") != null, "dates valid");
        check(DateUtils.parseDate("not-a-date") == null, "dates invalid");
        check(DateUtils.daysBetween("2026-01-01T00:00:00Z", "2026-01-03T00:00:00Z") == 2L, "dates days");
        check(DateUtils.parseDate("2026-01-01T00:00:00") != null, "dates local");
        check(ValidationUtils.isNonEmpty("ready") && !ValidationUtils.isNonEmpty("   "), "validation non-empty");
        check(ValidationUtils.isEmail("user@example.com") && !ValidationUtils.isEmail("user@@example.com"), "validation email");
        check(ValidationUtils.isWithinRange(0, 0, 10) && ValidationUtils.isWithinRange(10, 0, 10) && !ValidationUtils.isWithinRange(11, 0, 10), "validation range");
    }
}
