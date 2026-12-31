import assert from "node:assert/strict";
import fs from "node:fs";
import { unique, sum, average, groupBy } from "../../../utilities/collections/javascript/collection_utils.js";
import { isEmpty, isBlank, capitalize, reverseString, isValidEmail, normalizeWhitespace, toTitleCase } from "../../../utilities/strings/javascript/string_utils.js";
import { clamp, isNumeric, minValue, maxValue } from "../../../utilities/numbers/javascript/basic_utils.js";
import { parseDate, daysBetween, calendarDaysBetween, isLeapYear } from "../../../utilities/dates/javascript/basic_utils.js";
import { isNonEmpty, isEmail, isWithinRange } from "../../../utilities/validation/javascript/basic_utils.js";

const cases = JSON.parse(fs.readFileSync(new URL("../fixtures/core-utility-cases.json", import.meta.url), "utf8"));

assert.deepEqual(unique(cases.collections.unique.input), cases.collections.unique.expected);
assert.equal(sum(cases.collections.sum.input), cases.collections.sum.expected);
assert.equal(average(cases.collections.average.input), cases.collections.average.expected);
assert.equal(average(cases.collections.emptyAverage.input), cases.collections.emptyAverage.expected);
assert.deepEqual(groupBy([{ group: "a", value: 1 }, { group: "b", value: 2 }, { group: "a", value: 3 }], "group"), {
  a: [{ group: "a", value: 1 }, { group: "a", value: 3 }],
  b: [{ group: "b", value: 2 }]
});

assert.equal(isEmpty(""), true);
for (const name of ["isBlank", "isBlankEmpty", "isBlankNull", "isBlankUnicode", "isNotBlank", "isBlankNonString"]) {
  assert.equal(isBlank(cases.strings[name].input), cases.strings[name].expected, name);
}
assert.equal(isBlank(undefined), true);
assert.equal(isBlank(null), true);
assert.equal(isBlank(false), false);
assert.equal(isBlank(0), false);
assert.equal(isBlank([]), false);
assert.equal(isBlank({}), false);
assert.equal(isBlank("\uFEFF"), false);
assert.equal(isBlank("\u001C"), false);
assert.equal(isBlank(" \u00A0\ttext\n"), false);
for (const codePoint of [0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x20, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000]) {
  assert.equal(isBlank(String.fromCodePoint(codePoint)), true, `U+${codePoint.toString(16)}`);
}
assert.equal(capitalize(cases.strings.capitalize.input), cases.strings.capitalize.expected);
assert.equal(reverseString(cases.strings.reverse.input), cases.strings.reverse.expected);
assert.equal(isValidEmail(cases.strings.validEmail.input), cases.strings.validEmail.expected);
assert.equal(isValidEmail(cases.strings.invalidEmail.input), cases.strings.invalidEmail.expected);
assert.equal(normalizeWhitespace(cases.strings.normalizeWhitespace.input), cases.strings.normalizeWhitespace.expected);
assert.equal(toTitleCase(cases.strings.titleCase.input), cases.strings.titleCase.expected);

assert.equal(clamp(...cases.numbers.clampLow.input), cases.numbers.clampLow.expected);
assert.equal(clamp(...cases.numbers.clampHigh.input), cases.numbers.clampHigh.expected);
assert.equal(clamp(...cases.numbers.clampBoundary.input), cases.numbers.clampBoundary.expected);
assert.equal(isNumeric(cases.numbers.numeric.input), cases.numbers.numeric.expected);
assert.equal(isNumeric(cases.numbers.nonNumeric.input), cases.numbers.nonNumeric.expected);
assert.equal(minValue(cases.numbers.min.input), cases.numbers.min.expected);
assert.equal(maxValue(cases.numbers.max.input), cases.numbers.max.expected);

