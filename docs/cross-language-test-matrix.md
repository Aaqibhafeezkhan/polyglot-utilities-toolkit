# Cross-Language Test Matrix

Phase 10 establishes a repeatable compatibility suite for equivalent core utilities.

## Matrix coverage

| Capability | TypeScript | JavaScript | Python | Java | Go | Rust | C# | Kotlin | C++ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Collections | strict | strict | strict | strict | strict | strict | strict | strict | partial |
| Strings | strict | strict | strict | strict | strict | strict | strict | strict | partial |
| Numbers | strict | strict | strict | strict | strict | strict | strict | strict | partial |
| Dates | not in core runner | strict | strict | strict | strict | strict | strict | strict | not implemented |
| Calendar-day distance | not in core runner | strict | strict | not implemented | not implemented | not implemented | not implemented | not implemented | not implemented |
| Validation | not in core runner | strict | strict | strict | strict | strict | strict | strict | not implemented |

Strict means the implementation exposes the capability required by the common matrix. Partial means only the utility surface currently present in that language is regression-tested.

## Understanding strict and partial coverage

A **strict** entry means the language implements the capability covered by the shared contract and has regression coverage for the required behavior. A **partial** entry means the language exposes only part of that capability; its tests cover the implementation that exists, not the full cross-language contract. **Not implemented** means there is no supported implementation in that cell. These statuses describe verified repository coverage, not a ranking of language quality.

To move a capability from partial toward strict:

1. Read the relevant section of `docs/cross-language-contracts.md` and confirm the expected observable behavior.
2. Inspect the language's existing module and native test harness. Add only the missing API surface needed to meet the contract.
3. Add normal, empty, invalid, and boundary cases to the language's native tests.
4. Add or update the matching canonical case in `tests/matrix/fixtures/core-utility-cases.json` when it represents shared behavior.
5. Record a genuine language-specific semantic difference in the contract instead of silently weakening the expected behavior.
6. Run the language's manual verification command and update this table only after the implementation and tests have been checked.

Do not mark a cell strict merely because a function with a similar name exists. The required behavior and its regression evidence must both be present.

## Canonical fixture

The representative cases live in tests/matrix/fixtures/core-utility-cases.json.

The fixture covers:

- valid inputs
- invalid and malformed inputs
- empty collections and empty strings
- Unicode string reversal
- blank-string detection for empty, whitespace-only and non-string inputs
- inclusive numeric boundaries
- explicit-offset and local date-time parsing
- calendar-day distance across midnight, leap days, DST transitions and different offsets (JavaScript and Python)
- validation boundaries
- non-coercing numeric and validation behavior

The native runners encode these same cases using each language's idiomatic assertion mechanism.

## Language runners

- TypeScript: tsx
- Python: unittest
- JavaScript: Node assertions
- Java: javac/java assertion harness
- Go: go test
- Rust: cargo test
- C#: dotnet run test project
- Kotlin: Gradle application runner
- C++: C++17 assertion harness

No runner requires one language to invoke another language's code.

## Adding a language

A new implementation can join the matrix by:

1. Implementing the relevant capability under utilities/<capability>/<language>.
2. Adding a native runner that exercises the canonical cases.
3. Recording intentional semantic differences in docs/cross-language-contracts.md.
4. Adding the language to this matrix.
5. Running the existing manual verification commands before merge.

The test strategy intentionally avoids a shared runtime or cross-language execution dependency.

## TypeScript core verification

From the repository root:

npm install
npm run test:typescript

The TypeScript runner currently covers the strict collections, strings, and numbers contracts. Existing TypeScript date and validation implementations remain outside this core parity runner.
