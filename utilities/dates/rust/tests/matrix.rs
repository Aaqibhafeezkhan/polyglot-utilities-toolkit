use dates_utils::{days_between, is_leap_year, parse_date};

#[test]
fn cross_language_matrix() {
    assert_eq!(parse_date("2026-01-01T00:00:00Z"), Some((2026, 1, 1)));
    assert_eq!(parse_date("not-a-date"), None);
    assert_eq!(days_between("2026-01-01T00:00:00Z", "2026-01-03T00:00:00Z"), Some(2));
    assert_eq!(parse_date("2026-01-01T00:00:00"), Some((2026, 1, 1)));
}

#[test]
fn gregorian_leap_years() {
    for (year, expected) in [(1900, false), (2000, true), (2024, true), (2100, false), (1, false), (0, false), (10000, false)] {
        assert_eq!(is_leap_year(year), expected, "year {year}");
    }
}
