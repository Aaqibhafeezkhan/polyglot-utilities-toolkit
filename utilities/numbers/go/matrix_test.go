package numbers

import "testing"

func TestCrossLanguageMatrix(t *testing.T) {
    if got := Clamp(-2, 0, 10); got != 0 { t.Fatal(got) }
    if got := Clamp(12, 0, 10); got != 10 { t.Fatal(got) }
    if got := Clamp(10, 0, 10); got != 10 { t.Fatal(got) }
    if got := Clamp(0, 0, 10); got != 0 { t.Fatal(got) }
    if got := Clamp(5, 5, 5); got != 5 { t.Fatal(got) }
    if got := Clamp(5, 10, 0); got != 0 { t.Fatalf("inverted bounds should return the supplied upper bound: %v", got) }
    if got := Clamp(-5, 10, 0); got != 0 { t.Fatal(got) }
    for _, value := range []string{"0", "-42", "+42", "1e5", "-2.5e-3"} {
        if !IsNumeric(value) { t.Fatalf("expected numeric input %q", value) }
    }
    for _, value := range []string{"", " ", "12x", "--5", "1 2"} {
        if IsNumeric(value) { t.Fatalf("expected non-numeric input %q", value) }
    }
    if got := *MinValue([]float64{4, 2, 7}); got != 2 { t.Fatal(got) }
    if got := *MaxValue([]float64{4, 2, 7}); got != 7 { t.Fatal(got) }
}
