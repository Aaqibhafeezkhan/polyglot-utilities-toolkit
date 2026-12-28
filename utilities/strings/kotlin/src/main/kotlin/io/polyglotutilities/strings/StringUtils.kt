package io.polyglotutilities.strings

import java.util.Locale

object StringUtils {
    private val emailPattern = Regex("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")
    // Unicode White_Space characters (U+0009-U+000D, U+0020, U+0085, U+00A0,
    // U+1680, U+2000-U+200A, U+2028, U+2029, U+202F, U+205F, U+3000).
    private val blankPattern = Regex(
        "^[\\x09-\\x0D\\x20\\x{0085}\\x{00A0}\\x{1680}\\x{2000}-\\x{200A}\\x{2028}\\x{2029}\\x{202F}\\x{205F}\\x{3000}]*$"
    )

    fun isEmpty(value: String?): Boolean = value.isNullOrEmpty()

    fun isBlank(value: String?): Boolean = value == null || blankPattern.matches(value)

    fun capitalize(value: String?): String? {
        if (value.isNullOrEmpty()) {
            return value
        }

        val first = value.codePointAt(0)
        val firstString = String(Character.toChars(first)).uppercase(Locale.ROOT)
        return firstString + value.substring(Character.charCount(first))
    }

    fun reverseString(value: String?): String? {
        if (value == null) {
            return null
        }

        val codePoints = value.codePoints().toArray()
        val builder = StringBuilder(value.length)
        for (index in codePoints.indices.reversed()) {
            builder.appendCodePoint(codePoints[index])
        }
        return builder.toString()
    }

    fun isValidEmail(value: String?): Boolean =
        value != null && emailPattern.matches(value)

    fun normalizeWhitespace(value: String?): String? =
        value?.trim()?.replace(Regex("\\s+"), " ")

    fun toTitleCase(value: String?): String? {
        if (value == null) {
            return null
        }

        val normalized = normalizeWhitespace(value)!!.lowercase(Locale.ROOT)
        val words = normalized.split(' ')
        return words.joinToString(" ") { word ->
            if (word.isEmpty()) word
            else word.substring(0, 1).uppercase(Locale.ROOT) + word.substring(1)
        }
    }
}
