"""Calculate percentage change between two values."""


def percent_change(old, new):
    """Return the percentage change from old to new."""
    change = new - old
    return (change / old) * 100


if __name__ == "__main__":
    print(percent_change(100, 150))
    print(percent_change(200, 100))
    print(percent_change(0, 50))
