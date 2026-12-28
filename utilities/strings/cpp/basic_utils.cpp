#include <algorithm>
#include <cctype>
#include <string>
#include <vector>

// Note: capitalize performs byte-level ASCII case conversion. Non-ASCII
// UTF-8 characters are passed through without Unicode case mapping.
bool isEmpty(const std::string& value) {
    return value.empty();
}

namespace {
// Unicode White_Space characters (U+0009-U+000D, U+0020, U+0085, U+00A0,
// U+1680, U+2000-U+200A, U+2028, U+2029, U+202F, U+205F, U+3000).
bool isUnicodeWhitespace(unsigned int codePoint) {
    return (codePoint >= 0x0009 && codePoint <= 0x000D) || codePoint == 0x0020 ||
           codePoint == 0x0085 || codePoint == 0x00A0 || codePoint == 0x1680 ||
           (codePoint >= 0x2000 && codePoint <= 0x200A) || codePoint == 0x2028 ||
           codePoint == 0x2029 || codePoint == 0x202F || codePoint == 0x205F ||
           codePoint == 0x3000;
}
}  // namespace

// isBlank reports whether value is empty or contains only Unicode White_Space
// characters decoded from UTF-8. Malformed UTF-8 is not blank.
bool isBlank(const std::string& value) {
    for (std::size_t index = 0; index < value.size();) {
        const unsigned char lead = static_cast<unsigned char>(value[index]);
        unsigned int codePoint = 0;
        std::size_t length = 0;
        if (lead < 0x80) {
            codePoint = lead;
            length = 1;
        } else if ((lead & 0xE0) == 0xC0) {
            codePoint = lead & 0x1F;
            length = 2;
        } else if ((lead & 0xF0) == 0xE0) {
            codePoint = lead & 0x0F;
            length = 3;
        } else if ((lead & 0xF8) == 0xF0) {
            codePoint = lead & 0x07;
            length = 4;
        } else {
            return false;
        }
        if (index + length > value.size()) return false;
        for (std::size_t offset = 1; offset < length; ++offset) {
            const unsigned char continuation = static_cast<unsigned char>(value[index + offset]);
            if ((continuation & 0xC0) != 0x80) return false;
            codePoint = (codePoint << 6) | (continuation & 0x3F);
        }
        // Reject overlong encodings and code points outside Unicode's range.
        if ((length == 2 && codePoint < 0x80) || (length == 3 && codePoint < 0x800) ||
            (length == 4 && codePoint < 0x10000) || codePoint > 0x10FFFF) {
            return false;
        }
        if (!isUnicodeWhitespace(codePoint)) return false;
        index += length;
    }
    return true;
}

std::string capitalize(const std::string& value) {
    if (value.empty()) return value;
    std::string result = value;
    result[0] = static_cast<char>(std::toupper(static_cast<unsigned char>(result[0])));
    return result;
}

std::string reverseString(const std::string& value) {
    std::vector<std::string> codePoints;
    for (std::size_t index = 0; index < value.size();) {
        const unsigned char lead = static_cast<unsigned char>(value[index]);
        std::size_t length = 1;
        if ((lead & 0xE0) == 0xC0) length = 2;
        else if ((lead & 0xF0) == 0xE0) length = 3;
        else if ((lead & 0xF8) == 0xF0) length = 4;

        if (index + length > value.size()) length = 1;
        for (std::size_t offset = 1; offset < length; ++offset) {
            const unsigned char continuation = static_cast<unsigned char>(value[index + offset]);
            if ((continuation & 0xC0) != 0x80) {
                length = 1;
                break;
            }
        }

        codePoints.emplace_back(value.substr(index, length));
        index += length;
    }

    std::reverse(codePoints.begin(), codePoints.end());
    std::string result;
    for (const auto& codePoint : codePoints) result += codePoint;
    return result;
}
