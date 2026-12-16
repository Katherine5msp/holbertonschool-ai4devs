#include <stdio.h>
#include <assert.h>

int add(int a, int b)
{
	return a + b;
}

int main(void)
{
	assert(add(2, 3) == 5);
	assert(add(0, 0) == 0);
	assert(add(-1, 1) == 0);
	printf("Result: %d\n", add(2, 3));
	printf("bug4_fixed: all tests pass\n");
	return 0;
}
