"""Return the last n items of a list."""


def last_n(items, n):
    """Return a new list with the last n items."""
    result = []
    start = len(items) - n
    for i in range(start, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    data = [1, 2, 3, 4, 5]
    assert last_n(data, 3) == [3, 4, 5]
    assert last_n(data, 5) == [1, 2, 3, 4, 5]
    assert last_n(data, 1) == [5]
    print("bug1_fixed: all tests pass")
