# Examples

These examples show one utility concept across multiple implementations without forcing identical APIs.

## Collections: unique values

The shared behavior is: remove duplicates while preserving the first occurrence of each value.

### JavaScript

```javascript
import { unique } from "../../utilities/collections/javascript/collection_utils.js";

const values = [3, 1, 3, 2, 1];
console.log(unique(values));
```

Expected result:

```text
[3, 1, 2]
```

### Python

```python
from utilities.collections.python.collection_utils import unique

values = [3, 1, 3, 2, 1]
print(unique(values))
```

### Java

```java
import io.polyglotutilities.collections.CollectionUtils;
import java.util.List;

var values = List.of(3, 1, 3, 2, 1);
var result = CollectionUtils.unique(values);
System.out.println(result);
```

### Go

```go
package main

import (
    "fmt"
    collections "polyglot-utilities/collections"
)

func main() {
    values := []int{3, 1, 3, 2, 1}
    fmt.Println(collections.Unique(values))
}
```

### Rust

```rust
use polyglot_utilities_collections::unique;

fn main() {
    let values = vec![3, 1, 3, 2, 1];
    println!("{:?}", unique(&values));
}
```

### C#

```csharp
using PolyglotUtilities.Collections;

var values = new[] { 3, 1, 3, 2, 1 };
Console.WriteLine(string.Join(", ", CollectionUtils.Unique(values)));
```

### Kotlin

```kotlin
import io.polyglotutilities.collections.CollectionUtils

val values = listOf(3, 1, 3, 2, 1)
println(CollectionUtils.unique(values))
```

The source language keeps its normal collection types and naming conventions. The compatibility contract is the resulting behavior, not a shared API signature.

## Collections: group records by a key

The shared behavior is: collect records with the same category into one group while preserving every record. The examples use the existing `groupBy` / `group_by` helpers; they do not add a new collection API.

### JavaScript

```javascript
import { groupBy } from "../../utilities/collections/javascript/collection_utils.js";

const books = [
  { category: "fiction", title: "Dune" },
  { category: "history", title: "The Silk Roads" },
  { category: "fiction", title: "Kindred" }
];

console.log(groupBy(books, "category"));
```

Expected grouping:

```text
fiction -> [Dune, Kindred]
history -> [The Silk Roads]
```

### Python

```python
from utilities.collections.python.collection_utils import group_by

books = [
    {"category": "fiction", "title": "Dune"},
    {"category": "history", "title": "The Silk Roads"},
    {"category": "fiction", "title": "Kindred"},
]

print(group_by(books, "category"))
```

### Java

```java
import io.polyglotutilities.collections.CollectionUtils;
import java.util.List;

record Book(String category, String title) {}

var books = List.of(
    new Book("fiction", "Dune"),
    new Book("history", "The Silk Roads"),
    new Book("fiction", "Kindred")
);

var groups = CollectionUtils.groupBy(books, Book::category);
System.out.println(groups);
```

All three examples group the two fiction records together and keep the history record separate. JavaScript and Python return key-to-list objects/maps, while Java returns a typed `Map`. Go's helper also returns a map, so iteration order when printing groups is not guaranteed.

## Strings: whitespace normalization

The shared behavior is: collapse runs of whitespace characters into a single space and trim leading and trailing whitespace.

### JavaScript

```javascript
import { normalizeWhitespace } from "../../utilities/strings/javascript/string_utils.js";

const text = "  hello \t world  ";
console.log(normalizeWhitespace(text));
```

Expected result:

```text
hello world
```

### Python

```python
from utilities.strings.python.string_utils import normalize_whitespace

text = "  hello \t world  "
print(normalize_whitespace(text))
```

Expected result:

```text
hello world
```

### TypeScript

```typescript
import { normalizeWhitespace } from "../../utilities/strings/typescript/stringUtils";

const text = "  hello \t world  ";
console.log(normalizeWhitespace(text));
```

Expected result:

```text
hello world
```

### Java

```java
import io.polyglotutilities.strings.StringUtils;

var text = "  hello \t world  ";
System.out.println(StringUtils.normalizeWhitespace(text));
```

Expected result:

```text
hello world
```

### Go

```go
package main

import (
    "fmt"
    strings "polyglot-utilities/strings"
)

func main() {
    text := "  hello \t world  "
    fmt.Println(strings.NormalizeWhitespace(text))
}
```

