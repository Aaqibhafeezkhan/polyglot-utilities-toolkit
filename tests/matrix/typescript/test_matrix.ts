import assert from "node:assert/strict";
import fs from "node:fs";
import { unique, sum, average, groupBy } from "../../../utilities/collections/typescript/collectionUtils";
import { isEmpty, isBlank, capitalize, reverseString, isValidEmail, normalizeWhitespace, toTitleCase } from "../../../utilities/strings/typescript/stringUtils";
import { clamp, isNumeric, minValue, maxValue } from "../../../utilities/numbers/typescript/basicUtils";
import { isLeapYear } from "../../../utilities/dates/typescript/DateService";

const cases = JSON.parse(fs.readFileSync(new URL("../fixtures/core-utility-cases.json", import.meta.url), "utf8"));

assert.deepEqual(unique(cases.collections.unique.input), cases.collections.unique.expected);
assert.equal(sum(cases.collections.sum.input), cases.collections.sum.expected);
assert.equal(average(cases.collections.average.input), cases.collections.average.expected);
assert.equal(average(cases.collections.emptyAverage.input), cases.collections.emptyAverage.expected);
assert.deepEqual(groupBy([{ group: "a", value: 1 }, { group: "b", value: 2 }, { group: "a", value: 3 }], "group"), {
  a: [{ group: "a", value: 1 }, { group: "a", value: 3 }],
  b: [{ group: "b", value: 2 }]
});

for (const { year, expected } of cases.dates.leapYears) assert.equal(isLeapYear(year), expected, String(year));
assert.equal(isLeapYear(2024.5), false);
assert.equal(isLeapYear(Number.NaN), false);

assert.equal(isEmpty(""), true);
for (const name of ["isBlank", "isBlankEmpty", "isBlankNull", "isBlankUnicode", "isNotBlank", "isBlankNonString"] as const) {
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
