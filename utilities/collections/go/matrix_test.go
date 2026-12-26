package collections

import (
    "reflect"
    "testing"
)

func TestCrossLanguageMatrix(t *testing.T) {
    if got := Unique([]int{3, 1, 3, 2, 1}); !reflect.DeepEqual(got, []int{3, 1, 2}) { t.Fatal(got) }
    if got := Sum([]float64{1, 2, 3, 4}); got != 10 { t.Fatal(got) }
    if got := Average([]float64{1, 2, 3, 4}); got != 2.5 { t.Fatal(got) }
    if got := Average([]float64{}); got != 0 { t.Fatal(got) }
    groups := GroupBy([]struct{ Group string; Value int }{{"a", 1}, {"b", 2}, {"a", 3}}, func(v struct{ Group string; Value int }) string { return v.Group })
    if len(groups["a"]) != 2 || groups["a"][0].Value != 1 || groups["a"][1].Value != 3 { t.Fatal(groups) }
}

func TestUniqueEdgeCases(t *testing.T) {
    cases := []struct { name string; input []int; want []int }{
        {name: "nil input", input: nil, want: []int{}},
        {name: "empty input", input: []int{}, want: []int{}},
        {name: "singleton", input: []int{7}, want: []int{7}},
        {name: "all duplicates", input: []int{4, 4, 4}, want: []int{4}},
        {name: "preserves first occurrence order", input: []int{5, -1, 5, 0, -1, 3}, want: []int{5, -1, 0, 3}},
    }
    for _, tc := range cases {
        t.Run(tc.name, func(t *testing.T) {
            if got := Unique(tc.input); !reflect.DeepEqual(got, tc.want) {
                t.Fatalf("Unique(%v) = %v, want %v", tc.input, got, tc.want)
            }
        })
    }
}

func TestGroupByPreservesOrderWithinEachGroup(t *testing.T) {
    type item struct { Group string; Value int }
    input := []item{{"a", 1}, {"b", 2}, {"a", 3}, {"b", 4}, {"a", 5}}
    groups := GroupBy(input, func(value item) string { return value.Group })
    if got, want := []int{groups["a"][0].Value, groups["a"][1].Value, groups["a"][2].Value}, []int{1, 3, 5}; !reflect.DeepEqual(got, want) {
        t.Fatalf("group a order = %v, want %v", got, want)
    }
    if got, want := []int{groups["b"][0].Value, groups["b"][1].Value}, []int{2, 4}; !reflect.DeepEqual(got, want) {
        t.Fatalf("group b order = %v, want %v", got, want)
    }
}