Expected result:

```text
hello world
```

### Rust

```rust
use strings_utils::normalize_whitespace;

fn main() {
    let text = "  hello \t world  ";
    println!("{}", normalize_whitespace(text));
}
```

Expected result:

```text
hello world
```

### C#

```csharp
using PolyglotUtilities.Strings;

var text = "  hello \t world  ";
Console.WriteLine(StringUtils.NormalizeWhitespace(text));
```

Expected result:

```text
hello world
```

### Kotlin

```kotlin
import io.polyglotutilities.strings.StringUtils

val text = "  hello \t world  "
println(StringUtils.normalizeWhitespace(text))
```

Expected result:

```text
hello world
```

The same whitespace-normalization example is provided for every language with an existing `normalizeWhitespace` helper. C++ is intentionally omitted because its current string capability does not expose a whitespace-normalization function.

## Numbers: clamp

The shared behavior is: restrict a value to an inclusive `[minimum, maximum]` range. If the value is below the lower bound it returns the lower bound; if above the upper bound it returns the upper bound; if within or exactly on either boundary it returns the value unchanged. Note that C++ currently remains a partial implementation and does not provide a clamp helper under `utilities/numbers/cpp/`.

Representative inputs against bounds `[0, 10]`:
- Below minimum: `-2` -> `0`
- At lower bound: `0` -> `0`
- Within bounds: `5` -> `5`
- At upper bound: `10` -> `10`
- Above maximum: `12` -> `10`

### JavaScript

```javascript
import { clamp } from "../../utilities/numbers/javascript/basic_utils.js";

console.log(clamp(-2, 0, 10)); // 0 (below)
console.log(clamp(0, 0, 10));  // 0 (at lower bound)
console.log(clamp(5, 0, 10));  // 5 (within)
console.log(clamp(10, 0, 10)); // 10 (at upper bound)
console.log(clamp(12, 0, 10)); // 10 (above)
```

### Python

```python
from utilities.numbers.python.basic_utils import clamp

print(clamp(-2, 0, 10))  # 0 (below)
print(clamp(0, 0, 10))   # 0 (at lower bound)
print(clamp(5, 0, 10))   # 5 (within)
print(clamp(10, 0, 10))  # 10 (at upper bound)
print(clamp(12, 0, 10))  # 10 (above)
```

### TypeScript

```typescript
import { clamp } from "../../utilities/numbers/typescript/basicUtils";

console.log(clamp(-2, 0, 10)); // 0 (below)
console.log(clamp(0, 0, 10));  // 0 (at lower bound)
console.log(clamp(5, 0, 10));  // 5 (within)
console.log(clamp(10, 0, 10)); // 10 (at upper bound)
console.log(clamp(12, 0, 10)); // 10 (above)
```

### Java

```java
import io.polyglotutilities.numbers.NumberUtils;

System.out.println(NumberUtils.clamp(-2, 0, 10)); // 0.0 (below)
System.out.println(NumberUtils.clamp(0, 0, 10));  // 0.0 (at lower bound)
System.out.println(NumberUtils.clamp(5, 0, 10));  // 5.0 (within)
System.out.println(NumberUtils.clamp(10, 0, 10)); // 10.0 (at upper bound)
System.out.println(NumberUtils.clamp(12, 0, 10)); // 10.0 (above)
```

### Go

```go
package main

import (
    "fmt"
    numbers "polyglot-utilities/numbers"
)

func main() {
    fmt.Println(numbers.Clamp(-2, 0, 10)) // 0 (below)
    fmt.Println(numbers.Clamp(0, 0, 10))  // 0 (at lower bound)
    fmt.Println(numbers.Clamp(5, 0, 10))  // 5 (within)
    fmt.Println(numbers.Clamp(10, 0, 10)) // 10 (at upper bound)
    fmt.Println(numbers.Clamp(12, 0, 10)) // 10 (above)
}
```

### Rust

```rust
use numbers_utils::clamp;

fn main() {
    println!("{}", clamp(-2.0, 0.0, 10.0)); // 0.0 (below)
    println!("{}", clamp(0.0, 0.0, 10.0));  // 0.0 (at lower bound)
    println!("{}", clamp(5.0, 0.0, 10.0));  // 5.0 (within)
    println!("{}", clamp(10.0, 0.0, 10.0)); // 10.0 (at upper bound)
    println!("{}", clamp(12.0, 0.0, 10.0)); // 10.0 (above)
}
```

