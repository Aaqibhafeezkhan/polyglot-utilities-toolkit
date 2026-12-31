package dates

import "testing"

func TestIsLeapYear(t *testing.T) {
	cases := []struct { year int; expected bool }{
		{1900, false}, {2000, true}, {2024, true}, {2100, false},
		{1, false}, {0, false}, {10000, false},
	}
	for _, test := range cases {
		if got := IsLeapYear(test.year); got != test.expected {
			t.Errorf("IsLeapYear(%d) = %v, want %v", test.year, got, test.expected)
		}
	}
}

func TestCrossLanguageMatrix(t *testing.T) {
    if value, err := ParseDate("2026-01-01T00:00:00Z"); err != nil || value == nil { t.Fatal(value, err) }
    if value, err := ParseDate("not-a-date"); err == nil || value != nil { t.Fatal(value, err) }
    if got, err := DaysBetween("2026-01-01T00:00:00Z", "2026-01-03T00:00:00Z"); err != nil || got == nil || *got != 2 { t.Fatal(got, err) }
    if value, err := ParseDate("2026-01-01 00:00:00"); err != nil || value == nil { t.Fatal(value, err) }
}
