use collections_utils::{average, group_by, sum, unique};

#[test]
fn cross_language_matrix() {
    assert_eq!(unique(&[3, 1, 3, 2, 1]), vec![3, 1, 2]);
    assert_eq!(sum(&[1.0, 2.0, 3.0, 4.0]), 10.0);
    assert_eq!(average(&[1.0, 2.0, 3.0, 4.0]), 2.5);
    assert_eq!(average(&[]), 0.0);
    let groups = group_by(&[("a", 1), ("b", 2), ("a", 3)], |item| item.0);
    assert_eq!(groups.get("a").unwrap().len(), 2);
    assert_eq!(groups.get("a").unwrap()[1].1, 3);
}

#[test]
fn unique_handles_empty_singleton_and_duplicate_heavy_inputs() {
    assert_eq!(unique::<i32>(&[]), Vec::<i32>::new());
    assert_eq!(unique(&[7]), vec![7]);
    assert_eq!(unique(&[4, 4, 4]), vec![4]);
    assert_eq!(unique(&[5, -1, 5, 0, -1, 3]), vec![5, -1, 0, 3]);
}

#[test]
fn group_by_preserves_input_order_within_each_group() {
    let input = [("a", 1), ("b", 2), ("a", 3), ("b", 4), ("a", 5)];
    let groups = group_by(&input, |item| item.0);
    assert_eq!(groups.get("a").unwrap().iter().map(|item| item.1).collect::<Vec<_>>(), vec![1, 3, 5]);
    assert_eq!(groups.get("b").unwrap().iter().map(|item| item.1).collect::<Vec<_>>(), vec![2, 4]);
}
