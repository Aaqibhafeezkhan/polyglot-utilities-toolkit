# Getting Started

This repository is organized by capability first and language second. You can work with one ecosystem without installing the others.

## 1. Clone and inspect

Clone the repository, then inspect the capability directories under `utilities/`.

For example, the collections capability contains language-specific implementations under:

`utilities/collections/<language>/`

The same pattern applies to strings, numbers, dates, and validation.

## Verification quick reference

Run the check for the capability and language you changed. The working directory is shown explicitly; the links open the detailed instructions or the native matrix procedure.

| Language | Working directory | Verification | Instructions |
| --- | --- | --- | --- |
| TypeScript | Repository root | `npm run test:typescript` (after `npm install`) | [TypeScript](#typescript) |
| JavaScript | Repository root | `node --experimental-default-type=module tests/matrix/javascript/test_matrix.mjs` | [JavaScript](#javascript) |
| Python | Repository root | `python -m unittest discover -s tests/matrix/python -p "test_*.py"` | [Python](#python) |
| Java | `utilities/<capability>/java/` | `mvn test` | [Java](#java) |
| Go | `utilities/<capability>/go/` | `go test ./...` | [Go](#go) |
| Rust | `utilities/<capability>/rust/` | `cargo test` | [Rust](#rust) |
| C# | `utilities/<capability>/csharp/` | `dotnet test` | [C#](#c) |
| Kotlin | `utilities/<capability>/kotlin/` | `gradle test` | [Kotlin](#kotlin) |
| C++ | Repository root | Compile the available C++ utility sources with `tests/matrix/cpp/matrix_test.cpp`, then run the executable. | [C++ matrix instructions](../tests/matrix/README.md#manual-commands) |

Java, Go, Rust, C#, and Kotlin capabilities are independent projects. Replace `<capability>` with the capability directory you changed. For full compatibility-matrix procedures and coverage notes, see the [cross-language test matrix](cross-language-test-matrix.md).

## 2. Choose one language

### TypeScript

Requirements: Node.js and npm.

Representative module:

`utilities/collections/typescript/collectionUtils.ts`

From the repository root, install dependencies once and run the core compatibility runner:

```text
npm install
npm run test:typescript
```

This runner covers the TypeScript collections, strings, and numbers contracts. The [cross-language matrix guide](cross-language-test-matrix.md#typescript-core-verification) describes its scope.

### JavaScript

Requirements: Node.js.

Representative module:

`utilities/collections/javascript/collection_utils.js`

Run the repository's compatibility runner with:

```text
node --experimental-default-type=module tests/matrix/javascript/test_matrix.mjs
```

### Python

Requirements: Python 3.

Representative module:

`utilities/collections/python/collection_utils.py`

Run the compatibility runner with:

```text
python -m unittest discover -s tests/matrix/python -p "test_*.py"
```

### Java

Requirements: JDK 17 and Maven.

Each Java capability is an independent Maven project. For example:

`utilities/collections/java/`

Build or test from that capability directory with Maven:

```text
mvn test
```

The cross-language matrix uses a small native Java assertion runner; see [docs/cross-language-test-matrix.md](cross-language-test-matrix.md).

### Go

Requirements: Go.

Each Go capability is an independent module. For example:

`utilities/collections/go/`

Run:

```text
go test ./...
```

### Rust

Requirements: Rust and Cargo.

Each Rust capability is an independent Cargo package. For example:

`utilities/collections/rust/`

Run:

```text
cargo test
```

### C#

Requirements: .NET 8 SDK.

Each C# capability is an independent .NET project. For example:

`utilities/collections/csharp/`

Run:

```text
dotnet test
```

The repository also provides a cross-language C# runner at `tests/matrix/csharp/`.

### Kotlin

Requirements: JDK and Gradle.

Each Kotlin capability is an independent JVM project using Gradle Kotlin DSL. For example:

`utilities/collections/kotlin/`

Run:

```text
gradle test
```

The repository also provides a matrix runner at `tests/matrix/kotlin/`.

### C++

Requirements: a C++17 compiler.

C++ currently provides partial capability coverage. The available behavior is covered by the dedicated matrix runner described in [tests/matrix/README.md](../tests/matrix/README.md).

## 3. Compare equivalent behavior

The cross-language contract is about observable behavior rather than identical function signatures.

For example, collection uniqueness preserves first-occurrence order, while the function name, parameter types, and package conventions remain idiomatic to each language.

See [examples/README.md](../examples/README.md) for a side-by-side example.

## 4. Run the compatibility matrix

The canonical fixture is:

`tests/matrix/fixtures/core-utility-cases.json`

The manual runners are documented in [docs/cross-language-test-matrix.md](cross-language-test-matrix.md). No language invokes another language's implementation.

## 5. Extend the toolkit

For an existing capability:

1. Pick the narrowest capability directory.
2. Add the implementation beneath the language directory.
3. Follow the shared behavioral contract.
4. Add tests for the relevant edge cases.
5. Add or update a capability example when useful.
6. Update documentation only where behavior, setup, or contributor workflow changed.

For a new language, add it beneath existing capability directories rather than creating a new top-level language directory.

For a new capability, document its boundary in [docs/utility-taxonomy.md](utility-taxonomy.md) before adding implementations.

## Troubleshooting manual verification

The repository keeps verification manual. Start with the command documented for the language and capability you changed; you do not need to install every toolchain.

- **A command cannot find a file or project.** Check that your working directory is the repository root before running a matrix command. Commands such as `mvn test`, `go test ./...`, and `cargo test` run from the relevant capability directory, not from an unrelated directory.
- **A runtime or compiler command is not found.** Install the runtime listed for that language in [Choose one language](#2-choose-one-language), then open a new terminal and confirm its version before retrying.
- **A build tool reports that it cannot find a project.** Check the language section for the expected project path. Java, Go, Rust, C#, and Kotlin capabilities are independent projects; run their tool from the directory containing that project's build file.
- **A matrix command fails while a single capability test passes.** Check the matrix runner instructions and the canonical cases in [the matrix guide](cross-language-test-matrix.md). A native runner may intentionally cover more than one capability.
- **A result differs between languages.** Compare the observable behavior with [the cross-language contract](cross-language-contracts.md). Record an intentional semantic difference there rather than changing one implementation to imitate another language's API.

For language-specific requirements and exact commands, return to the relevant section above. Avoid changing a command or installing an additional toolchain until you have confirmed which project the issue asks you to verify.

## Manual project policy

The repository has one GitHub Pages workflow at `.github/workflows/deploy.yml`. It is manual-only: open **Actions → Deploy GitHub Pages → Run workflow**, select `main`, and start it. The workflow publishes the existing `site/` directory; pushes, pull requests, schedules, and releases do not deploy the site. Build and test commands for the language implementations remain manual and separate from publishing.