for (const { year, expected } of cases.dates.leapYears) assert.equal(isLeapYear(year), expected, String(year));
assert.equal(isLeapYear(2024.5), false);
assert.equal(isLeapYear(Number.NaN), false);
assert.ok(parseDate(cases.dates.valid.input));
assert.equal(parseDate(cases.dates.invalid.input), undefined);
assert.equal(daysBetween(cases.dates.daysBetween.start, cases.dates.daysBetween.end), cases.dates.daysBetween.expected);
assert.ok(parseDate(cases.dates.localDateTime.input));
assert.equal(parseDate("2024-03-01T00:30:00+01:00").toISOString(), "2024-02-29T23:30:00.000Z");
assert.equal(parseDate("2023-12-31T23:30:00-02:00").toISOString(), "2024-01-01T01:30:00.000Z");
assert.equal(daysBetween("2024-02-28", "2024-03-01"), 2);
assert.equal(daysBetween("2023-02-28", "2023-03-01"), 1);
assert.equal(daysBetween("2024-01-01T01:00:00+02:00", "2023-12-31T23:00:00Z"), 0);
assert.equal(parseDate("2024-02-29T23:59:59Z").toISOString(), "2024-02-29T23:59:59.000Z");
assert.equal(daysBetween("2024-02-29", "2024-03-01"), 1);
assert.equal(daysBetween("2023-12-31", "2024-01-01"), 1);
assert.equal(parseDate("2024-12-31T23:30:00-02:00").toISOString(), "2025-01-01T01:30:00.000Z");
assert.equal(parseDate("not-a-date"), undefined);
for (const { start, end, expected } of cases.dates.calendarDaysBetween) {
  assert.equal(calendarDaysBetween(start, end), expected);
}
for (const invalid of cases.dates.invalidCalendarDates) {
  assert.equal(calendarDaysBetween(invalid, "2024-01-01"), undefined);
  assert.equal(calendarDaysBetween("2024-01-01", invalid), undefined);
}

// Validation: Canonical fixture cases
assert.equal(isNonEmpty(cases.validation.nonEmpty.input), cases.validation.nonEmpty.expected);
assert.equal(isNonEmpty(cases.validation.empty.input), cases.validation.empty.expected);
assert.equal(isEmail(cases.validation.validEmail.input), cases.validation.validEmail.expected);
assert.equal(isEmail(cases.validation.invalidEmail.input), cases.validation.invalidEmail.expected);
assert.equal(isWithinRange(...cases.validation.rangeLowBoundary.input), cases.validation.rangeLowBoundary.expected);
assert.equal(isWithinRange(...cases.validation.rangeHighBoundary.input), cases.validation.rangeHighBoundary.expected);
assert.equal(isWithinRange(...cases.validation.rangeOutside.input), cases.validation.rangeOutside.expected);

// Validation: isNonEmpty non-coercion & boundary tests
assert.equal(isNonEmpty(""), false);
assert.equal(isNonEmpty("   "), false);
assert.equal(isNonEmpty(" \t\n\r "), false);
assert.equal(isNonEmpty(null), false);
assert.equal(isNonEmpty(undefined), false);
assert.equal(isNonEmpty(0), false);
assert.equal(isNonEmpty(123), false);
assert.equal(isNonEmpty(true), false);
assert.equal(isNonEmpty(false), false);
assert.equal(isNonEmpty([]), false);
assert.equal(isNonEmpty({}), false);
assert.equal(isNonEmpty("valid"), true);
assert.equal(isNonEmpty("  valid  "), true);

// Validation: isEmail non-coercion & boundary tests
assert.equal(isEmail(""), false);
assert.equal(isEmail("   "), false);
assert.equal(isEmail(null), false);
assert.equal(isEmail(undefined), false);
assert.equal(isEmail(123), false);
assert.equal(isEmail(true), false);
assert.equal(isEmail({ email: "user@example.com" }), false);
assert.equal(isEmail("user@"), false);
assert.equal(isEmail("@example.com"), false);
assert.equal(isEmail("user@example"), false);
assert.equal(isEmail("user@example."), false);
assert.equal(isEmail("user@@example.com"), false);
assert.equal(isEmail("user.name+tag@sub.domain.org"), true);

// Validation: isWithinRange non-coercion & boundary tests
assert.equal(isWithinRange(0, 0, 10), true);
assert.equal(isWithinRange(10, 0, 10), true);
assert.equal(isWithinRange(5, 0, 10), true);
assert.equal(isWithinRange(-5, -10, 0), true);
assert.equal(isWithinRange(2.5, 0, 5), true);
assert.equal(isWithinRange(11, 0, 10), false);
assert.equal(isWithinRange(-1, 0, 10), false);
// Non-coercion checks: strings, booleans, null, undefined, NaN, Infinity
assert.equal(isWithinRange("5", 0, 10), false);
assert.equal(isWithinRange("0", 0, 10), false);
assert.equal(isWithinRange(true, 0, 10), false);
assert.equal(isWithinRange(false, 0, 10), false);
assert.equal(isWithinRange(null, 0, 10), false);
assert.equal(isWithinRange(undefined, 0, 10), false);
assert.equal(isWithinRange(NaN, 0, 10), false);
assert.equal(isWithinRange(Infinity, 0, 10), false);
assert.equal(isWithinRange(-Infinity, 0, 10), false);