### C#

```csharp
using PolyglotUtilities.Numbers;

Console.WriteLine(NumberUtils.Clamp(-2, 0, 10)); // 0 (below)
Console.WriteLine(NumberUtils.Clamp(0, 0, 10));  // 0 (at lower bound)
Console.WriteLine(NumberUtils.Clamp(5, 0, 10));  // 5 (within)
Console.WriteLine(NumberUtils.Clamp(10, 0, 10)); // 10 (at upper bound)
Console.WriteLine(NumberUtils.Clamp(12, 0, 10)); // 10 (above)
```

### Kotlin

```kotlin
import io.polyglotutilities.numbers.NumberUtils

println(NumberUtils.clamp(-2.0, 0.0, 10.0)) // 0.0 (below)
println(NumberUtils.clamp(0.0, 0.0, 10.0))  // 0.0 (at lower bound)
println(NumberUtils.clamp(5.0, 0.0, 10.0))  // 5.0 (within)
println(NumberUtils.clamp(10.0, 0.0, 10.0)) // 10.0 (at upper bound)
println(NumberUtils.clamp(12.0, 0.0, 10.0)) // 10.0 (above)
```

## Where to find more examples

- Core fixture cases: [tests/matrix/fixtures/core-utility-cases.json](../tests/matrix/fixtures/core-utility-cases.json)
- Compatibility runner documentation: [docs/cross-language-test-matrix.md](../docs/cross-language-test-matrix.md)
- Utility contracts: [docs/cross-language-contracts.md](../docs/cross-language-contracts.md)
- TypeScript model semantics: [docs/models-and-framework-boundaries.md](../docs/models-and-framework-boundaries.md#typescript-shared-model-semantics)
- Contributor workflow: [docs/contributing.md](../docs/contributing.md)

When adding a new public capability, prefer extending an existing capability example or adding a new capability-specific example rather than creating a language-first example tree.


## Runtime: session timeout counter

The TypeScript runtime capability exports a React component that keeps a countdown in the current browser tab's `sessionStorage`. It is a UI integration, not a framework-independent utility. Import it from the capability path and render it inside a React tree:

```tsx
import SessionTimeoutCounter from "../utilities/runtime/typescript/SessionTimer";

export function SessionAwarePage() {
  return (
    <>
      <SessionTimeoutCounter />
      <main>
        <h1>Session-aware page</h1>
        <p>The counter runs while this component is mounted.</p>
      </main>
    </>
  );
}
```

The initial duration is 300 seconds. A valid non-negative stored integer is resumed on mount; otherwise the default is used. The component stores the remaining seconds once per tick, removes the key at zero, and returns no visible markup. Because it uses `window` and React effects, it belongs in a client-rendered React environment. The storage key is scoped to the browser tab's session; it is not a server-side session or an authentication mechanism. Unmounting clears the pending timeout but leaves the last saved value available for a later mount in the same tab session. The component expects browser `sessionStorage` to be accessible; storage exceptions are not caught by this implementation.


## Strings: Go title casing

The Go `ToTitleCase` helper lowercases the input, trims its edges, splits it on Unicode whitespace, capitalizes the first rune of each whitespace-delimited word, and joins the words with one space. It preserves punctuation attached to a word; it does not attempt full linguistic title casing or split hyphenated words.

```go
package main

import (
	"fmt"
	strings "github.com/Aaqibhafeezkhan/polyglot-utilities-toolkit/utilities/strings/go"
)

func main() {
	inputs := []string{
		"hello world",
		"  hello   WORLD  ",
		"hello, world!",
		"",
		"   ",
	}
	for _, input := range inputs {
		fmt.Printf("%q -> %q\n", input, strings.ToTitleCase(input))
	}
}
```

Expected output:

```text
"hello world" -> "Hello World"
"  hello   WORLD  " -> "Hello World"
"hello, world!" -> "Hello, World!"
"" -> ""
"   " -> ""
```

Run the tests from the Go capability directory:

```sh
cd utilities/strings/go
go test ./...
```

The test matrix already covers ordinary words, repeated whitespace, punctuation, empty input, and whitespace-only input in `matrix_test.go`. The public model field and nullability contracts are documented in [the TypeScript shared model guide](../docs/models-and-framework-boundaries.md#typescript-shared-model-semantics).
