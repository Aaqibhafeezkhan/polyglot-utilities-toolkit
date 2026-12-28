# Cross-Language Test Matrix

The matrix is the manual compatibility suite for the repository's equivalent core utilities.

## Canonical cases

`tests/matrix/fixtures/core-utility-cases.json` is the shared JSON reference for representative inputs and expected semantic results across collections, strings, numbers, dates, and validation.

Each top-level property names a capability, such as `collections` or `dates`. The next property names a case within that capability, such as `unique`, `emptyAverage`, or `daysBetween`. Most cases contain an `input` and an `expected` value. Some operations need named inputs instead: the `daysBetween` case uses `start`, `end`, and `expected`; date-validity cases use `input` and `expectedValid`.

For example, this existing case shape defines a normal input and its expected result:

```json
{
  "collections": {
    "unique": {
      "input": [3, 1, 3, 2, 1],
      "expected": [3, 1, 2]
    }
  }
}
```

When adding a shared behavior, use a descriptive case name and keep the data language-neutral. Prefer JSON-compatible values: strings, numbers, booleans, null, arrays, and objects. Do not put language-specific class instances or executable snippets in the fixture.

Native runners may load the JSON fixture directly or express the same case in their language's assertion harness. When a runner mirrors a case in source code, update the fixture and that assertion together. Keep any language-specific representation differences in the native runner, and explain meaningful behavioral differences in `docs/cross-language-contracts.md`.

The fixture covers:

- valid inputs
- invalid and malformed inputs
- empty collections and empty strings
- Unicode string reversal
- blank-string detection for empty, whitespace-only and non-string inputs
- inclusive numeric boundaries
- explicit-offset and local date-time parsing
- validation boundaries
- non-coercing numeric and validation behavior

## Strict parity languages

The strict matrix covers JavaScript, Python, Java, Go, Rust, C#, Kotlin, and TypeScript for the core collections, strings, and numbers capabilities.

These languages expose equivalent core capabilities across the covered domains.

C++ remains a partial-capability implementation and is tested separately for the behavior it currently exposes. Existing TypeScript date and validation implementations remain outside the core parity runner because they use different APIs and framework-oriented boundaries.

## Expected semantics

- Collection uniqueness preserves first occurrence order.
- Collection sums and averages use numeric values; empty average returns zero.
- String reversal is Unicode-aware where the language provides scalar/code-point iteration.
- Email checks implement the repository's documented email-shape contract.
- Whitespace normalization collapses runs of whitespace and trims the result.
- Blank-string checks treat null/empty and Unicode `White_Space`-only strings as blank and do not coerce non-string values.
- Clamp includes both boundaries.
- Numeric parsing does not coerce malformed input.
- Minimum and maximum return the language's absence representation for empty input where supported.
- Dates accept explicit-offset ISO values and interpret local date-time values as UTC.
- JavaScript and Python use the `calendarDaysBetween` cases to compare written dates and check each `invalidCalendarDates` value in both argument positions.
- Invalid dates are rejected without throwing from the public date helper where the existing contract specifies nullable or optional results.
- Validation range checks are inclusive.
- Validation does not coerce input.

## Manual commands

From the repository root:

### TypeScript

npm install
npm run test:typescript

### Python

python -m unittest discover -s tests/matrix/python -p "test_*.py"

### JavaScript

node --experimental-default-type=module tests/matrix/javascript/test_matrix.mjs

### Java

Compile the five capability sources and tests/matrix/java/MatrixTest.java with javac, then run MatrixTest with java.

### Go

Run go test in each Go capability directory:
- utilities/collections/go
- utilities/strings/go
- utilities/numbers/go
- utilities/dates/go
- utilities/validation/go

### Rust

Run cargo test in each Rust capability directory:
- utilities/collections/rust
- utilities/strings/rust
- utilities/numbers/rust
- utilities/dates/rust
- utilities/validation/rust

### C#

dotnet run --project tests/matrix/csharp

### Kotlin

gradle -p tests/matrix/kotlin run

### C++

Compile the available C++ utility sources together with tests/matrix/cpp/matrix_test.cpp using a C++17 compiler, then run the executable.

## Verification rule

Phase verification is complete only when every strict-parity runner passes and the C++ partial-capability regression runner passes.

No GitHub Actions are required; validation remains manual by project design.
