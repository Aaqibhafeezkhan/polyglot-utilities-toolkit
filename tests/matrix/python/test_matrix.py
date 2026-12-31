import importlib.util
import json
import pathlib
import unittest
from datetime import timedelta, timezone

ROOT = pathlib.Path(__file__).resolve().parents[3]

def load_module(path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

cases = json.loads((ROOT / "tests/matrix/fixtures/core-utility-cases.json").read_text(encoding="utf-8"))
collections = load_module(ROOT / "utilities/collections/python/collection_utils.py")
strings = load_module(ROOT / "utilities/strings/python/string_utils.py")
numbers = load_module(ROOT / "utilities/numbers/python/basic_utils.py")
dates = load_module(ROOT / "utilities/dates/python/basic_utils.py")
validation = load_module(ROOT / "utilities/validation/python/basic_utils.py")

class CrossLanguageMatrixTest(unittest.TestCase):
    def test_collections(self):
        c = cases["collections"]
        self.assertEqual(collections.unique(c["unique"]["input"]), c["unique"]["expected"])
        self.assertEqual(collections.sum_values(c["sum"]["input"]), c["sum"]["expected"])
        self.assertEqual(collections.average(c["average"]["input"]), c["average"]["expected"])
        self.assertEqual(collections.average(c["emptyAverage"]["input"]), c["emptyAverage"]["expected"])

    def test_strings(self):
        s = cases["strings"]
        self.assertEqual(strings.capitalize(s["capitalize"]["input"]), s["capitalize"]["expected"])
        self.assertEqual(strings.reverse_string(s["reverse"]["input"]), s["reverse"]["expected"])
        self.assertEqual(strings.is_valid_email(s["validEmail"]["input"]), s["validEmail"]["expected"])
        self.assertEqual(strings.is_valid_email(s["invalidEmail"]["input"]), s["invalidEmail"]["expected"])
        self.assertEqual(strings.normalize_whitespace(s["normalizeWhitespace"]["input"]), s["normalizeWhitespace"]["expected"])
        self.assertEqual(strings.to_title_case(s["titleCase"]["input"]), s["titleCase"]["expected"])
        for name in ("isBlank", "isBlankEmpty", "isBlankNull", "isBlankUnicode", "isNotBlank", "isBlankNonString"):
            self.assertEqual(strings.is_blank(s[name]["input"]), s[name]["expected"], name)

    def test_strings_is_blank_edges(self):
        whitespace = [0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x20, 0x85, 0xA0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008, 0x2009, 0x200A, 0x2028, 0x2029, 0x202F, 0x205F, 0x3000]
        for code_point in whitespace:
            self.assertTrue(strings.is_blank(chr(code_point)), hex(code_point))
        self.assertTrue(strings.is_blank("".join(chr(code_point) for code_point in whitespace)))
        self.assertFalse(strings.is_blank("\ufeff"))
        self.assertFalse(strings.is_blank("\x1c"))
        self.assertFalse(strings.is_blank(" \u00a0\ttext\n"))
        for value in (0, False, b" ", [], {}):
            self.assertFalse(strings.is_blank(value), repr(value))

    def test_numbers(self):
        n = cases["numbers"]
        self.assertEqual(numbers.clamp(*n["clampLow"]["input"]), n["clampLow"]["expected"])
        self.assertEqual(numbers.clamp(*n["clampHigh"]["input"]), n["clampHigh"]["expected"])
        self.assertEqual(numbers.clamp(*n["clampBoundary"]["input"]), n["clampBoundary"]["expected"])
        self.assertEqual(numbers.is_numeric(n["numeric"]["input"]), n["numeric"]["expected"])
        self.assertEqual(numbers.is_numeric(n["nonNumeric"]["input"]), n["nonNumeric"]["expected"])
        self.assertEqual(numbers.min_value(n["min"]["input"]), n["min"]["expected"])
        self.assertEqual(numbers.max_value(n["max"]["input"]), n["max"]["expected"])

    def test_leap_years(self):
        for case in cases["dates"]["leapYears"]:
            with self.subTest(year=case["year"]):
                self.assertEqual(dates.is_leap_year(case["year"]), case["expected"])
        for invalid in (True, False, 2024.0, "2024", None):
            with self.subTest(invalid=invalid):
                self.assertFalse(dates.is_leap_year(invalid))

    def test_dates(self):
        d = cases["dates"]
        self.assertIsNotNone(dates.parse_date(d["valid"]["input"]))
        self.assertIsNone(dates.parse_date(d["invalid"]["input"]))
        self.assertEqual(dates.days_between(d["daysBetween"]["start"], d["daysBetween"]["end"]), d["daysBetween"]["expected"])
        self.assertIsNotNone(dates.parse_date(d["localDateTime"]["input"]))

    def test_calendar_days_between(self):
        for case in cases["dates"]["calendarDaysBetween"]:
            with self.subTest(case=case):
                self.assertEqual(dates.calendar_days_between(case["start"], case["end"]), case["expected"])
        for invalid in cases["dates"]["invalidCalendarDates"]:
            with self.subTest(invalid=invalid):
                self.assertIsNone(dates.calendar_days_between(invalid, "2024-01-01"))
                self.assertIsNone(dates.calendar_days_between("2024-01-01", invalid))

    def test_python_dates_preserve_explicit_offsets(self):
        positive = dates.parse_date("2026-10-26T12:00:00+05:30")
        negative = dates.parse_date("2026-10-26T12:00:00-04:00")
        utc = dates.parse_date("2026-10-26T12:00:00Z")

        self.assertEqual(positive.utcoffset(), timedelta(hours=5, minutes=30))
        self.assertEqual(positive.astimezone(timezone.utc).isoformat(), "2026-10-26T06:30:00+00:00")
        self.assertEqual(negative.utcoffset(), timedelta(hours=-4))
        self.assertEqual(negative.astimezone(timezone.utc).isoformat(), "2026-10-26T16:00:00+00:00")
        self.assertEqual(utc.utcoffset(), timedelta(0))

    def test_validation(self):
        v = cases["validation"]
        self.assertEqual(validation.is_non_empty(v["nonEmpty"]["input"]), v["nonEmpty"]["expected"])
        self.assertEqual(validation.is_non_empty(v["empty"]["input"]), v["empty"]["expected"])
        self.assertEqual(validation.is_email(v["validEmail"]["input"]), v["validEmail"]["expected"])
        self.assertEqual(validation.is_email(v["invalidEmail"]["input"]), v["invalidEmail"]["expected"])
        self.assertEqual(validation.is_within_range(*v["rangeLowBoundary"]["input"]), v["rangeLowBoundary"]["expected"])
        self.assertEqual(validation.is_within_range(*v["rangeHighBoundary"]["input"]), v["rangeHighBoundary"]["expected"])
        self.assertEqual(validation.is_within_range(*v["rangeOutside"]["input"]), v["rangeOutside"]["expected"])

        # Extended regression coverage: is_non_empty
        self.assertFalse(validation.is_non_empty(""))
        self.assertFalse(validation.is_non_empty("   \t\n  "))
        self.assertFalse(validation.is_non_empty(None))
        self.assertFalse(validation.is_non_empty(0))
        self.assertFalse(validation.is_non_empty([]))
        self.assertTrue(validation.is_non_empty("a"))
        self.assertTrue(validation.is_non_empty("  valid text  "))

        # Extended regression coverage: is_email
        self.assertFalse(validation.is_email(""))
        self.assertFalse(validation.is_email(None))
        self.assertFalse(validation.is_email(123))
        self.assertFalse(validation.is_email("plainaddress"))
        self.assertFalse(validation.is_email("@missingusername.com"))
        self.assertFalse(validation.is_email("username@.com"))
        self.assertFalse(validation.is_email("username@domain."))
        self.assertFalse(validation.is_email("user@domain@domain.com"))
        self.assertTrue(validation.is_email("test.user@sub.domain.org"))

        # Extended regression coverage: is_within_range
        self.assertTrue(validation.is_within_range(0, 0, 10))
        self.assertTrue(validation.is_within_range(10, 0, 10))
        self.assertTrue(validation.is_within_range(5.5, 0.0, 10.0))
        self.assertTrue(validation.is_within_range(-5, -10, 0))
        self.assertTrue(validation.is_within_range(7, 7, 7))
        self.assertFalse(validation.is_within_range(-0.1, 0, 10))
        self.assertFalse(validation.is_within_range(10.1, 0, 10))
        # Non-coercing behavior
        self.assertFalse(validation.is_within_range("5", 0, 10))
        self.assertFalse(validation.is_within_range(True, 0, 10))
        self.assertFalse(validation.is_within_range(False, 0, 10))
        self.assertFalse(validation.is_within_range(None, 0, 10))

if __name__ == "__main__":
    unittest.main()
