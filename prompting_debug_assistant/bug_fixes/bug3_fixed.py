"""Calculate percentage change between two values."""


def percent_change(old, new):
    """Return the percentage change from old to new."""
    if old == 0:
        return 0
    change = new - old
    return (change / old) * 100


if __name__ == "__main__":
    assert percent_change(100, 150) == 50.0
    assert percent_change(200, 100) == -50.0
    assert percent_change(0, 50) == 0
    print("bug3_fixed: all tests pass")
