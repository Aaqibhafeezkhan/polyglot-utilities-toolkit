import re
from datetime import datetime, timezone


def parse_date(value):
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        normalized = value.strip().replace("Z", "+00:00")
        parsed = datetime.fromisoformat(normalized)
        return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def days_between(start, end):
    start_date = parse_date(start)
    end_date = parse_date(end)
    if start_date is None or end_date is None:
        return None
    return round((end_date - start_date).total_seconds() / 86400)


_CALENDAR_INPUT = re.compile(
    r"\d{4}-\d{2}-\d{2}"
    r"(?:[T ](?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?"
    r"(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?)?",
    re.ASCII,
)


def calendar_days_between(start, end):
    """Signed distance between the written dates, before any offset conversion."""
    for value in (start, end):
        if not isinstance(value, str) or not _CALENDAR_INPUT.fullmatch(value.strip()):
            return None
    first = parse_date(start.strip()[:10])
    last = parse_date(end.strip()[:10])
    if first is None or last is None:
        return None
    return (last.date() - first.date()).days


def is_leap_year(year):
    """Return whether an integer year in 1..9999 is Gregorian leap year."""
    if isinstance(year, bool) or not isinstance(year, int) or not 1 <= year <= 9999:
        return False
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
