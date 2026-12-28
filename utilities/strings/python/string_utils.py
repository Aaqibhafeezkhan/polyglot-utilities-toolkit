def is_empty(value):
    return value is None or value == ""


# Unicode White_Space characters (U+0009-U+000D, U+0020, U+0085, U+00A0,
# U+1680, U+2000-U+200A, U+2028, U+2029, U+202F, U+205F, U+3000).
_BLANK_CHARACTERS = (
    "\t\n\x0b\x0c\r \x85\xa0\u1680"
    "\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a"
    "\u2028\u2029\u202f\u205f\u3000"
)


def is_blank(value):
    """Return True for None, empty strings and whitespace-only strings.

    Only Unicode White_Space characters count as whitespace. Non-string
    values are not coerced and return False.
    """
    if value is None:
        return True
    if not isinstance(value, str):
        return False
    return value.strip(_BLANK_CHARACTERS) == ""


def capitalize(value):
    return value[:1].upper() + value[1:] if value else value


def reverse_string(value):
    return value[::-1]


def is_valid_email(value):
    import re
    return bool(re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", value))


def normalize_whitespace(value):
    return " ".join(value.split())


def to_title_case(value):
    return value.strip().title()
