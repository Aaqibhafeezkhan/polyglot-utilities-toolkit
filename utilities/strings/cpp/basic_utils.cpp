#include <algorithm>
#include <cctype>
#include <string>
#include <vector>

// Note: capitalize performs byte-level ASCII case conversion. Non-ASCII
// UTF-8 characters are passed through without Unicode case mapping.
bool isEmpty(const std::string& value) {
    return value.empty();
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
