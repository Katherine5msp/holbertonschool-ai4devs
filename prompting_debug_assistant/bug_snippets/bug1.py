"""Return the last n items of a list."""


def last_n(items, n):
    """Return a new list with the last n items."""
    result = []
    start = len(items) - n
    for i in range(start, len(items) - 1):
        result.append(items[i])
    return result


if __name__ == "__main__":
    data = [1, 2, 3, 4, 5]
    print(last_n(data, 3))
    print(last_n(data, 5))
    print(last_n(data, 1))
